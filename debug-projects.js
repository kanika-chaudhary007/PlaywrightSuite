const { execSync } = require('child_process');

console.log('🔍 Checking Playwright projects...\n');

// List all tests with project info
const output = execSync('npx playwright test --list --reporter=list', { 
  encoding: 'utf-8',
  cwd: process.cwd()
});

const lines = output.split('\n');
const projects = new Set();
const testCounts = {};

lines.forEach(line => {
  const match = line.match(/\[([^\]]+)\]/);
  if (match) {
    const project = match[1];
    projects.add(project);
    testCounts[project] = (testCounts[project] || 0) + 1;
  }
});

console.log('📊 Detected Projects:');
projects.forEach(project => {
  console.log(`  - ${project}: ${testCounts[project]} tests`);
});

console.log('\n✅ Configuration check:');
console.log(`  Total projects: ${projects.size}`);
console.log(`  Expected: 2 (chromium-desktop, chromium-msite)`);

if (projects.size === 2 && projects.has('chromium-desktop') && projects.has('chromium-msite')) {
  console.log('  ✅ Both projects detected correctly!');
} else {
  console.log('  ❌ Project configuration issue detected!');
}

