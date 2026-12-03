// Apply the shared editorial structure to the existing static pages without
// changing the enquiry scripts, routes, verified address, or original photos.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../dist');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const write = (name, html) => fs.writeFileSync(path.join(root, name), html);
if (read('index.html').includes('hospitality.css?v=20261203-editorial')) {
  console.log('Editorial migration already applied.');
  process.exit(0);
}
const section = (s, cls, replacement = '') => s.replace(new RegExp(`<section class="${cls}"[^>]*>[\\s\\S]*?<\\/section>`), replacement);
const figure = (src, alt, width, height, caption) => `<figure><img src="assets/${src}" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async"><figcaption>${caption}</figcaption></figure>`;

for (const name of fs.readdirSync(root).filter(x => x.endsWith('.html'))) {
  let s = read(name);
  if (!s.includes('guest-refresh.css')) continue;
  s = s.replace('</head>', '<link rel="stylesheet" href="hospitality.css?v=20261203-editorial"></head>');
  const dining = `<details class="nav-group"><summary>Dining</summary><div><a href="menu.html"${name === 'menu.html' ? ' aria-current="page"' : ''}>Dining &amp; refreshments</a><a href="catering.html"${name === 'catering.html' ? ' aria-current="page"' : ''}>Outside catering</a></div></details>`;
  s = s.replace(/<a href="menu\.html"(?: aria-current="page")?>Dining<\/a><a href="catering\.html"(?: aria-current="page")?>Catering<\/a>/, dining);
  s = s.replace('Dining menu & cart', 'Dining menu &amp; enquiries');
  s = s.replace('Events & team building</a>', 'Events &amp; celebrations</a>');
  // Use a different, descriptive final invitation per service, not the same slogan.
  const final = {
    'experiences.html': ['Plan your time at Joy Ripples.', 'Explore the resort with your family, friends or group.', 'Plan your visit'],
    'gatherings.html': ['Let’s plan your celebration.', 'Tell us your occasion, preferred date and number of guests.', 'Enquire about an event'],
    'gallery.html': ['Come and see it for yourself.', 'Spend a little time in our gardens in Karandi.', 'Plan your visit']
  }[name];
  if (final) s = section(s, 'closing', `<section class="visit-invitation"><div><p class="eyebrow">YOUR VISIT</p><h2>${final[0]}</h2><p>${final[1]}</p></div><div class="invitation-actions"><a class="button" href="contact.html${name==='gatherings.html'?'?service=Venue%20hire%20for%20events':''}#plan">${final[2]}</a></div></section>`);
  if (final) s = section(s, 'next-chapter');
  write(name, s);
}

let s = read('index.html');
s = s.replace('Discover a welcoming countryside garden resort in Karandi. Visit for a meal, plan a stay, camp outdoors or celebrate with the people who matter.', 'A garden retreat in Karandi, Laikipia. Come for a relaxed meal, a countryside stay, a day outdoors or a celebration with the people who matter.');
s = section(s, 'resort-ribbon');
s = s.replace('<img class="welcome-inset" src="assets/breakfast.webp" alt="Bread, pancakes and cake prepared at Joy Ripples" width="1536" height="1152" loading="lazy">', '');
s = s.replace('Located on Jikaze Drive in Karandi, Joy Ripples welcomes day visitors, overnight guests and organised groups. Spend an afternoon in the gardens, share a meal or bring your family, church or team together for a special occasion.', 'Set among the gardens of Karandi, Joy Ripples is a place to slow down. Share a meal, enjoy the fresh air or gather with family and friends.');
s = s.replace('From an informal garden visit to a planned retreat, our team can help you discuss dates, meals, accommodation and your group’s requirements.', 'Whether you are passing through Laikipia or planning a group retreat, our team will help you arrange a visit around your needs.');
s = s.replace('Plan a camping retreat with friends, family or an organised group. Discuss tents, equipment, meals and the site arrangements before you travel.', 'Spend time outdoors with your family, friends or group. Plan your campsite and meals with us.');
s = s.replace('Enjoy a garden meal or refreshments, or enquire about food for your group. Browse the menu-planning options and confirm the current menu with our team.', 'Take a seat in the garden, share refreshments or arrange a meal for your group.');
s = s.replace('Plan a family celebration, graduation, wedding enquiry or community gathering. Discuss the garden setting, guest count and catering with our team.', 'Bring your favourite people together for a wedding enquiry, birthday, graduation or family gathering.');
s = s.replace('Enquire about overnight accommodation for couples, families or groups. Share your arrival and departure dates, guest count and room preferences.', 'Take a break from the everyday. Enquire about accommodation for couples, families and groups.');
s = s.replace('Take your workplace, church or organisation away from the usual routine. Discuss your group’s goals, activities, refreshments and a programme that fits your visit.', 'Create space for connection, reflection and shared experiences with your workplace, church or organisation.');
s = section(s, 'section real-moments'); // Avoid showing two competing galleries on the homepage.
s = s.replace('Your occasion.<br>Your place.<br><em>A table to remember.</em>', 'A table for<br><em>your occasion.</em>');
s = s.replace('Planning an occasion at another venue? Tell us the date, location, guest count and menu preferences. Request a quotation that confirms food, service, transport and any additional arrangements.', 'Hosting at another venue? Share your occasion, menu preferences and guest count with our catering team for a tailored quotation.');
s = s.replace('Look around.<br><em>Picture your visit.</em>', 'A glimpse of<br><em>Joy Ripples.</em>');
s = s.replace('<div class="glimpse-grid">', '<div class="glimpse-grid">').replace('Visit us at Jikaze Drive, off Maringat Road, Karandi, Laikipia, Kenya. Call the resort for any clarification about gate access.', 'A few useful details before you set off. Contact our team for anything else you need.');
s = s.replace('Make time for<br><em>something lovely.</em>', 'We look forward<br><em>to welcoming you.</em>');
write('index.html', s);

