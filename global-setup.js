const os = require('os');
const fs = require('fs');
const path = require('path');

async function globalSetup(config) {
  const resultsDir = path.join(process.cwd(), 'allure-results');
  const historyDir = path.join(resultsDir, 'history');
  
  // Preserve history if it exists
  let historyBackup = null;
  if (fs.existsSync(historyDir)) {
    const tempHistoryDir = path.join(process.cwd(), 'temp-history');
    if (fs.existsSync(tempHistoryDir)) {
      fs.rmSync(tempHistoryDir, { recursive: true, force: true });
    }
    fs.cpSync(historyDir, tempHistoryDir, { recursive: true });
    historyBackup = tempHistoryDir;
  }
  
  // Clean allure-results folder before each test run (so each report only shows current run)
  if (fs.existsSync(resultsDir)) {
    const files = fs.readdirSync(resultsDir);
    for (const file of files) {
      const filePath = path.join(resultsDir, file);
      const stat = fs.statSync(filePath);
      if (stat.isFile()) {
        fs.unlinkSync(filePath);
      } else if (stat.isDirectory() && file !== 'history') {
        fs.rmSync(filePath, { recursive: true, force: true });
      }
    }
  } else {
    fs.mkdirSync(resultsDir, { recursive: true });
  }
  
  // Restore history if it was backed up
  if (historyBackup && fs.existsSync(historyBackup)) {
    fs.cpSync(historyBackup, historyDir, { recursive: true });
    fs.rmSync(historyBackup, { recursive: true, force: true });
  }

  const envFile = path.join(resultsDir, 'environment.properties');

  const envData = [
    `OS=${os.type()} ${os.release()}`,
    `CPU=${os.arch()}`,
    `TotalMemory=${(os.totalmem() / (1024 * 1024 * 1024)).toFixed(2)} GB`,
    `Browser=${config.projects[0].use?.browserName || 'chromium'}`,
    `Environment=Staging`,
    `Build=Playwright-MCP-${new Date().toISOString()}`
  ].join('\n');

  fs.writeFileSync(envFile, envData, 'utf-8');
  console.log('✅ Allure environment.properties generated');
}

module.exports = globalSetup;
