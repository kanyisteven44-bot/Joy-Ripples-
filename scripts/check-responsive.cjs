// Local, repeatable browser checks for the static website at representative sizes.
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '../dist');
const pages = fs.readdirSync(root).filter(f => f.endsWith('.html')).sort();
const widths = [320, 360, 390, 768, 1024, 1280, 1440, 1920];
const heights = {320:568, 360:740, 390:844, 768:1024, 1024:768, 1280:720, 1440:950, 1920:1080};
const types = { '.html':'text/html', '.css':'text/css', '.js':'text/javascript', '.webp':'image/webp', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.png':'image/png', '.svg':'image/svg+xml' };
const server = http.createServer((req, res) => {
  const name = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const file = path.resolve(root, '.' + (name === '/' ? '/index.html' : name));
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); return res.end(); }
  res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
  fs.createReadStream(file).pipe(res);
});

async function main() {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {}), args:['--no-sandbox']});
  const audit = process.argv.includes('--audit');
  const shotDir = process.env.RESPONSIVE_SCREENSHOTS;
  if (shotDir) fs.mkdirSync(shotDir, {recursive:true});
  let failures = 0;
  try {
    for (const width of widths) {
      const ctx = await browser.newContext({viewport:{width,height:heights[width]}, deviceScaleFactor:1, reducedMotion:'reduce'});
      // The tests exercise local application behavior only; third-party maps/fonts
      // do not need network access for geometry tests.
      await ctx.route('**/*', route => route.request().url().startsWith(base) ? route.continue() : route.abort());
      const page = await ctx.newPage();
      for (const name of pages) {
        const pageErrors = [];
        const onError = error => pageErrors.push(error.message);
        page.on('pageerror', onError);
        await page.goto(`${base}/${name}`, {waitUntil:'load'});
        const result = await page.evaluate(() => {
          const w = document.documentElement.clientWidth;
          const visible = e => { const s = getComputedStyle(e), r = e.getBoundingClientRect(); return r.width>0 && r.height>0 && s.visibility!=='hidden' && s.display!=='none' && !e.closest('[hidden], dialog:not([open])'); };
          const label = e => `${e.tagName.toLowerCase()}${e.classList.length ? '.'+[...e.classList].slice(0,2).join('.') : ''}${e.id ? '#'+e.id : ''}`;
          const main = document.querySelector('main');
          const excess = [...document.querySelectorAll('main *, header, header *, footer, footer *')].filter(e=>visible(e) && !e.closest('.skip-link,.scroll-progress') && (e.getBoundingClientRect().right>w+2 || e.getBoundingClientRect().left < -2)).slice(0,8).map(label);
          const text = [...main.querySelectorAll('p,li,label,button,input,select,textarea,summary')].filter(e=>visible(e)&&e.textContent.trim()&& !e.classList.contains('eyebrow')).map(e=>({tag:label(e),size:parseFloat(getComputedStyle(e).fontSize),text:e.textContent.trim().slice(0,42)}));
          const small = text.filter(e=>e.size<14).slice(0,8);
          const h1 = main.querySelector('h1'), h2 = main.querySelector('h2');
          const menu = document.querySelector('.menu');
          return {scrollWidth:document.documentElement.scrollWidth, width:w, excess, small, h1:h1?Math.round(parseFloat(getComputedStyle(h1).fontSize)):null,h2:h2?Math.round(parseFloat(getComputedStyle(h2).fontSize)):null, menu:menu?getComputedStyle(menu).display:null, broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth && i.getAttribute('src')).map(i=>i.getAttribute('src'))};
        });
        page.off('pageerror', onError);
        if (result.scrollWidth>width+1 || result.excess.length || result.broken.length || pageErrors.length) { failures++; console.log('ISSUE', width, name, JSON.stringify({...result,pageErrors})); }
        else if(audit && (width===390 || width===1440)) console.log('AUDIT', width, name, JSON.stringify(result));
        if (shotDir && (width===390||width===1440)) {
          await page.evaluate(async()=>Promise.all([...document.images].filter(img=>img.getBoundingClientRect().top<window.innerHeight).map(img=>img.decode().catch(()=>{}))));
          await page.screenshot({path:path.join(shotDir,`${width}-${name.replace('.html','.png')}`)});
        }
        if (name === 'index.html' && width <= 700) assert(result.h1>=24 && result.h1<=30 && result.h2===22, 'Mobile homepage typography must remain within the approved scale');
        if (name !== '404.html') {
          const logo = page.locator('header .resort-logo');
          assert(await logo.isVisible(), `Official header logo missing on ${name} at ${width}px`);
          assert(await logo.evaluate(img => img.complete && img.naturalWidth > 0), `Header logo did not load on ${name}`);
        }
      }
      // Verify the interactive navigation and visit form, without sending messages.
      await page.goto(`${base}/index.html`);
      const fold = await page.evaluate(() => {
        const hero = document.querySelector('.cin-hero').getBoundingClientRect();
        const header = document.querySelector('header').getBoundingClientRect();
        const next = document.getElementById('discover').getBoundingClientRect();
        return { heroTop:hero.top, headerBottom:header.bottom, heroBottom:hero.bottom, nextTop:next.top, height:innerHeight };
      });
      assert(Math.abs(fold.heroTop-fold.headerBottom) <= 2, `Hero must begin immediately below the header at ${width}px`);
      assert(Math.abs(fold.heroBottom-fold.height) <= 2 && fold.nextTop >= fold.height-2, `Hero must fill the first viewport at ${width}px: ${JSON.stringify(fold)}`);
      assert.equal(await page.locator('.cin-visit-strip a').count(), 4, 'The main planning shortcuts should sit below the hero');
      assert.equal(await page.locator('.cin-experience-grid .cin-feature').count(),4,'Four primary experiences must remain discoverable');
      assert.equal(await page.locator('.cin-gallery-grid img').count(),3,'The homepage gallery preview must contain three real photographs');
      assert.equal(await page.locator('.cin-final-invitation a[href="reserve.html"]').count(),1,'The final invitation must link to reservations');
      await page.locator('.cin-hero-scroll').click();
      await page.waitForFunction(() => document.getElementById('discover').getBoundingClientRect().top < window.innerHeight * .65);
      await page.goto(`${base}/index.html`, {waitUntil:'load'});
      if (width<=1180) {
        await page.locator('.menu').click();
        assert.equal(await page.locator('.menu').getAttribute('aria-expanded'),'true');
        await page.locator('nav details').first().locator('summary').click();
        assert.equal(await page.locator('nav details').first().getAttribute('open'),'');
        await page.keyboard.press('Escape');
        assert.equal(await page.locator('.menu').getAttribute('aria-expanded'),'false');
      }
      await page.goto(`${base}/index.html#location`, {waitUntil:'load'});
      await page.waitForFunction(() => {
        const y = document.getElementById('location').getBoundingClientRect().top;
        return y >= -3 && y < window.innerHeight * .65;
      });
      await page.goto(`${base}/index.html`, {waitUntil:'load'});
      await page.locator('.cin-hero-cta').click();
      const arrival = new Date(Date.now() + 7*86400000).toISOString().slice(0,10);
      const departure = new Date(Date.now() + 10*86400000).toISOString().slice(0,10);
      await page.locator('#arrival-date').fill(arrival);
      await page.locator('#departure-date').fill(departure);
      await page.locator('#reserve-guests').fill('3');
      await page.locator('#name').fill('Test Guest');
      assert.equal(await page.locator('#stay-duration').textContent(),'3 nights');
      await page.getByRole('button',{name:'Review stay enquiry'}).click();
      assert(new URL(page.url()).pathname.endsWith('/reserve.html'), 'Review should stay on the reservation page');
      assert(await page.locator('#result').isVisible(), 'A valid stay enquiry should show its review');
      const draft = new URL(await page.locator('#review-whatsapp').getAttribute('href'));
      assert.equal(draft.pathname, '/254722693407');
      assert.match(draft.searchParams.get('text'), /Test Guest[\s\S]*Accommodation[\s\S]*Guests: 3[\s\S]*Departure date:/);
      await page.locator('#review-edit').click();
      assert.equal(await page.locator('#result').isVisible(),false);
      assert.equal(await page.locator('#review-whatsapp').getAttribute('href'),null,'Editing must clear the previous WhatsApp link');

      if (width === 390 || width === 1440) {
        await page.locator('#departure-date').fill(arrival);
        await page.getByRole('button',{name:'Review stay enquiry'}).click();
        assert.equal(await page.locator('#result').isVisible(),false,'A stay requires a check-out after check-in');
        await page.locator('#departure-date').fill(departure);
        await page.getByText('Contact and special requests').click();
        await page.locator('#recipient').selectOption('joyce');
        await page.locator('#details').fill('Breakfast request');
        await page.getByRole('button',{name:'Review stay enquiry'}).click();
        const revised = new URL(await page.locator('#review-whatsapp').getAttribute('href'));
        assert.equal(revised.pathname, '/254722165863');
        assert.match(revised.searchParams.get('text'), /Breakfast request/);

        const params = new URLSearchParams({service:'Accommodation',date:arrival,departure,guests:'3'});
        await page.goto(`${base}/contact.html?${params}#plan`);
        assert.equal(await page.locator('#service').inputValue(),'Accommodation');
        assert.equal(await page.locator('#date').inputValue(),arrival);
        assert.equal(await page.locator('#visit-extra-departure').inputValue(),departure);
        assert.equal(await page.locator('#guests').inputValue(),'3');
        await page.locator('#name').fill('Test Guest');
        await page.getByRole('button',{name:'Review my enquiry'}).click();
        assert(await page.locator('#result').isVisible(), 'The general visit form should still show its review');

        await page.goto(`${base}/stay.html`);
        await page.locator('.jr-hero-actions a[href="reserve.html"]').click();
        await page.waitForURL('**/reserve.html');

        await page.goto(`${base}/camping.html`);
        if (width === 390) {
          await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
          await page.locator('.mobile-visit').waitFor({state:'visible'});
          assert.equal(await page.locator('.mobile-visit a').last().getAttribute('href'),'contact.html?service=Camping#plan');
          await page.evaluate(() => scrollTo(0, 0));
        }
        await page.locator('.jr-hero-actions .button').click();
        await page.waitForURL(url => url.pathname.endsWith('/contact.html') && url.searchParams.get('service') === 'Camping');
        assert.equal(await page.locator('#service').inputValue(), 'Camping');

        await page.goto(`${base}/menu.html`);
        await page.locator('.jr-hero-actions a[href="#browse-menu"]').click();
        await page.waitForURL('**/menu.html#browse-menu');
        await page.locator('#product-grid [data-add]').first().click();
        assert.equal(await page.locator('#cart-count').textContent(), '1');
        await page.locator('#view-cart').click();
        await page.locator('dialog[open] .cart-line').waitFor();
        await page.locator('#close-cart').click();

        await page.goto(`${base}/catering.html`);
        await page.locator('button[data-occasion="Corporate or team event"]').click();
        assert.equal(await page.locator('#event-type').inputValue(), 'Corporate or team event');
        await page.locator('#event-package').selectOption('1050');
        await page.locator('#event-guests').fill('20');
        assert.match(await page.locator('#event-estimate').textContent(), /21,000/);

        for (const [pageName, service] of [['gatherings.html', 'Venue hire for events'], ['team-building.html', 'Team building']]) {
          await page.goto(`${base}/${pageName}`);
          await page.locator('.jr-hero-actions .button').click();
          await page.waitForURL(url => url.pathname.endsWith('/contact.html') && url.searchParams.get('service') === service);
          assert.equal(await page.locator('#service').inputValue(), service);
        }

        const map = await page.locator('#getting-here iframe').boundingBox();
        assert(map && map.width >= width - 2, 'The arrival map should fill the available page width');

        await page.goto(`${base}/experiences.html`);
        assert.equal(await page.locator('.jr-service-card').count(), 6);
        await page.goto(`${base}/gallery.html`);
        await page.locator('[data-filter="food"]').click();
        await page.locator('.gallery-item[data-category="food"]').first().click();
        assert(await page.locator('#photo-dialog').isVisible());
        await page.keyboard.press('Escape');
        assert.equal(await page.locator('#photo-dialog').isVisible(), false);
        assert.equal(await page.locator('.gallery-item[data-category="food"]').first().evaluate(button => button === document.activeElement), true);
        await page.getByRole('button',{name:'Getting here'}).click();
        const arrivalPhotos = page.locator('.gallery-item[data-category="arrival"]');
        assert.equal(await arrivalPhotos.count(), 2);
        assert.equal(await page.locator('.gallery-item:not([hidden])').count(),2);
        await arrivalPhotos.first().click();
        await page.locator('#dialog-image').evaluate(img => img.decode());
        assert.match(await page.locator('#dialog-image').getAttribute('src'), /joy-ripples-welcome\.webp$/);
        await page.keyboard.press('Escape');

        await page.goto(`${base}/overview.html`);
        await page.evaluate(() => { window.print = () => { document.body.dataset.printRequested = 'true'; }; });
        await page.locator('#print-overview').click();
        assert.equal(await page.locator('body').getAttribute('data-print-requested'), 'true');
      }
      await ctx.close();
    }
  } finally { await browser.close(); server.close(); }
  console.log(`${pages.length} pages × ${widths.length} viewports = ${pages.length*widths.length} rendered-layout checks; ${failures} flagged layouts.`);
  if (!audit) assert.equal(failures,0,'Responsive overflow, image or runtime errors found');
}
main().catch(error=>{server.close();console.error(error);process.exitCode=1;});
