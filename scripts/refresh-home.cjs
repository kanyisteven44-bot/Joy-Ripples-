/* Editorial homepage refresh. Keeps the approved navigation, metadata,
 * enquiry form, real garden portrait, Google Maps embed and footer intact. */
const fs = require('node:fs');
const path = require('node:path');
const file = path.resolve(__dirname, '../dist/index.html');
let page = fs.readFileSync(file, 'utf8');
if (page.includes('home.css?v=20261203-welcome')) process.exit(0);

const map = page.match(/<section class="section home-location">[\s\S]*?<\/section>/)?.[0];
if (!map) throw new Error('Expected existing verified map section.');
const location = map.replace('<section class="section home-location">', '<section class="section home-location" id="location" aria-labelledby="location-title">')
  .replace('<h2>Your journey<br><em>starts here.</em></h2>', '<h2 id="location-title">Find us in <em>Karandi.</em></h2>')
  .replace('Google Maps plus code: 77QJ+8P Karandi. Get directions straight to the resort listing.', 'From wherever you are travelling, use the Joy Ripples map pin for your route. Plus code: 77QJ+8P Karandi.');

const experiences = [
  { href: 'stay.html', category: 'ACCOMMODATION', title: 'Stay a little longer', copy: 'Trade the rush for a slower pace. Enquire about an overnight stay for yourself, your family or your group.', photo: 'garden-seating-guest.webp', alt: 'A visitor taking a break at a rustic garden table at Joy Ripples', w: 1280, h: 576, focus: '64% center', link: 'Explore stays' },
  { href: 'menu.html', category: 'FOOD &amp; DRINKS', title: 'Gather around the table', copy: 'Enjoy a relaxed meal, a cup of tea or refreshments in good company. Ask us about the current menu.', photo: 'breakfast.webp', alt: 'Fresh baked treats, bread and pancakes photographed at Joy Ripples', w: 1536, h: 1152, focus: 'center', link: 'Discover dining' },
  { href: 'camping.html', category: 'CAMPING &amp; OUTDOORS', title: 'Make time for nature', copy: 'Spend time under open skies with the people you love. Plan your camping arrangements with our team.', photo: 'garden-picnic.webp', alt: 'A guest enjoying the open garden lawn on a picnic blanket', w: 1152, h: 1536, focus: '45% 67%', link: 'Explore camping' },
  { href: 'gatherings.html', category: 'WEDDINGS &amp; EVENTS', title: 'Celebrate what matters', copy: 'Mark the milestones of life in our garden setting, from family celebrations to wedding enquiries.', photo: 'garden-event-tents.webp', alt: 'White event tents set up on the lawn at Joy Ripples', w: 478, h: 850, focus: '50% 52%', link: 'Plan an occasion' },
  { href: 'team-building.html', category: 'GROUPS &amp; RETREATS', title: 'Come together', copy: 'Bring your colleagues, church or community together for shared experiences, conversation and connection.', photo: 'group-garden-gathering.webp', alt: 'A group of guests gathered together on the resort lawn', w: 1536, h: 691, focus: 'center', link: 'Explore team building', wide: true },
  { href: 'catering.html', category: 'OUTSIDE CATERING', title: 'Joy at your own venue', copy: 'Bring a thoughtful meal to your next occasion. Share your guest count and preferences for a tailored quote.', photo: 'catering-skewers.webp', alt: 'Colourful vegetable and meat skewers prepared for catering', w: 864, h: 1536, focus: '50% 62%', link: 'Explore catering' },
];
const cards = experiences.map(e => `<article class="home-experience">
  <a class="home-experience-photo${e.wide ? ' photo-wide' : ''}" href="${e.href}" aria-label="${e.link}"><img src="assets/${e.photo}" alt="${e.alt}" width="${e.w}" height="${e.h}" loading="lazy" decoding="async" style="--photo-focus:${e.focus}"></a>
  <div class="home-experience-copy"><p class="eyebrow">${e.category}</p><h3><a href="${e.href}">${e.title}</a></h3><p>${e.copy}</p><a class="underlink" href="${e.href}">${e.link}</a></div>
</article>`).join('\n');

