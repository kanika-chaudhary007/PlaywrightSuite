/**
 * Install Chromium using the project's Playwright (avoids global npx mismatch).
 * Run from project root: node scripts/install-chromium.js
 */
const { execSync } = require('child_process');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const playwrightCli = path.join(projectRoot, 'node_modules', '@playwright', 'test', 'cli.js');

console.log('Installing Chromium using project Playwright (@playwright/test)...');
console.log('Project root:', projectRoot);

try {
  execSync(`node "${playwrightCli}" install chromium`, {
    stdio: 'inherit',
    cwd: projectRoot
  });
  console.log('Chromium installed successfully.');
} catch (e) {
  console.error('Install failed:', e.message);
  process.exit(1);
}
