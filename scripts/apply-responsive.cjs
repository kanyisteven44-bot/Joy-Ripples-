// Load the final responsive typography layer after all existing page styles.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../dist');
for (const name of fs.readdirSync(root).filter(n => n.endsWith('.html'))) {
  const file = path.join(root, name);
  let html = fs.readFileSync(file, 'utf8');
  if (!html.includes('hospitality.css') || html.includes('responsive.css?v=20261205')) continue;
  html = html.replace('</head>', '<link rel="stylesheet" href="responsive.css?v=20261205"></head>');
  fs.writeFileSync(file, html);
}
