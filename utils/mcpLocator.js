import { test } from '@playwright/test';

export async function mcpLocator(page, selector: string) {
  let element;
  let healed = false;
  let healingInfo = {};

  try {
    element = await page.locator(selector).first();
    await element.waitFor({ state: 'visible', timeout: 5000 });
  } catch (err) {
    // Example MCP healing logic – adjust to your implementation
    const healedSelector = await global.mcp?.healSelector(page, selector);
    element = await page.locator(healedSelector).first();
    healed = true;
    healingInfo = { original: selector, healed: healedSelector };
  }

  // Log MCP healing info to Allure
  test.info().attachments.push({
    name: `MCP Healing Log - ${selector}`,
    contentType: 'application/json',
    body: JSON.stringify({ healed, healingInfo }, null, 2),
  });

  // Capture screenshot for this step
  const screenshotBuffer = await page.screenshot();
  test.info().attachments.push({
    name: `Screenshot - ${selector}`,
    contentType: 'image/png',
    body: screenshotBuffer,
  });

  return element;
}