const main = `<main id="main-content">
  <section class="hero refined-hero home-hero" id="home" aria-labelledby="home-title">
    <div class="hero-content">
      <p class="eyebrow home-hero-kicker">JOY RIPPLES HOTEL &amp; RESORT <span></span> KARANDI, LAIKIPIA</p>
      <h1 id="home-title">Take a breath.<br><em>Find your joy.</em></h1>
      <p>Good food, peaceful gardens and time with the people who matter. Welcome to your little escape in the Laikipia countryside.</p>
      <div class="actions"><a class="button" href="#visit-planner">Plan your visit</a><a class="text-link" href="#discover">Discover Joy Ripples</a></div>
    </div>
    <div class="hero-bottom"><span>RELAX &nbsp; · &nbsp; REFRESH &nbsp; · &nbsp; RECONNECT</span><span>THE GARDENS AT JOY RIPPLES, KENYA</span></div>
  </section>

  <section class="visit-planner-wrap home-planner" aria-labelledby="planner-title">
    <form class="visit-planner" action="contact.html#plan" method="get" id="visit-planner">
      <div class="planner-heading"><p class="eyebrow">MAKE A LITTLE TIME</p><h2 id="planner-title">Your visit,<br><em>your way.</em></h2></div>
      <div class="field"><label for="visit-service">Your experience</label><select name="service" id="visit-service"><option>Accommodation</option><option>Food &amp; drinks</option><option>Camping</option><option>Venue hire for events</option><option>Team building</option><option>Outside catering</option><option>Directions &amp; arrival</option></select></div>
      <div class="field"><label for="visit-date">Preferred date <span>(optional)</span></label><input name="date" id="visit-date" type="date"></div>
      <div class="field"><label for="visit-guests">Guests <span>(optional)</span></label><input name="guests" id="visit-guests" type="number" min="1" max="10000" inputmode="numeric" placeholder="Group size"></div>
      <button class="button" type="submit">Plan my visit</button>
      <p class="planner-note">Start your enquiry and let our team confirm availability, rates and arrangements with you.</p>
    </form>
  </section>

  <section class="home-section home-welcome" id="discover" aria-labelledby="welcome-title">
    <figure class="home-welcome-photo"><img src="assets/garden-seating-original.webp" alt="A smiling guest enjoying a book and the peaceful garden at Joy Ripples" width="1536" height="2048" loading="lazy" decoding="async"><figcaption>A quiet afternoon in our gardens.</figcaption></figure>
    <div class="home-welcome-copy"><p class="eyebrow">A WARM KENYAN WELCOME</p><h2 id="welcome-title">A place to pause.<br><em>A place to belong.</em></h2>
      <p class="home-lead">Some of the best memories begin with the simplest things: a meal shared, a conversation in the shade, a moment outdoors.</p>
      <p>Set in the gardens of Karandi in the Ngarua area, Joy Ripples welcomes day visitors, overnight guests, families and organised groups. Come as you are, and make the time your own.</p>
      <div class="home-welcome-actions"><a class="button" href="about.html">Our story</a><a class="underlink" href="#location">Find us in Karandi</a></div>
      <div class="home-welcome-location"><strong>Rooted in Laikipia. Open to everyone.</strong><p>Jikaze Drive, Karandi, Kenya.</p></div>
    </div>
  </section>

  <section class="home-section home-experiences" id="experiences" aria-labelledby="experience-title">
    <div class="home-editorial-heading"><div><p class="eyebrow">THE JOY RIPPLES EXPERIENCE</p><h2 id="experience-title">Every visit has <em>its own story.</em></h2></div><p>Find the experience that feels right for you, whether you are here for an afternoon or planning something special.</p></div>
    <div class="home-experience-grid">${cards}</div>
    <div class="home-section-action"><a class="button" href="experiences.html">Explore all experiences</a></div>
  </section>

  <section class="home-gather-feature" aria-labelledby="gather-title">
    <div class="home-gather-image"><img src="assets/garden-celebration.webp" alt="An outdoor celebration at Joy Ripples with a lovingly decorated cake table" width="864" height="1536" loading="lazy" decoding="async"><img src="assets/garden-marquee-setup.webp" alt="Guest tables arranged beneath a marquee in the resort garden" width="1280" height="960" loading="lazy" decoding="async"></div>
    <div class="home-gather-copy"><p class="eyebrow">THE PEOPLE MAKE THE PLACE</p><h2 id="gather-title">Together is<br><em>a beautiful place to be.</em></h2><p>From the smallest family occasion to a group retreat, let our gardens be the setting for your next meaningful moment. We'll help you discuss the details, from the venue to food and refreshments.</p><a class="button" href="contact.html?service=Venue%20hire%20for%20events#plan">Talk to us about your occasion</a></div>
  </section>

  <section class="home-section home-journal" aria-labelledby="journal-title">
    <div class="home-editorial-heading"><div><p class="eyebrow">A GLIMPSE OF LIFE HERE</p><h2 id="journal-title">Little moments.<br><em>Lasting memories.</em></h2></div><p>Real photographs from our gardens, our gatherings and the people who bring Joy Ripples to life.</p></div>
    <div class="home-journal-grid"><figure><img src="assets/garden-red-roses.webp" alt="Vibrant roses growing in the resort garden" width="1204" height="1600" loading="lazy" decoding="async"><figcaption>Colour in the gardens</figcaption></figure><figure><img src="assets/garden-walkway-guest.jpg" alt="A visitor strolling through the garden paths at Joy Ripples" width="1280" height="576" loading="lazy" decoding="async"><figcaption>Time to slow down</figcaption></figure><figure><img src="assets/garden-roses-guest.webp" alt="A guest smiling among the roses at Joy Ripples" width="1204" height="1600" loading="lazy" decoding="async"><figcaption>Simple joys, shared</figcaption></figure></div>
    <div class="home-section-action"><a class="underlink" href="gallery.html">Explore our photo gallery</a></div>
  </section>

  <section class="home-section home-before" aria-labelledby="before-title">
    <div><p class="eyebrow">A FEW GOOD THINGS TO KNOW</p><h2 id="before-title">Before you <em>visit.</em></h2><p>Our team is here to make your visit feel easy, from your first enquiry to the moment you arrive.</p><a class="underlink" href="tel:+254722693407">Call the resort</a></div>
    <div class="home-faq"><details><summary>Can I come for a meal or garden visit?</summary><p>Yes. Contact the team about your preferred date and meal time so we can confirm arrangements and current menu options.</p></details><details><summary>Can you host a family or corporate group?</summary><p>Enquire about your preferred date, number of guests, group purpose, venue setup, meals and other requirements.</p></details><details><summary>How do I make a reservation?</summary><p>Use our visit planner to share your details, then send your enquiry to the resort. We will confirm availability, rates and terms directly.</p></details></div>
  </section>

  ${location}

  <section class="home-finale" aria-labelledby="finale-title"><div><p class="eyebrow">YOUR NEXT MEMORY STARTS HERE</p><h2 id="finale-title">We look forward<br><em>to welcoming you.</em></h2><p>Make a little time for joy.</p><div class="actions"><a class="button" href="contact.html#plan">Plan your visit</a><a class="text-link" href="tel:+254722693407">Speak with our team</a></div></div></section>
</main>`;

page = page.replace(/<main id="main-content">[\s\S]*?<\/main>/, () => main);
page = page.replace('<body>', '<body class="home-page">');
page = page.replace('</head>', '<link rel="stylesheet" href="home.css?v=20261203-welcome"></head>');
fs.writeFileSync(file, page);
