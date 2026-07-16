 const { expect } = require('@playwright/test');
 const { config } = require('./config.js');

 class CommonActions {
    constructor(page) {
        this.page = page;
    }

    async waitForVisibility(locator, timeout = null) {
        const waitTimeout = timeout || config.elementVisibilityTimeout;
        await locator.waitFor({ state: 'visible', timeout: waitTimeout });
    }

    async waitAndClick(locator, timeout = null) {
        const waitTimeout = timeout || config.elementClickTimeout;
        await locator.waitFor({ state: 'visible', timeout: waitTimeout });
        await this._safeClick(locator);
    }

    async clickElement(locator, timeout = null) {
        const waitTimeout = timeout || config.elementVisibilityTimeout;
        await this.waitForVisibility(locator, waitTimeout);
        await this._safeClick(locator);
    }

    async forceClick(locator) {
        try {
            await locator.click({ force: true });
        } catch (e) {
            try { await this.page.keyboard.press('Escape'); } catch (_) {}
            await locator.click({ force: true });
        }
    }

    async _dismissOverlaysIfAny() {
        try { await this.page.keyboard.press('Escape'); } catch (_) {}
        const possibleCloseSelectors = [
            "text=Okay, got it",
            "[data-testid='contact-overlay-container'] button",
            "button:has-text('Close')",
            "role=button[name='Close']",
            "//button[contains(@class,'close') or contains(text(),'×') or contains(text(),'Close')]",
        ];
        for (const sel of possibleCloseSelectors) {
            try {
                const btn = this.page.locator(sel).first();
                if (await btn.isVisible({ timeout: config.overlayDismissTimeout }).catch(() => false)) {
                    await btn.click({ timeout: config.overlayClickTimeout }).catch(() => {});
                }
            } catch (_) {}
        }
    }

    async _safeClick(locator) {
        const maxAttempts = 5;
        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                await locator.click();
                return;
            } catch (err) {
                await this._dismissOverlaysIfAny();
                try {
                    await locator.click({ force: true });
                    return;
                } catch (_) {
                    if (attempt === maxAttempts) throw err;
                    // Use config retry delay with exponential backoff
                    await this.page.waitForTimeout(config.retryDelay * attempt);
                }
            }
        }
    }

    async fillInput(locator, value, timeout = null) {
        const waitTimeout = timeout || config.elementFillTimeout;
        await this.waitForVisibility(locator, waitTimeout);
        await locator.fill(value);
    }

    async selectDropdownByValue(locator, value, timeout = null) {
        const waitTimeout = timeout || config.elementSelectTimeout;
        await locator.waitFor({ state: 'visible', timeout: waitTimeout });
        await locator.selectOption({ value });
    }

    /**
     * Check if element is visible with retry mechanism
     * Retries every 500ms for a maximum of 5000ms
     * @param {Object} locator - Playwright locator
     * @param {string} label - Label for logging (optional)
     * @returns {Promise<boolean>} True if element is visible, false otherwise
     */
    async isVisibleWithRetry(locator, label = '') {
        const maxAttempts = 6; // 3000ms / 500ms = 6 attempts
        const interval = 500;
        
        for (let i = 0; i < maxAttempts; i++) {
            try {
                const isVisible = await locator.isVisible({ timeout: interval });
                if (isVisible) {
                    return true;
                }
            } catch (e) {
                // Continue to next attempt
            }
            if (i < maxAttempts - 1) {
                await this.page.waitForTimeout(interval);
            }
        }
        return false;
    }

    async isVisible(locator, label = '') {
        try {
            await locator.waitFor({ state: 'visible' });
            return true;
        } catch (e) {
            console.error(`Element ${label || locator} is not visible.`);
            return false;
        }
    }

    async clickRandomOption(locatorGroup) {
        const count = await locatorGroup.count();
        const randomIndex = Math.floor(Math.random() * count);
        await locatorGroup.nth(randomIndex).click();
    }

    async reloadPage() {
        await this.page.reload({ waitUntil: 'domcontentloaded' });
    }

    async wait(milliseconds) {
        await this.page.waitForTimeout(milliseconds);
    }
        
    async goToUrl(url) {
        await this.page.goto(url);
    }

    async expectVisible(locator, label = '') {
        await expect(locator, `Expect ${label} to be visible`).toBeVisible();
    }

    async clickAndGetText(containerLocator, dropdownIconLocator, index = 0) {
        const item = containerLocator.nth(index);
        await item.waitFor({ state: 'visible', timeout: config.elementVisibilityTimeout });
        const text = (await item.textContent()).trim();
        await dropdownIconLocator.nth(index).click();
        return text;
    }

    async getText(locator, label = '') {
        const text = await locator.textContent();
        console.log(`${label || 'Element'}:`, text);
        return text;
    }
}

module.exports = { CommonActions };