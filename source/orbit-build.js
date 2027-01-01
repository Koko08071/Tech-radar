// Apply the same shell to existing snapshots and newly published editions.
// The raw articles, archive links, calendar and product data stay edition-specific.
const fs = require('node:fs');
const path = require('node:path');
const shell = '<link rel="stylesheet" href="/orbit/orbit.css"><link rel="icon" href="/orbit/symbol.svg"><link rel="preload" href="/orbit/anton.woff2" as="font" type="font/woff2" crossorigin><script type="module" src="/orbit/orbit.js"></script>';

function installCover(html) {
  if (!html.includes('href="/orbit/orbit.css"')) {
    html = html.replace(/<head>/i, '<head>' + shell);
  }
  return html
    .replace(/<video\b[^>]*id="radar-background-video"[^>]*>[\s\S]*?<\/video>/gi, '')
    .replace(/<script\b[^>]*src="\/(?:daily-background|assets\/[\d-]+\/archive-background)\.js"[^>]*><\/script>/gi, '')
    .replace('if(!reduced.matches&&!document.hidden&&!hover', 'if(!reduced.matches&&!document.documentElement.classList.contains("orbit-still")&&!document.hidden&&!hover');
}

if (require.main === module) {
  for (const directory of process.argv.slice(2)) {
    const archive = path.join(directory,'archive');
    const paths = [path.join(directory, 'index.html'), ...fs.readdirSync(archive)
      .filter(n=>/^[\d-]+\.html$/.test(n)).map(n=>path.join(archive,n))];
    for (const p of paths) {
      const original=fs.readFileSync(p,'utf8');
      const updated=installCover(original);
      if (updated!==original) fs.writeFileSync(p,updated);
    }
  }
}
module.exports = installCover;