s = read('stay.html');
s = s.replace(/<figure><img src="assets\/room-inspiration\.webp"[\s\S]*?<\/figure>/, figure('rustic-garden-pavilion.webp','A rustic garden pavilion and seating at Joy Ripples',576,1280,'A quiet corner of the Joy Ripples gardens. Request current bedroom photographs from the resort.'));
s = s.replace('Are the bedroom photographs from Joy Ripples?', 'Can I see the rooms before booking?').replace('The bedroom inspiration image is a stock photograph. Request current Joy Ripples room photographs before reserving. The garden photographs are from the resort.', 'Yes. Contact the resort for current photographs of the room available for your dates, along with its facilities and bed arrangement.');
s = s.replace('Before confirming your reservation, request actual photographs and the written details of the room offered to you. Confirm exactly what is included in the quotation.', 'Our team can share current room photographs and help you choose the right arrangement for your visit. Ask about the following when requesting a quotation:');
write('stay.html', s);

s = read('camping.html').replace(/<figure><img src="assets\/camping-inspiration\.webp"[\s\S]*?<\/figure>/, figure('garden-picnic.webp','A picnic and outdoor seating in the Joy Ripples gardens',1152,1536,'Enjoy the open-air garden setting; confirm tent arrangements before travelling.'));
write('camping.html', s);

s = read('experiences.html').replace(/<figure><img src="assets\/camping-inspiration\.webp"[\s\S]*?<\/figure>/, figure('resort-outdoor-day.webp','People enjoying the lawns and trees at Joy Ripples',576,1024,'A moment outdoors at Joy Ripples.'));
write('experiences.html', s);

s = read('menu.html').replace(/<figure><img src="assets\/dining-inspiration\.webp"[\s\S]*?<\/figure>/, figure('breakfast.webp','Bread, pancakes and baked treats prepared at Joy Ripples',1536,1152,'Refreshments photographed at Joy Ripples.'));
s = s.replace('Preview menu · estimated prices','Menu planning · indicative estimates').replace('Suggested dishes and Kenyan market benchmarks, not confirmed Joy Ripples offerings or rates. Photos are illustrative. The resort must confirm availability, ingredients, final prices and catering arrangements before you order.', 'Explore ideas for your meal. Prices are planning estimates, not the resort’s confirmed menu or rates. Check current dishes, prices and dietary requirements with our team; catalogue photos are illustrative.');
write('menu.html', s);

s = read('catering.html').replace('<img class="cater-detail" src="assets/catering-skewers.webp" alt="Skewers being prepared for catering" width="864" height="1536" loading="lazy">', '<img class="cater-detail" src="assets/tea-time.webp" alt="Fresh baked treats for refreshments at Joy Ripples" width="1152" height="1536" loading="lazy" decoding="async">');
write('catering.html', s);

s = read('gatherings.html');
s = s.replace('Make your occasion<br><em>one to remember.</em>', 'Garden weddings,<br><em>events &amp; celebrations.</em>');
s = s.replace('A setting for your celebration', 'Weddings &amp; private celebrations');
s = s.replace('Planning a birthday, anniversary, graduation, wedding or family reunion? Enquire about the garden venue, tent and seating arrangements, catering and the requirements for your occasion.', 'From a wedding reception to a family reunion, graduation or anniversary, make the gardens your setting. Discuss venue availability, seating, marquee setup, food and your guest count with the team.');
write('gatherings.html', s);

s = read('team-building.html').replace('How your team day <em>could unfold.</em>', 'A sample <em>team retreat.</em>').replace('AN EXAMPLE, NOT A FIXED PACKAGE','AN ILLUSTRATIVE DAY PROGRAMME');
write('team-building.html', s);

s = read('about.html');
s = s.replace('A Kenyan setting.<br><em>A warm invitation.</em>', 'Rooted in Karandi.<br><em>Welcoming by nature.</em>');
write('about.html', s);

s = read('gallery.html').replace('Joy Ripples,<br><em>in pictures.</em>', 'Life at Joy Ripples.<br><em>In pictures.</em>');
// Use the original resolution in the lightbox, while retaining efficient thumbnails.
s = s.replace('data-image="assets/garden-seating.webp"', 'data-image="assets/garden-seating-original.webp"');
write('gallery.html', s);

s = read('photography.html');
s = s.replace('Separately labelled stock photographs are provided as inspiration only; they do not depict actual resort facilities or guarantee any specific room or setup.', 'The dining enquiry catalogue includes clearly identified illustrative food images. These are for planning purposes, not a guarantee of a particular dish or presentation.');
s = section(s, 'section photography-sources', `<section class="section photography-sources"><h2>Photography &amp; <em>menu credits.</em></h2><p class="licence-note">The resort photographs and video stills in our gallery were supplied for Joy Ripples. Illustrative menu image sources and benchmark pricing references are available on the <a class="underlink" href="menu.html#price-research">dining page</a>. Current room photographs can be requested directly from the resort.</p><a class="button" href="gallery.html">See Joy Ripples photographs</a></section>`);
write('photography.html', s);
