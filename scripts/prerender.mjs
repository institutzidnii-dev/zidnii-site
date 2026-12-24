// Pre-renders each page of the built site into static HTML so search engines
// see the full content without running JavaScript.
// Usage: node scripts/prerender.mjs dist/site
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const root = path.resolve(process.argv[2] || 'dist/site');
const routes = ['/', '/courses/', '/about/', '/contact/', '/register/', '/privacy/', '/terms/'];
const shell = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const types = { '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain' };

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  const file = path.join(root, url);
  if (file.startsWith(root) && fs.existsSync(file) && fs.statSync(file).isFile()) {
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    return fs.createReadStream(file).pipe(res);
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(shell); // SPA fallback: always serve the original shell
});
await new Promise((r) => server.listen(4173, '127.0.0.1', r));

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'fr-FR' });
// Analytics must not count pre-rendering visits.
await context.route('**/static.cloudflareinsights.com/**', (r) => r.abort());

for (const route of routes) {
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:4173${route}`, { waitUntil: 'networkidle' });
  // Scroll through the page so scroll-triggered animations finish.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1500);
  await page.evaluate(() => {
    // Keep only the page-specific title/description/canonical set by react-helmet.
    const helmetDesc = document.querySelector('meta[name="description"][data-react-helmet]');
    if (helmetDesc) document.querySelectorAll('meta[name="description"]:not([data-react-helmet])').forEach((n) => n.remove());
    // Remove inline animation states so text is visible before JavaScript runs.
    document.querySelectorAll('#root [style*="opacity"]').forEach((el) => { el.style.opacity = ''; el.style.transform = ''; });
  });
  let html = await page.content();
  if (!html.includes('<h1')) throw new Error(`No <h1> rendered for ${route}`);
  const out = path.join(root, route, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(`prerendered ${route} (${html.length} bytes)`);
  await page.close();
}
await browser.close();
server.close();
// 404 fallback keeps the original shell.
fs.writeFileSync(path.join(root, '404.html'), shell);
