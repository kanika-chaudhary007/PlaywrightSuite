/**
 * Serve the latest Allure report over HTTP so the report UI can load data (fixes blank
 * report when opening index.html via file:// due to CORS). Opens the report in the browser.
 *
 * Usage: node scripts/serve-allure-report.js
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const os = require('os');

const projectRoot = process.cwd();
const allureReportDir = path.join(projectRoot, 'allure-report');
const allureReportsDir = path.join(projectRoot, 'allure-reports');

const MIME = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
};

function findLatestReportDir() {
  if (fs.existsSync(allureReportDir)) {
    const idx = path.join(allureReportDir, 'index.html');
    if (fs.existsSync(idx)) return allureReportDir;
  }
  if (!fs.existsSync(allureReportsDir)) return null;
  const dirs = fs.readdirSync(allureReportsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name.startsWith('report-'))
    .map((d) => ({ name: d.name, path: path.join(allureReportsDir, d.name) }))
    .sort((a, b) => (b.name < a.name ? -1 : 1));
  for (const d of dirs) {
    if (fs.existsSync(path.join(d.path, 'index.html'))) return d.path;
  }
  return null;
}

function serveFile(dir, urlPath, res) {
  const parts = urlPath.replace(/^\/+/, '').split('/').filter(Boolean);
  const safePath = path.resolve(path.join(dir, ...parts));
  const dirResolved = path.resolve(dir);
  if (safePath !== dirResolved && !safePath.startsWith(dirResolved + path.sep)) {
    res.writeHead(403); res.end(); return;
  }
  let stat;
  try { stat = fs.statSync(safePath); } catch { res.writeHead(404); res.end(); return; }
  if (stat.isDirectory()) {
    const index = path.join(safePath, 'index.html');
    if (fs.existsSync(index)) return serveFile(dir, urlPath + (urlPath.endsWith('/') ? '' : '/') + 'index.html', res);
    res.writeHead(404); res.end(); return;
  }
  const ext = path.extname(safePath);
  const contentType = MIME[ext] || 'application/octet-stream';
  res.setHeader('Content-Type', contentType);
  res.writeHead(200);
  fs.createReadStream(safePath).pipe(res);
}

function startServer(reportDir) {
  const server = http.createServer((req, res) => {
    const urlPath = (req.url || '/').split('?')[0] || '/';
    const filePath = urlPath === '/' ? '/index.html' : urlPath;
    serveFile(reportDir, filePath, res);
  });

  server.listen(0, '127.0.0.1', () => {
    const port = server.address().port;
    const url = `http://127.0.0.1:${port}`;
    console.log('📊 Allure report is being served (data will load correctly).');
    console.log(`   ${url}`);
    console.log('   Press Ctrl+C to stop the server.\n');
    try {
      if (os.platform() === 'win32') {
        execSync(`start "" "${url}"`, { stdio: 'pipe' });
      } else if (os.platform() === 'darwin') {
        execSync(`open "${url}"`, { stdio: 'pipe' });
      } else {
        execSync(`xdg-open "${url}"`, { stdio: 'pipe' });
      }
    } catch (e) {
      console.log('   Open in browser:', url);
    }
  });

  server.on('error', (err) => {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  });
}

const reportDir = findLatestReportDir();
if (!reportDir) {
  console.error('No Allure report found. Run tests first, then run: npm run allure:open:serve');
  process.exit(1);
}
console.log('Report directory:', reportDir);
startServer(reportDir);
