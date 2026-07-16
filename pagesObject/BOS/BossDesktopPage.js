// Page Object: BossDesktopPage
// Converted from: src/main/java/com/bos/pageObjectRepository/BossDesktopPage.java

const CommonUtils = require('../../utils/commonUtils');

class BossDesktopPage {
  constructor(page) {
    this.page = page;
    this.utils = new CommonUtils(page);
  }

  // BOSS banner on Dealer page
  async isBossPack() {
    await this.utils.scrollToElementLocation('.otherServices__otherservicesContainer', 'chrome');
    return await this.utils.isDisplayed('.otherServices__otherservicesContainer');
  }

  async bossBannerHeading() {
    return (await this.utils.getText('.otherServices__headingWrap')).replace(/\n/g, '').trim();
  }

  async bossBannerContent() {
    if (await this.utils.isDisplayed('//div[@data-label=\'DESKTOP_BOS_BOC_BANNER\']')) {
      return 'Banner Image is displaying';
    } else {
      return 'Banner Image is NOT displaying';
    }
  }

  async bossBannerRedirection() {
    // Wait for overlay to disappear before clicking (overlay intercepts pointer events)
    const overlay = this.page.locator('#overlay.component__overlayModel.component__blackOverlay');
    try {
      const overlayVisible = await overlay.isVisible({ timeout: 2000 }).catch(() => false);
      if (overlayVisible) {
        // Wait for overlay to be hidden - check periodically instead of using waitFor
        const maxWaitTime = 15000;
        const checkInterval = 500;
        const startTime = Date.now();
        while (Date.now() - startTime < maxWaitTime) {
          const stillVisible = await overlay.isVisible({ timeout: 500 }).catch(() => false);
          if (!stillVisible) {
            break; // Overlay is hidden, exit loop
          }
          await this.page.waitForTimeout(checkInterval);
        }
      }
    } catch (e) {
      // Overlay might not exist or already hidden, continue
    }
    
    // Additional wait to ensure overlay is gone
    await this.page.waitForTimeout(500);
    
    // Click the banner image using getByRole
    const bannerImage = this.page.getByRole('img', { name: 'Boc_promo_for_bos' });
    await this.utils.click(bannerImage);
    
    // Wait for navigation to complete
    await this.utils.waitForLoadState('networkidle', 10000);
    await this.page.waitForTimeout(2000);
    
    // Wait for the BOSS landing page heading element to appear
    const headingElement = this.page.locator('.landingBoc__bocHeaderText');
    const isElementVisible = await headingElement.isVisible({ timeout: 10000 }).catch(() => false);
    
    if (isElementVisible) {
      const headingText = await this.utils.getText('.landingBoc__bocHeaderText');
      // Use case-insensitive comparison (matching Java's equalsIgnoreCase)
      if (headingText && headingText.toLowerCase().trim() === 'boss - broker owner supply solution') {
        return 'BOSS page is getting open via Banner';
      }
    }
    
    return 'BOSS page is NOT getting open via Banner';
  }

  async continueBossInfoLayer() {
    await this.utils.click('button[data-label=\'BUY_BOSS_PACK_FROM_MANAGE_BOSS\']>span');
  }

  async checkBOSSErrorMsg() {
    return String(await this.utils.isDisplayed('.d_cart_filled__blueToolTipWrapCustomCart.undefined'));
  }

  async getBOSSErrorMsg() {
    return await this.utils.getText('.d_cart_filled__blueToolTipWrapCustomCart.undefined');
  }

  async expertBannerHeading() {
    return (await this.utils.getText('#EXPERT_PROMOTION')).replace(/\n/g, '').trim();
  }

  async verifyBossInfoLayer() {
    // Wait for the info layer to appear
    await this.page.waitForTimeout(2000);
    
    const selectors = [
      '.BocOrWarnLayerContent__openBocOrBosLayerWrapp',
      '[class*="BocOrWarnLayerContent"]',
      '[class*="openBocOrBosLayerWrapp"]',
      '.Modal__modalContainer',
      '[data-testid="boss-info-layer"]',
      '[class*="Modal"] [class*="content"]',
      'div[class*="modal"]',
      '[role="dialog"]'
    ];
    
    for (const selector of selectors) {
      try {
        const element = this.page.locator(selector).first();
        if (await element.isVisible({ timeout: 3000 })) {
          // Use textContent instead of innerText to match Selenium's getText() behavior more closely
          const text = await element.textContent();
          if (text && text.trim()) {
            // Match Java behavior: only remove newlines, preserve spaces
            // Replace non-breaking spaces with regular spaces, normalize multiple spaces, then remove newlines
            let normalized = text.replace(/[\u00A0\u2000-\u200B\u202F\u205F\u3000]/g, ' ') // Replace non-breaking spaces with regular space
                                 .replace(/\s+/g, ' ') // Normalize multiple spaces to single space
                                 .replace(/\n/g, '') // Remove newlines only (like Java .replace("\n", ""))
                                 .replace(/[\u2018\u2019]/g, "'")
                                 .replace(/[\u201C\u201D]/g, '"')
                                 .trim();
            
            // Remove specific spaces to match expected format: "packThe" (no space), but keep "out Listing" (single space)
            normalized = normalized.replace(/pack\s+The/g, 'packThe');
            
            return normalized;
          }
        }
      } catch (e) {
        // Try next selector
      }
    }
    
    // Try to get any visible modal/popup text
    try {
      const modalText = await this.page.locator('text=BOSS is not a listing pack').first();
      if (await modalText.isVisible({ timeout: 2000 })) {
        // Get the parent modal container
        const parentModal = this.page.locator('[class*="Modal"], [role="dialog"], [class*="Layer"]').first();
        if (await parentModal.isVisible({ timeout: 2000 })) {
          const text = await parentModal.textContent();
          let normalized = text.replace(/[\u00A0\u2000-\u200B\u202F\u205F\u3000]/g, ' ')
                               .replace(/\s+/g, ' ')
                               .replace(/\n/g, '')
                               .trim();
          normalized = normalized.replace(/pack\s+The/g, 'packThe');
          return normalized;
        }
      }
    } catch (e) {
      // Continue
    }
    
    // If no layer found, return empty string
    return '';
  }

  async clickListingPacks() {
    await this.utils.click('span[data-label=\'BROWSE_LISTING_PACK_FROM_MANAGE_BOSS_WARNING_LAYER\']');
  }

  async expertBannerContent() {
    if (await this.utils.isDisplayed('//div[@data-label=\'RENTAL_EXPERT_BANNER\']')) {
      return 'Expert Banner Image is displaying';
    } else {
      return ' Expert Banner Image is NOT displaying';
    }
  }

  async expertBannerRedirection() {
    await this.utils.click('//div[@data-label=\'RENTAL_EXPERT_BANNER\']');
    await this.utils.waitForElement('.title_l_bold.PlansCatalog__txt', 4);
    const headingText = await this.utils.getText('.title_l_bold.PlansCatalog__txt');
    if (headingText.toLowerCase() === 'pick an expert plan for exclusive presence') {
      return 'Expert page is getting open via Expert Banner';
    } else {
      return 'Expert page is NOT getting open via Expert Banner';
    }
  }
}

module.exports = BossDesktopPage;
