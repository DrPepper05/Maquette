import { writeFileSync, mkdirSync, cpSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));

// The home page is a plain static page kept at the repository root. The earlier component-built
// home page is preserved in the git tag archive/site-2026-12-05.
const HOME = ['index.html', 'privacy.html', 'style.css', 'app.js', 'icon.png'];

// Also populate dist/ for GitHub Pages / static deployment
const distDir = join(root, 'dist');
if (existsSync(distDir)) {
  rmSync(distDir, { recursive: true, force: true });
}
mkdirSync(distDir, { recursive: true });
for (const file of HOME) cpSync(join(root, file), join(distDir, file));

const cpOptions = {
  recursive: true,
  filter: (src) => !src.includes('node_modules') && !src.includes('.DS_Store')
};

for (const dir of ['fonts', 'assets', 'components', 'styles', 'showcase', 'preview', 'furniture', 'projects', 'bobro', '27duesette', 'suiseki', 'rockridge', 'showcase-mobila']) {
  const srcPath = join(root, dir);
  if (existsSync(srcPath)) {
    cpSync(srcPath, join(distDir, dir), cpOptions);
  }
}

// Publish Mobila/ under lowercase /mobila only. GitHub Pages can't hold two
// folders that differ just by case (Mobila + mobila) — one of them gets dropped.
if (existsSync(join(root, 'Mobila'))) {
  cpSync(join(root, 'Mobila'), join(distDir, 'mobila'), cpOptions);
}

// 404 page: old mixed-case links (e.g. /Mobila/) redirect to the lowercase path.
writeFileSync(join(distDir, '404.html'), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page not found – Maquette</title>
<script>
  var p = location.pathname, l = p.toLowerCase();
  if (p !== l) location.replace(l + location.search + location.hash);
</script>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; text-align: center; padding: 0 16px; font-family: 'Plus Jakarta Sans', sans-serif; }
  h1 { font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700; }
</style>
</head>
<body>
<main>
  <h1>Page not found</h1>
  <p><a href="/">Back to Maquette</a></p>
</main>
</body>
</html>
`);

// Cloudflare: send old capitalized /Mobila links to /mobila
writeFileSync(join(distDir, '_redirects'), '/Mobila /mobila/ 301\n/Mobila/* /mobila/:splat 301\n');

// Ensure GitHub Pages serves all assets correctly and custom domain is preserved
writeFileSync(join(distDir, '.nojekyll'), '');
writeFileSync(join(distDir, 'CNAME'), 'maquette.ro\n');

// SEO: robots.txt + sitemap.xml. Add a page to SITEMAP when it should show up in search.
const SITEMAP = ['/', '/bobro/', '/privacy.html'];
const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(distDir, 'robots.txt'), 'User-agent: *\nAllow: /\n\nSitemap: https://maquette.ro/sitemap.xml\n');
writeFileSync(join(distDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${SITEMAP.map((p) => `  <url><loc>https://maquette.ro${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`);
console.log('✓ Successfully populated dist/ directory for deployment.');
