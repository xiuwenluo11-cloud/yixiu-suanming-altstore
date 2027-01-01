const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('/usr/local/lib/pnpm/5/.pnpm/node_modules/playwright');

const ROOT = '/workspace/yixiu-ui-kit';
const OUT = '/workspace/yixiu-ui-kit/previews';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.woff2': 'font/woff2',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanUrl = decodeURIComponent(req.url.split('?')[0]);
      const filePath = path.join(ROOT, cleanUrl);
      if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end('Not found: ' + cleanUrl);
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, port: server.address().port });
    });
  });
}

(async () => {
  const { server, port } = await startServer();
  const browser = await chromium.launch({
    executablePath: '/usr/bin/google-chrome',
    args: [
      '--no-sandbox',
      '--use-gl=angle',
      '--use-angle=swiftshader',
      '--enable-webgl',
      '--ignore-gpu-blocklist',
      '--disable-dev-shm-usage',
    ],
  });

  const pages = [
    { src: '01-luopan-A-panel.html', out: '01-luopan-A-panel.png' },
    { src: '01-luopan-B-noframe.html', out: '01-luopan-B-noframe.png' },
    { src: '02-qiuqian.html', out: '02-qiuqian.png' },
    { src: '03-guanxiang.html', out: '03-guanxiang.png' },
    { src: '04-zhishiku.html', out: '04-zhishiku.png' },
  ];

  const context = await browser.newContext({
    viewport: { width: 466, height: 678 },
    deviceScaleFactor: 3,
  });

  for (const item of pages) {
    const page = await context.newPage();
    page.on('pageerror', err => console.error('PAGEERROR', item.src, err));
    page.on('console', msg => {
      if (msg.type() === 'error') console.error('CONSOLE ERR', item.src, msg.text());
    });
    await page.goto(`http://127.0.0.1:${port}/previews/src/${item.src}`, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => window.__PAGE_READY__ === true, { timeout: 20000 });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(OUT, item.out), type: 'png' });
    console.log('Rendered', item.out);
    await page.close();
  }

  // Keep 01-luopan.png synced with B-noframe (default no-frame spec)
  fs.copyFileSync(path.join(OUT, '01-luopan-B-noframe.png'), path.join(OUT, '01-luopan.png'));
  await browser.close();
  server.close();
})();
