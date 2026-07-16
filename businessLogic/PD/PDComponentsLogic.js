// Business Logic: PD Components Verification
// Functions for verifying different components on PD pages (assertions performed here)
// Uses full row from PDRegression.xlsx (pdTestDataRow) and reads BREADCRUMBS, URL, etc. as needed.

const { expect, test } = require('@playwright/test');
const { PDComponentsPage } = require('../../pagesObject/PD/PDComponentsPage.js');
const { expectTextEqualsAndLog } = require('../../utils/expectAndLogReport.js');
const { attachStepResult, runReportedStep, STEP_FAIL_PREFIX } = require('../../utils/allureStepReport.js');
const configLoader = require('../../utils/configLoader');

/** Section container IDs used by getSectionTextById (update to match your DOM if different). */
const SECTION_IDS = {
  society: 'SocietyComponent',
  ownerDetails: 'div.pd__contentInnerWrap.pd__clrAftr.pd__dealerInfo',
  featuredDealers: 'div.DealerWidget__heading',
  recommendation: 'Recommendations',
  registryRecord: 'RegistryRecord'
};

/**
 * PG (Paying Guest) desktop Overview Bar (#pd_tab_list) tab data-labels, in DOM order — real DOM
 * inspection (2026-07-14). Only 5 tabs exist; there is no Society/Price Trends/Society
 * Reviews/Owner Details tab on PG pages. Verified via data-label (stable) rather than visible
 * text/href, since PG's li items have no <a> child so `overviewBarTabLinks` (`#pd_tab_list li a`)
 * finds nothing on these pages.
 */
const PG_OVERVIEW_BAR_DATA_LABELS = ['OVERVIEW', 'DEALER_DETAILS', 'EXPLORE_LOCALITY', 'RECOMMENDATIONS', 'ARTICLES'];

/**
 * PG (Paying Guest) desktop content sections — real DOM inspection (2026-07-15). Most share the
 * class `div.pd__contentInnerWrap` and are distinguished by data-label; a few have no data-label at
 * all (identified here by id/name instead) or repeat the same class across multiple sibling blocks
 * (`multi: true` — text from every match is joined together for comparison, e.g. REI_OVERVIEW's
 * "what's great" / "what needs attention" blocks). `key` is also the expected-value Excel column
 * name. Add entries here only once a section's selector is confirmed via real DOM inspection —
 * don't guess ids/selectors that haven't actually been seen.
 */
const PG_CONTENT_SECTIONS = [
  // Only KEY_HIGHLIGHTS has data-label on the same div as class pd__contentInnerWrap. The other 5
  // have their data-label on a CHILD div with a different class (pd__pdBlock + component-specific
  // class) nested inside a pd__contentInnerWrap wrapper — not on the wrapper itself. Matching on
  // data-label alone (confirmed unique per real DOM inspection) avoids that class mismatch.
  { key: 'KEY_HIGHLIGHTS', selector: "[data-label='KEY_HIGHLIGHTS']" },
  { key: 'PROPERTY_DETAILS', selector: "[data-label='PROPERTY_DETAILS']" },
  { key: 'ABOUT_PROPERTY', selector: "[data-label='ABOUT_PROPERTY']" },
  { key: 'FOOD_PREFERENCE', selector: "[data-label='FOOD_PREFERENCE']" },
  { key: 'HOUSE_RULES', selector: "[data-label='HOUSE_RULES']" },
  { key: 'FACILITIES', selector: "[data-label='FACILITIES']" },
  // No data-label on these — identified by id/name instead.
  { key: 'LOCALITY_PHOTOS', selector: '#LocalityPhotosComponent' },
  // Commented out (2026-07-15): selector captures a giant phone country-code dropdown alongside
  // the dealer info, not meaningful stable content — needs a narrower selector before re-enabling.
  // { key: 'ADVERTISER_START', selector: "div[name='advertiserStart']" },
  // Commented out (2026-07-15): text includes the live locality-reviews carousel, which changes
  // whenever a new review is posted — exact-match comparison drifts on every run regardless of
  // any real regression. Re-enable once the comparison is narrowed to just the stable "What's
  // great here / What needs attention" summary (excluding the reviews carousel).
  // Two sibling divs share this exact class (differ only by margin classes) — treated as one
  // logical section, text from both joined together.
  // { key: 'REI_OVERVIEW', selector: 'div.pd__contentInnerWrap.pd__reiOverview', multi: true },
  // Has a data-label, but on a `pageComponent`/`fatfooter__FatFooterNew_container` div, not
  // `pd__contentInnerWrap` — different structural pattern from the others above.
  // Commented out (2026-07-15): same volatility problem as REI_OVERVIEW — text includes "View X
  // More" counts and related-search links that drift between runs (mismatched on 3/5 PG tests in
  // one run). A mismatch here also triggers expectTextEqualsAndLog's screenshot-on-failure, which
  // hung 700+s on this element and timed out the whole test (see expectAndLogReport.js timeout
  // fix) — so leaving this active risks flaky hangs even with that fixed. Re-enable once the
  // comparison excludes the dynamic view-more/related-search counts.
  // { key: 'SEO_FAT_FOOTER', selector: "div[data-label='seo_fat_footer']" }
];

class PDComponentsLogic {
  /**
   * @param {import('@playwright/test').Page} page
   * @param {Object} pdTestDataRow - Full row object from PDRegression.xlsx sheet (pdRegression). Use columns e.g. BREADCRUMBS, URL.
   */
  constructor(page, pdTestDataRow = {}) {
    this.page = page;
    this.pdComponentsPage = new PDComponentsPage(page);
    this.pdTestDataRow = pdTestDataRow || {};
  }

  /**
   * Get value from current test data row by column name (e.g. BREADCRUMBS, URL).
   * @param {string} columnName - Column name from Excel sheet (pdRegression)
   * @returns {string}
   */
  getTestDataValue(columnName) {
    const value = this.pdTestDataRow[columnName];
    return value != null ? String(value).trim() : '';
  }

  /**
   * Whether the sheet cell for columnName equals the string 'true' (after trim).
   * Same as: this.getTestDataValue(columnName) === 'true'
   * @param {string} columnName
   * @returns {boolean}
   */
  // Unused (2026-07-15): only referenced from commented-out code paths in verifyLayout/verifySocietyComponents; no active caller in PD scope.
  // getBooleanDataValue(columnName) {
  //   return this.getTestDataValue(columnName) === 'true';
  // }

  /**
   * True if the running Playwright test title or titlePath contains substring (e.g. "HouseVilla" matches "IndependentHouseVillaOwner").
   * @param {import('@playwright/test').TestInfo | undefined} testInfo
   * @param {string} substring
   * @returns {boolean}
   */
  // Unused (2026-07-15): only referenced from commented-out code in verifyLayout; no active caller in PD scope.
  // testInfoTitleIncludes(testInfo, substring) {
  //   if (!testInfo || substring == null || substring === '') return false;
  //   const needle = String(substring);
  //   const title = String(testInfo.title || '');
  //   if (title.includes(needle)) return true;
  //   const path = Array.isArray(testInfo.titlePath) ? testInfo.titlePath.join(' ') : '';
  //   return path.includes(needle);
  // }

  /**
   * Extract price string from text (e.g. "₹ 1.6 Cr", "₹ 50 Lac", "1.6 Cr"). Normalized for comparison.
   * @param {string} text
   * @returns {string} First price-like substring or empty if none found.
   */
  // Unused (2026-07-15): only used by the dead verifyPriceTrendSection (singular); no active caller in PD scope.
  // extractPriceFromText(text) {
  //   if (!text || typeof text !== 'string') return '';
  //   const t = text.trim();
  //   // Match ₹ or $ optional, digits with optional ., then optional Cr/Lac/L
  //   const m = t.match(/(?:₹|Rs\.?|INR|\$)\s*([\d.,]+)\s*(Cr|Lac|L|Lakh|Crore)?/i) || t.match(/([\d.,]+)\s*(Cr|Lac|L|Lakh|Crore)/i);
  //   if (m) return `${m[1].trim()} ${(m[2] || '').trim()}`.replace(/\s+/g, ' ').trim();
  //   return '';
  // }

  /**
   * Masks live/dynamic counts (e.g. "Resale : 103 Properties", "Rent : 84 Properties") with a fixed
   * placeholder so text comparisons don't fail solely because a live listing count changed between
   * when the Excel expected value was captured and when the test ran.
   * @param {string} text
   * @returns {string}
   */
  maskDynamicPropertyCounts(text) {
    if (!text || typeof text !== 'string') return text;
    return text.replace(/(Resale\s*:\s*)\d+(\s*Properties)/gi, '$1N$2')
               .replace(/(Rent\s*:\s*)\d+(\s*Properties)/gi, '$1N$2')
               .replace(/((?:increased|decreased)\s+by\s+)[\d.]+(%)/gi, '$1N$2');
  }

  /**
   * Strips all numeric/rating values (ratings out of 5, review counts, percentages, star glyphs,
   * mention counts like "(4)") from text, leaving only the static labels/structure behind.
   * Use this where a section's numbers are inherently live (change per listing and over time as
   * reviews accumulate) but its labels/layout are fixed and worth verifying against Excel.
   * @param {string} text
   * @returns {string}
   */
  // Unused (2026-07-15): defined but never referenced anywhere in PD scope.
  // stripDynamicValues(text) {
  //   if (!text || typeof text !== 'string') return text;
  //   return text
  //     .replace(/★/g, ' ')
  //     .replace(/\(\s*\d+(\.\d+)?\s*\)/g, '')
  //     .replace(/\d+(\.\d+)?\s*%/g, '')
  //     .replace(/\d+(\.\d+)?/g, '')
  //     .replace(/\s+/g, ' ')
  //     .trim();
  // }

  /**
   * Verify header component (breadcrumb) is visible and matches BREADCRUMBS from test data row.
   * @param {import('@playwright/test').TestInfo} [testInfo] - If provided, breadcrumb actual/expected is attached to the Allure report.
   */
  async verifyBreadcrumbs(testInfo) {
    console.log('Verifying BreadCrumbs component...');
    await expect.soft(this.pdComponentsPage.breadCrumbComponent).toBeVisible();
    const headerText = await this.pdComponentsPage.getHeader();
    expect.soft(headerText).toBeTruthy();
    expect.soft(headerText.trim().length).toBeGreaterThan(0);
    const expectedBreadcrumbs = this.getTestDataValue('BREADCRUMBS');
    await expectTextEqualsAndLog(headerText, expectedBreadcrumbs, testInfo, 'Breadcrumb verification', true, this.pdComponentsPage.breadCrumbComponent);
  }

  // Unused (2026-07-15): only called from the dead verifyAllComponents; no active caller in PD scope.
  // /**
  //  * Verify footer component is visible and has expected elements
  //  */
  // async verifyFooter() {
  //   console.log('Verifying footer component...');
  //   await expect(this.pdComponentsPage.footer).toBeVisible();
  // }

  // Unused (2026-07-15): only called from the dead verifyAllComponents; no active caller in PD scope.
  // /**
  //  * Verify navigation component is visible and functional
  //  */
  // async verifyNavigation() {
  //   console.log('Verifying navigation component...');
  //   await expect(this.pdComponentsPage.navigation).toBeVisible();
  // }

  // Unused (2026-07-15): only called from the dead verifyAllComponents; no active caller in PD scope.
  // /**
  //  * Verify main content area is present and visible
  //  */
  // async verifyMainContent() {
  //   console.log('Verifying main content component...');
  //   await expect(this.pdComponentsPage.mainContent).toBeVisible();
  // }

  // Unused (2026-07-15): only called from the dead verifyAllComponents; no active caller in PD scope.
  // /**
  //  * Verify sidebar component (if applicable)
  //  */
  // async verifySidebar() {
  //   console.log('Verifying sidebar component...');
  //   await expect(this.page.locator('aside').first()).toBeVisible();
  // }

  /**
   * Verify overview bar (PD tabs) - headings appearing in li tags.
   * Expected headings are read from test data column OverviewBarHeading (comma-separated in PDRegression.xlsx).
   * @param {import('@playwright/test').TestInfo} [testInfo] - If provided, each heading verification is attached to the Allure report.
   */
  async verifyOverviewBar(testInfo) {
    console.log('Verifying overview bar (PD tabs)...');
    await expect.soft(this.pdComponentsPage.overviewBarTabsList).toBeVisible();

    const overviewBarHeadingValue = this.getTestDataValue('OverviewBarHeading');
    const expectedHeadings = overviewBarHeadingValue
      ? overviewBarHeadingValue.split(',').map(h => h.trim()).filter(Boolean)
      : [];

    expect.soft(expectedHeadings.length, 'OverviewBarHeading column must be set in test data (PDRegression.xlsx)').toBeGreaterThan(0);

    const linkLocator = this.pdComponentsPage.overviewBarTabLinks;
    const count = await linkLocator.count();
    expect.soft(count).toBe(expectedHeadings.length);

    for (let i = 0; i < expectedHeadings.length; i++) {
      const actualText = (await linkLocator.nth(i).textContent()).trim();
      await expectTextEqualsAndLog(actualText, expectedHeadings[i], testInfo, `Overview bar heading [${i + 1}]`, true, linkLocator.nth(i));
    }
    console.log('Overview bar headings verified.');
  }

  /**
   * PG (Paying Guest) desktop Overview Bar verification — forked from verifyOverviewBar because PG's
   * `#pd_tab_list li` items have no <a> child (so `overviewBarTabLinks` finds 0 elements there) and
   * the tab set itself differs from residential (no Society/Price Trends/Society Reviews/Owner
   * Details tab). Verifies each of PG_OVERVIEW_BAR_DATA_LABELS is present, visible, and in DOM order
   * via its stable data-label attribute instead of comparing visible text against Excel.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyPGOverviewBar(testInfo) {
    console.log('Verifying PG overview bar (PD tabs)...');
    await expect.soft(this.pdComponentsPage.overviewBarTabsList).toBeVisible();

    const tabItems = this.pdComponentsPage.pgOverviewBarTabItems;
    const count = await tabItems.count();
    expect.soft(count, `PG overview bar should have ${PG_OVERVIEW_BAR_DATA_LABELS.length} tabs`).toBe(PG_OVERVIEW_BAR_DATA_LABELS.length);

    // Only index tabs that actually exist — calling .nth(i)/.getAttribute() past the real count
    // hard-throws (unlike expect.soft) once the element genuinely isn't found, which would abort
    // the whole test instead of just recording this one mismatch.
    for (let i = 0; i < PG_OVERVIEW_BAR_DATA_LABELS.length; i++) {
      const expectedLabel = PG_OVERVIEW_BAR_DATA_LABELS[i];
      if (i >= count) {
        await attachStepResult(testInfo, `PG overview bar tab [${i + 1}]`, 'FAIL', `Expected data-label: ${expectedLabel} | Actual: tab not present (only ${count} tabs found)`);
        expect.soft(false, `PG overview bar tab [${i + 1}] should be present`).toBeTruthy();
        continue;
      }
      const tab = tabItems.nth(i);
      await expect.soft(tab).toBeVisible();
      let actualLabel = null;
      try {
        actualLabel = await tab.getAttribute('data-label');
      } catch {
        actualLabel = null;
      }
      const match = actualLabel === expectedLabel;
      await attachStepResult(testInfo, `PG overview bar tab [${i + 1}]`, match ? 'PASS' : 'FAIL', `Expected data-label: ${expectedLabel} | Actual data-label: ${actualLabel}`);
      expect.soft(actualLabel, `PG overview bar tab [${i + 1}] data-label`).toBe(expectedLabel);
    }
    console.log('PG overview bar tabs verified.');
  }

  /**
   * Capture screenshot when a PD details visibility check fails.
   * @param {string} stepName
   * @param {import('@playwright/test').TestInfo} [testInfo]
   * @returns {Promise<string>}
   */
  async capturePDDetailsFailureScreenshot(stepName, testInfo) {
    const safeStep = String(stepName || 'pd-details')
      .replace(/[^a-zA-Z0-9_-]+/g, '_')
      .replace(/_+/g, '_')
      .replace(/^_|_$/g, '');
    const workerId = testInfo && Number.isInteger(testInfo.workerIndex) ? testInfo.workerIndex : 'na';
    const retryId = testInfo && Number.isInteger(testInfo.retry) ? testInfo.retry : 0;
    const screenshotPath = `errors/PDDetailsVisibility_${safeStep}_w${workerId}_r${retryId}_${Date.now()}.png`;
    await this.page.screenshot({ path: screenshotPath, fullPage: true });
    if (testInfo && typeof testInfo.attach === 'function') {
      await testInfo.attach(`PD details failure screenshot - ${stepName}`, {
        path: screenshotPath,
        contentType: 'image/png'
      });
    }
    return screenshotPath;
  }

  /**
   * Assert locator visibility/not-visibility and capture screenshot if assertion fails.
   * @param {string} label
   * @param {import('@playwright/test').Locator} locator
   * @param {boolean} shouldBeVisible
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async assertPDDetailsComponentVisibility(label, locator, shouldBeVisible, testInfo) {
    if (shouldBeVisible) {
      await expect.soft(locator).toBeVisible({ timeout: 7000 });
    } else {
      await expect.soft(locator).not.toBeVisible({ timeout: 7000 });
    }

    const actuallyVisible = await locator.isVisible().catch(() => false);
    const ok = shouldBeVisible ? actuallyVisible : !actuallyVisible;
    if (!ok) {
      await this.capturePDDetailsFailureScreenshot(label, testInfo);
      const expectedText = shouldBeVisible ? 'visible' : 'not visible';
      return `${STEP_FAIL_PREFIX} ${label} expected to be ${expectedText} (screenshot saved under errors/)`;
    }
    return `${label} is ${shouldBeVisible ? 'visible' : 'not visible'}`;
  }

  /**
   * Visibility-only verification for PD details card components.
   * This does NOT compare expected/actual text values; it only checks whether
   * key UI components are appearing:
   * - Price
   * - Price per unit
   * - Estimated EMI
   * - Configuration (e.g. 2BHK) and baths (skipped when test title/path contains "Land")
   * - Property type (e.g. Builder Floor for Sale)
   * - Society/Location line
   * @param {import('@playwright/test').TestInfo} [testInfo]
   * @returns {Promise<boolean>} Always true to keep flow running; failures are recorded in report/test status.
   */
  async verifyPDDetailsVisibilityOnly(testInfo) {
    console.log('Verifying PD details components visibility only...');
    const step = (name, fn) => runReportedStep(testInfo, this.page, name, fn);

    let isPDVisibleInViewport = true;

    await step('Viewport: PD details root block', async () => {
      const inViewport = await this.isElementVisibleOnScreen(this.pdComponentsPage.pdMainDetailBlock);
      if (!inViewport) {
        await this.capturePDDetailsFailureScreenshot('PD details root block not in viewport', testInfo);
        isPDVisibleInViewport = false;
        expect.soft(inViewport, 'PD details root block should be in viewport').toBeTruthy();
        return `${STEP_FAIL_PREFIX} PD details root block not in viewport`;
      }
      return `In viewport: ${inViewport ? 'Yes' : 'No'}`;
    });

    if (isPDVisibleInViewport) {
      await step('Text: PD main detail block ', async () =>
        this.verifyPDMainDetailBlockText(testInfo, 'PD_DETAILS')
      );
    } else {
      await step('Text: PD main detail block (skipped)', async () =>
        'Skipped because PD details root block is not in viewport.'
      );
    }

    // await step('Visibility: PD details root block', async () =>
    //   this.assertPDDetailsComponentVisibility('PD details root block', this.pdComponentsPage.pdMainDetailBlock, true, testInfo)
    // );
    // await step('Visibility: Price', async () =>
    //   this.assertPDDetailsComponentVisibility('Price', this.pdComponentsPage.pdPriceValue, true , testInfo)
    // );
    // await step('Visibility: Price per unit', async () =>
    //   this.assertPDDetailsComponentVisibility('Price per unit', this.pdComponentsPage.pdPricePerUnit, true, testInfo)
    // );
    // await step('Visibility: Estimated EMI', async () =>
    //   this.assertPDDetailsComponentVisibility('Estimated EMI', this.pdComponentsPage.pdEstimatedEmi, true, testInfo)
    // );

    // if (!this.testInfoTitleIncludes(testInfo, 'Land')) {
    //   await step('Visibility: Configuration (BHK)', async () =>
    //     this.assertPDDetailsComponentVisibility('Configuration (BHK)', this.pdComponentsPage.pdBhkConfig, true, testInfo)
    //   );
    // }
    // await step('Visibility: Property type (for sale)', async () =>
    //   this.assertPDDetailsComponentVisibility('Property type (for sale)', this.pdComponentsPage.pdPropertyType, true, testInfo)
    // );
    // await step('Visibility: Society/Location line', async () =>
    //   this.assertPDDetailsComponentVisibility('Society/Location line', this.pdComponentsPage.pdSocietyDetail, true, testInfo)
    // );

    console.log('PD details component visibility verified.');
    return true;
  }

  /**
   * Read PD main detail block text and validate against expected value from Excel.
   * Uses column PD_DETAILS by default.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   * @param {string} [expectedColumn='PD_DETAILS']
   * @returns {Promise<string>}
   */
  async verifyPDMainDetailBlockText(testInfo, expectedColumn = 'PD_DETAILS') {
    const details = await this.pdComponentsPage.getPDMainDetails();
    const actual = (details?.fullText || '').replace(/\s+/g, ' ').trim();
    const expected = this.getTestDataValue(expectedColumn).replace(/\s+/g, ' ').trim();

    expect.soft(actual, `PD main detail block text should not be empty (Excel column: ${expectedColumn})`).toBeTruthy();
    await expectTextEqualsAndLog(
      actual,
      expected,
      testInfo,
      `PD main detail block text verification (${expectedColumn})`,
      true,
      this.pdComponentsPage.pdMainDetailBlock
    );
    return `PD main detail block text checked | Column: ${expectedColumn}`;
  }

  /**
   * Read Layout section text (#FactTableComponent) and validate against expected value from Excel.
   * Uses column LAYOUT_SECTION by default.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   * @param {string} [expectedColumn='LAYOUT_SECTION']
   * @returns {Promise<string>}
   */
  async verifyLayoutSectionText(testInfo, expectedColumn = 'LAYOUT_SECTION') {
    const actual = ((await this.pdComponentsPage.layoutSectionRoot.innerText()) || '')
      .replace(/\s+/g, ' ')
      .trim();
    const expected = this.getTestDataValue(expectedColumn).replace(/\s+/g, ' ').trim();

    expect.soft(actual, `Layout section text (#FactTableComponent) should not be empty`).toBeTruthy();
    expect.soft(
      expected,
      `Expected layout text is empty in Excel column "${expectedColumn}" (set this column in PDRegression)`
    ).toBeTruthy();
    await expectTextEqualsAndLog(
      actual,
      expected,
      testInfo,
      `Layout section text verification (${expectedColumn})`,
      true,
      this.pdComponentsPage.layoutSectionRoot
    );
    return `Layout section text checked | Column: ${expectedColumn}`;
  }

  /**
   * Read Society section text (#SocietyComponent) and validate against expected value from Excel.
   * Uses column SOCIETY_SECTION by default.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   * @param {string} [expectedColumn='SOCIETY_SECTION']
   * @returns {Promise<string>}
   */
  async verifySocietySectionText(testInfo, expectedColumn = 'SOCIETY_SECTION') {
    const actualRaw = (await this.pdComponentsPage.getSectionTextById(SECTION_IDS.society) || '')
      .replace(/\s+/g, ' ')
      .trim();
    const expectedRaw = this.getTestDataValue(expectedColumn).replace(/\s+/g, ' ').trim();

    // Resale/Rent "N Properties" counts are live and change constantly — mask them on both sides
    // so the comparison ignores that one dynamic number instead of failing on it every run.
    const actual = this.maskDynamicPropertyCounts(actualRaw);
    const expected = this.maskDynamicPropertyCounts(expectedRaw);

    expect.soft(actual, `Society section text (#SocietyComponent) should not be empty`).toBeTruthy();
    expect.soft(
      expected,
      `Expected society text is empty in Excel column "${expectedColumn}" (set this column in PDRegression)`
    ).toBeTruthy();
    await expectTextEqualsAndLog(
      actual,
      expected,
      testInfo,
      `Society section text verification (${expectedColumn})`,
      true,
      this.page.locator(`#${SECTION_IDS.society}`).first()
    );
    return `Society section text checked | Column: ${expectedColumn}`;
  }

  /**
   * Read a PG content section's text and validate against its expected value from Excel. Excel
   * column name matches section.key exactly. When section.multi is true, every element matching
   * section.selector is read and their text joined together (e.g. REI_OVERVIEW's two sibling
   * blocks) instead of just the first match. See PG_CONTENT_SECTIONS.
   *
   * Not every section exists on every PG sub-type/listing (e.g. LOCALITY_PHOTOS/ADVERTISER_START/
   * REI_OVERVIEW/SEO_FAT_FOOTER were absent on some real runs). If the locator can't be read within
   * timeoutMs, this is treated as "section not present" (soft-fail, actual = '') rather than
   * throwing — runReportedStep rethrows on error, and one missing optional section shouldn't abort
   * every remaining section/step in verifyPGComponents.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   * @param {{key: string, selector: string, multi?: boolean}} section
   * @param {number} [timeoutMs=10000]
   * @returns {Promise<string>}
   */
  async verifyPGContentSection(testInfo, section, timeoutMs = 10000) {
    const { key, selector, multi } = section;
    const locator = multi ? this.page.locator(selector) : this.pdComponentsPage.pdSectionBySelector(selector);
    let rawText = '';
    try {
      rawText = multi
        ? (await locator.allInnerTexts()).join(' ')
        : ((await locator.innerText({ timeout: timeoutMs })) || '');
    } catch {
      rawText = '';
    }
    const actual = rawText.replace(/\s+/g, ' ').trim();
    const expected = this.getTestDataValue(key).replace(/\s+/g, ' ').trim();

    expect.soft(actual, `${key} section text should not be empty (section may not be present on this listing)`).toBeTruthy();
    await expectTextEqualsAndLog(
      actual,
      expected,
      testInfo,
      `${key} section text verification`,
      true,
      multi ? locator.first() : locator
    );
    return `${key} section text checked`;
  }

  /**
   * Verify layout sections visibility from FactTableComponent.
   * Visibility checks are hardcoded as visible (true) for all layout sections.
   * When testInfo.title (or titlePath) contains "HouseVilla", an extra layout step runs (see below).
   * Property Age is skipped when the title/path contains "Land" (e.g. land PDPs).
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyLayout(testInfo) {
    console.log('Verifying layout sections visibility...');
    const step = (name, fn) => runReportedStep(testInfo, this.page, name, fn);
    await this.page.waitForTimeout(7000);
    await step('Viewport: Layout root block', async () => {
      const inViewport = await this.isElementVisibleOnScreen(this.pdComponentsPage.layoutSectionRoot);
      if (!inViewport) {
        await this.capturePDDetailsFailureScreenshot('Layout root block not in viewport', testInfo);
        throw new Error('Layout root block should be in viewport');
      }
      return `In viewport: ${inViewport ? 'Yes' : 'No'}`;
    });

    await step('Text: Layout section block vs Excel (LAYOUT_SECTION)', async () =>
      this.verifyLayoutSectionText(testInfo, 'LAYOUT_SECTION')
    );

    // await step('Visibility: Area section', async () =>
    //   this.assertPDDetailsComponentVisibility(
    //     'Area section',
    //     this.pdComponentsPage.layoutAreaSection,
    //     this.getBooleanDataValue('AREA'),
    //     testInfo
    //   )
    // );

    // await step('Visibility: Configuration section', async () =>
    //   this.assertPDDetailsComponentVisibility(
    //     'Configuration section',
    //     this.pdComponentsPage.layoutConfigurationSection,
    //     this.getBooleanDataValue('CONFIG'),
    //     testInfo
    //   )
    // );

    // await step('Visibility: Price section', async () =>
    //   this.assertPDDetailsComponentVisibility(
    //     'Price section',
    //     this.pdComponentsPage.layoutPriceSection,
    //     true,
    //     testInfo
    //   )
    // );

    // await step('Visibility: Address section', async () =>
    //   this.assertPDDetailsComponentVisibility(
    //     'Address section',
    //     this.pdComponentsPage.layoutAddressSection,
    //     true,
    //     testInfo
    //   )
    // );

    // await step('Visibility: Floor Number section', async () =>
    //   this.assertPDDetailsComponentVisibility(
    //     'Floor Number section',
    //     this.pdComponentsPage.layoutFloorNumberSection,
    //     true,
    //     testInfo
    //   )
    // );

    // await step('Visibility: Overlooking section', async () =>
    //   this.assertPDDetailsComponentVisibility(
    //     'Overlooking section',
    //     this.pdComponentsPage.layoutOverlookingSection,
    //     this.getBooleanDataValue('OVERLOOKING'),
    //     testInfo
    //   )
    // );

    // await step('Visibility: Facing section', async () =>
    //   this.assertPDDetailsComponentVisibility(
    //     'Facing section',
    //     this.pdComponentsPage.layoutFacingSection,
    //     this.getBooleanDataValue('Facing'),
    //     testInfo
    //   )
    // );

    // if (!this.testInfoTitleIncludes(testInfo, 'Land')) {
    //   await step('Visibility: Property Age section', async () =>
    //     this.assertPDDetailsComponentVisibility(
    //       'Property Age section',
    //       this.pdComponentsPage.layoutPropertyAgeSection,
    //       true,
    //       testInfo
    //     )
    //   );
    // }

    // if (this.testInfoTitleIncludes(testInfo, 'Land')) {
    //   await step('Visibility: Gated Society is appearing or not)', async () =>
    //     this.assertPDDetailsComponentVisibility(
    //       'Gated Society',
    //       this.pdComponentsPage.layoutGatedSocietySection,
    //       true,
    //       testInfo
    //     )
    //   );
    // }

    console.log('Layout sections visibility verified.');
  }

  /**
   * Text inside the element with id RegistryRecord (via getSectionTextById).
   * @returns {Promise<string>}
   */
  async getRegistryRecordSectionText() {
    return this.pdComponentsPage.getSectionTextById(SECTION_IDS.registryRecord);
  }

  /**
   * Verify Registry Record block: expected from Excel column REGISTRY_RECORD vs #RegistryRecord text.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyPDNudge(testInfo) {
    const step = (name, fn) => runReportedStep(testInfo, this.page, name, fn);

    await step('PD Nudge — Verify text (AREA column)', async () => {
      await expect(this.pdComponentsPage.pdNudge).toBeVisible();
      const actual = ((await this.pdComponentsPage.pdNudge.innerText()) || '').replace(/\s+/g, ' ').trim();
      const expected = this.getTestDataValue('AREA').replace(/\s+/g, ' ').trim();
      await expectTextEqualsAndLog(actual, expected, testInfo, 'PD Nudge text verification', true, this.pdComponentsPage.pdNudge);
      return `PD Nudge text verified | Column: AREA`;
    });

    return `PD Nudge verified — text and hover behaviour checked`;
  }

  /**
   * Verify Registry Record section text against the REGISTRY_RECORD column from test data.
   * Only wired into verifyApartmentDealerComponents (Registry Record tab is dealer-flow specific).
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyRegistryRecord(testInfo) {
    console.log('Verifying Registry Record ');
    const expected = this.getTestDataValue('REGISTRY_RECORD');
    const actual = await this.getRegistryRecordSectionText();
    await expectTextEqualsAndLog(actual, expected, testInfo, 'Registry Record section verification', true, this.page.locator(`#${SECTION_IDS.registryRecord}`).first());
    console.log('Registry Record section verified.');
  }

  /**
   * Verify components: header (breadcrumb) then overview bar.
   * Uses same data as current implementation (BREADCRUMBS and OverviewBarHeading from pdTestDataRow).
   * @param {import('@playwright/test').TestInfo} [testInfo] - If provided, passed to verifyHeader for Allure attachment (breadcrumb actual/expected).
   */
  async verifyComponents(testInfo) {
    await runReportedStep(testInfo, this.page, 'Verifying Breadcrumbs', async () => {
      await this.verifyBreadcrumbs(testInfo);
    });
    await runReportedStep(testInfo, this.page, 'Verifying Overview Bar', async () => {
      await this.verifyOverviewBar(testInfo);
    });
    await runReportedStep(testInfo, this.page, 'Verifying PD Details', async () =>
      this.verifyPDDetailsVisibilityOnly(testInfo)
    );
    await runReportedStep(testInfo, this.page, 'Verifying Layout', async () => {
      await this.verifyLayout(testInfo);
    });
    await this.page.waitForTimeout(7000);
    await this.pdComponentsPage.clickOverviewBarTab("Society");
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Society components', async () => {
      await this.verifySocietyComponents(testInfo);
    });

    await this.pdComponentsPage.clickOverviewBarTab("Owner Details");
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Owner Details section text', async () => {
      //await this.verifyOwnerDetailsSectionText(testInfo);
      await this.verifyOwnerDetailsSection(testInfo);
    });

    await this.pdComponentsPage.clickOverviewBarTab("Price Trends");
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Price Details section text', async () => {
      //await this.verifyOwnerDetailsSectionText(testInfo);
      await this.verifyPriceTrendsSection(testInfo,'PRICE_TREND_LOCALITY','PRICE_TREND_SOCIETY');
    });

    await this.pdComponentsPage.clickOverviewBarTab("Society Reviews");
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Society Review components', async () => {
      await this.VerifyingSocietyReviewComponents(testInfo);
    });

    await this.pdComponentsPage.clickOverviewBarTab("Featured Dealers");
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Featured Dealers components', async () => {
      await this.VerifyingFeatureDealerComponents(testInfo);
    });

    await this.pdComponentsPage.clickOverviewBarTab("Recommendations");
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Recommendations section text', async () => {
      await this.verifyingRecommendationsComponents(testInfo);
    });
  }

  /**
   * PG (Paying Guest) desktop PDP verification — independent copy of verifyComponents forked
   * (2026-07-14) once real DOM inspection confirmed PG's #pd_tab_list only has 5 tabs: Overview,
   * Dealer Details, Explore Locality, Recommendations, Articles (no Society/Price Trends/Society
   * Reviews/Owner Details/Featured Dealers tab, and no <a> children the generic verifyOverviewBar
   * expects) — per user confirmation. Uses verifyPGOverviewBar instead of verifyOverviewBar, and
   * omits every tab-click/verify step for tabs that don't exist on PG (clicking a tab that isn't
   * there hangs waitForVisibility until timeout). Also verifies each PG_CONTENT_SECTIONS entry
   * against its like-named Excel column. There's still no dedicated content verification for the
   * Dealer Details/Explore Locality/Recommendations/Articles tabs themselves.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyPGComponents(testInfo) {
    await runReportedStep(testInfo, this.page, 'Verifying Breadcrumbs', async () => {
      await this.verifyBreadcrumbs(testInfo);
    });
    await runReportedStep(testInfo, this.page, 'Verifying PD Details', async () =>
      this.verifyPDDetailsVisibilityOnly(testInfo)
    );
    await runReportedStep(testInfo, this.page, 'Verifying Layout', async () => {
      await this.verifyLayout(testInfo);
    });
    for (const section of PG_CONTENT_SECTIONS) {
      await runReportedStep(testInfo, this.page, `Verifying ${section.key}`, async () =>
        this.verifyPGContentSection(testInfo, section)
      );
    }
    await runReportedStep(testInfo, this.page, 'Verifying Overview Bar', async () => {
      await this.verifyPGOverviewBar(testInfo);
    });
  }

  // Unused (2026-07-15): only called from a fully commented-out RENT test in pdComponentsVerification.spec.js; no active caller.
//   /**
//    * Residential apartment Rent owner PDP: independent copy of verifyComponents, kept separate so rent-specific
//    * tabs/assertions can diverge safely from the sale flow without touching verifyComponents.
//    * @param {import('@playwright/test').TestInfo} [testInfo]
//    */
//   async verifyComponentsRent(testInfo) {
//     await runReportedStep(testInfo, this.page, 'Verifying Breadcrumbs (Rent)', async () => {
//       await this.verifyBreadcrumbs(testInfo);
//     });
//     await runReportedStep(testInfo, this.page, 'Verifying Overview Bar (Rent)', async () => {
//       await this.verifyOverviewBar(testInfo);
//     });
//     await runReportedStep(testInfo, this.page, 'Verifying PD Details (Rent)', async () =>
//       this.verifyPDDetailsVisibilityOnly(testInfo)
//     );
//     await runReportedStep(testInfo, this.page, 'Verifying Layout (Rent)', async () => {
//       await this.verifyLayout(testInfo);
//     });
//     await this.page.waitForTimeout(7000);
//     await this.pdComponentsPage.clickOverviewBarTab("Society");
//     await this.page.waitForTimeout(7000);
//     await runReportedStep(testInfo, this.page, 'Verifying Society components (Rent)', async () => {
//       await this.verifySocietyComponents(testInfo);
//     });
// 
//     await this.pdComponentsPage.clickOverviewBarTab("Owner Details");
//     await this.page.waitForTimeout(7000);
//     await runReportedStep(testInfo, this.page, 'Verifying Owner Details section text (Rent)', async () => {
//       await this.verifyOwnerDetailsSection(testInfo);
//     });
// 
//     await this.pdComponentsPage.clickOverviewBarTab("Price Trends");
//     await this.page.waitForTimeout(7000);
//     await runReportedStep(testInfo, this.page, 'Verifying Price Details section text (Rent)', async () => {
//       await this.verifyPriceTrendsSection(testInfo, 'PRICE_TREND_LOCALITY', 'PRICE_TREND_SOCIETY');
//     });
// 
//     await this.pdComponentsPage.clickOverviewBarTab("Society Reviews");
//     await this.page.waitForTimeout(7000);
//     await runReportedStep(testInfo, this.page, 'Verifying Society Review components (Rent)', async () => {
//       await this.VerifyingSocietyReviewComponents(testInfo);
//     });
// 
//     await this.pdComponentsPage.clickOverviewBarTab("Featured Dealers");
//     await this.page.waitForTimeout(7000);
//     await runReportedStep(testInfo, this.page, 'Verifying Featured Dealers components (Rent)', async () => {
//       await this.VerifyingFeatureDealerComponents(testInfo);
//     });
// 
//     await this.pdComponentsPage.clickOverviewBarTab("Recommendations");
//     await this.page.waitForTimeout(7000);
//     await runReportedStep(testInfo, this.page, 'Verifying Recommendations section text (Rent)', async () => {
//       await this.verifyingRecommendationsComponents(testInfo);
//     });
//   }

  /**
   * Builder floor owner PDP: same flow as verifyComponents, with step names tagged for reports.
   * Adjust when builder-floor tabs or assertions diverge from standard apartment PDPs.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyBuilderFloorComponents(testInfo) {
    await runReportedStep(testInfo, this.page, 'Verifying Breadcrumbs (Builder Floor)', async () => {
      await this.verifyBreadcrumbs(testInfo);
    });
   
    await runReportedStep(testInfo, this.page, 'Verifying Layout (Builder Floor)', async () => {
      await this.verifyLayout(testInfo);
    });
    // await this.pdComponentsPage.clickOverviewBarTab('Society');
    // await this.page.waitForTimeout(7000);
    // await runReportedStep(testInfo, this.page, 'Verifying Society components (Builder Floor)', async () => {
    //   await this.verifySocietyComponents(testInfo);
    // });

    
    await this.pdComponentsPage.clickOverviewBarTab('Owner Details');
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Dealer Details section text (Builder Floor)', async () => {
      await this.verifyOwnerDetailsSection(testInfo);
    });

    // await this.pdComponentsPage.clickOverviewBarTab("Price Trends");
    // await this.page.waitForTimeout(7000);
    // await runReportedStep(testInfo, this.page, 'Verifying Price Details section text', async () => {
    //   //await this.verifyOwnerDetailsSectionText(testInfo);
    //   await this.verifyPriceTrendsSection(testInfo,'PRICE_TREND_LOCALITY','PRICE_TREND_SOCIETY');
    // });

    // await this.pdComponentsPage.clickOverviewBarTab('Society Reviews');
    // await this.page.waitForTimeout(7000);
    // await runReportedStep(testInfo, this.page, 'Verifying Society Review components (Builder Floor)', async () => {
    //   await this.VerifyingSocietyReviewComponents(testInfo);
    // });

      await runReportedStep(testInfo, this.page, 'Verifying Overview Bar (Builder Floor)', async () => {
      await this.verifyOverviewBar(testInfo);
    });
    

    await this.pdComponentsPage.clickOverviewBarTab('Featured Dealers');
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Featured Dealers components (Builder Floor)', async () => {
      await this.VerifyingFeatureDealerComponents(testInfo);
    });

   

    await this.pdComponentsPage.clickOverviewBarTab("Recommendations");
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Recommendations section text', async () => {
      await this.verifyingRecommendationsComponents(testInfo);
    });

  }

  // Unused (2026-07-15): only called from a fully commented-out RENT test in pdComponentsVerification.spec.js; no active caller.
//   /**
//    * Builder floor Rent owner PDP: independent copy of verifyBuilderFloorComponents, kept separate so
//    * rent-specific tabs/assertions can diverge safely from the sale flow.
//    * @param {import('@playwright/test').TestInfo} [testInfo]
//    */
//   async verifyBuilderFloorComponentsRent(testInfo) {
//     await runReportedStep(testInfo, this.page, 'Verifying Breadcrumbs (Builder Floor Rent)', async () => {
//       await this.verifyBreadcrumbs(testInfo);
//     });
//     await runReportedStep(testInfo, this.page, 'Verifying Overview Bar (Builder Floor Rent)', async () => {
//       await this.verifyOverviewBar(testInfo);
//     });
//     await runReportedStep(testInfo, this.page, 'Verifying Layout (Builder Floor Rent)', async () => {
//       await this.verifyLayout(testInfo);
//     });
// 
//     await this.pdComponentsPage.clickOverviewBarTab('Owner Details');
//     await this.page.waitForTimeout(7000);
//     await runReportedStep(testInfo, this.page, 'Verifying Owner Details section text (Builder Floor Rent)', async () => {
//       await this.verifyOwnerDetailsSection(testInfo);
//     });
// 
//     await this.pdComponentsPage.clickOverviewBarTab("Price Trends");
//     await this.page.waitForTimeout(7000);
//     await runReportedStep(testInfo, this.page, 'Verifying Price Details section text (Builder Floor Rent)', async () => {
//       await this.verifyPriceTrendsSection(testInfo, 'PRICE_TREND_LOCALITY', 'PRICE_TREND_SOCIETY');
//     });
// 
//     await this.pdComponentsPage.clickOverviewBarTab('Featured Dealers');
//     await this.page.waitForTimeout(7000);
//     await runReportedStep(testInfo, this.page, 'Verifying Featured Dealers components (Builder Floor Rent)', async () => {
//       await this.VerifyingFeatureDealerComponents(testInfo);
//     });
// 
//     await this.pdComponentsPage.clickOverviewBarTab("Recommendations");
//     await this.page.waitForTimeout(7000);
//     await runReportedStep(testInfo, this.page, 'Verifying Recommendations section text (Builder Floor Rent)', async () => {
//       await this.verifyingRecommendationsComponents(testInfo);
//     });
//   }

  /**
   * Land owner PDP: mirrors verifyBuilderFloorComponents; step names tagged (Land Owner) for reports.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyLandOwnerComponents(testInfo) {
    await runReportedStep(testInfo, this.page, 'Verifying Breadcrumbs (Land Owner)', async () => {
      await this.verifyBreadcrumbs(testInfo);
    });
    await runReportedStep(testInfo, this.page, 'Verifying Overview Bar (Land Owner)', async () => {
      await this.verifyOverviewBar(testInfo);
    });
    const canContinueAfterPDDetails = await runReportedStep(testInfo, this.page, 'Verifying PD Details (Land Owner)', async () =>
      this.verifyPDDetailsVisibilityOnly(testInfo)
    );
    if (canContinueAfterPDDetails === false) {
      console.log('Stopping test flow after PD details pre-check failure (Land Owner).');
      return;
    }
    await runReportedStep(testInfo, this.page, 'Verifying Layout (Land Owner)', async () => {
      await this.verifyLayout(testInfo);
    });
    // await this.pdComponentsPage.clickOverviewBarTab('Society');
    // await this.page.waitForTimeout(7000);
    // await runReportedStep(testInfo, this.page, 'Verifying Society components (Land Owner)', async () => {
    //   await this.verifySocietyComponents(testInfo);
    // });

    await this.pdComponentsPage.clickOverviewBarTab('Owner Details');
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Owner Details section text (Land Owner)', async () => {
      await this.verifyOwnerDetailsSection(testInfo);
    });

    // await this.pdComponentsPage.clickOverviewBarTab('Society Reviews');
    // await this.page.waitForTimeout(7000);
    // await runReportedStep(testInfo, this.page, 'Verifying Society Review components (Land Owner)', async () => {
    //   await this.VerifyingSocietyReviewComponents(testInfo);
    // });

    await this.pdComponentsPage.clickOverviewBarTab('Featured Dealers');
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Featured Dealers components (Land Owner)', async () => {
      await this.VerifyingFeatureDealerComponents(testInfo);
    });
  }

  /**
   * Residential apartment dealer PDP: same flow as verifyComponents, with step names tagged for reports.
   * Adjust when dealer-specific tabs or assertions diverge from owner apartment PDPs.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyApartmentDealerComponents(testInfo) {
    await runReportedStep(testInfo, this.page, 'Verifying Breadcrumbs (Apartment Dealer)', async () => {
      await this.verifyBreadcrumbs(testInfo);
    });
    await runReportedStep(testInfo, this.page, 'Verifying Overview Bar (Apartment Dealer)', async () => {
      await this.verifyOverviewBar(testInfo);
    });
    const canContinueAfterPDDetails = await runReportedStep(testInfo, this.page, 'Verifying PD Details (Apartment Dealer)', async () =>
      this.verifyPDDetailsVisibilityOnly(testInfo)
    );

    await runReportedStep(testInfo, this.page, 'Verifying Layout (Apartment Dealer)', async () => {
      await this.verifyLayout(testInfo);
    });
    await this.pdComponentsPage.clickOverviewBarTab('Society');
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Society components (Apartment Dealer)', async () => {
      await this.verifySocietyComponents(testInfo);
    });

    await this.pdComponentsPage.clickOverviewBarTab('Dealer Details');
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Dealer Details section text (Apartment Dealer)', async () => {
      await this.verifyDealerDetailsSection(testInfo);
    });

    await this.pdComponentsPage.clickOverviewBarTab("Price Trends");
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Price Details section text', async () => {
      //await this.verifyOwnerDetailsSectionText(testInfo);
      await this.verifyPriceTrendsSection(testInfo,'PRICE_TREND_LOCALITY','PRICE_TREND_SOCIETY');
    });

    await this.pdComponentsPage.clickOverviewBarTab("Registry Record");
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Registry Record section text', async () => {
      await this.verifyRegistryRecord(testInfo); 
    });

    await this.pdComponentsPage.clickOverviewBarTab('Society Reviews');
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Society Review components (Apartment Dealer)', async () => {
      await this.VerifyingSocietyReviewComponents(testInfo);
    });

    await this.pdComponentsPage.clickOverviewBarTab("Recommendations");
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Recommendations section text', async () => {
      await this.verifyingRecommendationsComponents(testInfo);
    });

    // await this.pdComponentsPage.clickOverviewBarTab('Featured Dealers');
    // await this.page.waitForTimeout(7000);
    // await runReportedStep(testInfo, this.page, 'Verifying Featured Dealers section text (Apartment Dealer)', async () => {
    //   await this.verifyFeaturedDealersSectionText(testInfo);
    // });
  }

  /**
   * Independent house / villa owner PDP: same flow as verifyComponents, with step names tagged for reports.
   * Adjust this method when house/villa tabs or assertions diverge from apartment PDPs.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyHouseVillaComponents(testInfo) {
    await runReportedStep(testInfo, this.page, 'Verifying Breadcrumbs (House/Villa)', async () => {
      await this.verifyBreadcrumbs(testInfo);
    });
    await runReportedStep(testInfo, this.page, 'Verifying Overview Bar (House/Villa)', async () => {
      await this.verifyOverviewBar(testInfo);
    });
    const canContinueAfterPDDetails = await runReportedStep(testInfo, this.page, 'Verifying PD Details (House/Villa)', async () =>
      this.verifyPDDetailsVisibilityOnly(testInfo)
    );
    if (canContinueAfterPDDetails === false) {
      console.log('Stopping test flow after PD details pre-check failure (House/Villa).');
      return;
    }
    await runReportedStep(testInfo, this.page, 'Verifying Layout (House/Villa)', async () => {
      await this.verifyLayout(testInfo);
    });
    // await runReportedStep(testInfo, this.page, 'Verifying Registry Record (House/Villa)', async () => {
    //   await this.verifyRegistryRecord(testInfo);
    // });
    // await this.pdComponentsPage.clickOverviewBarTab('Society');
    // await this.page.waitForTimeout(7000);
    // await runReportedStep(testInfo, this.page, 'Verifying Society components (House/Villa)', async () => {
    //   await this.verifySocietyComponents(testInfo);
    // });

    await this.pdComponentsPage.clickOverviewBarTab('Owner Details');
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Owner Details section text (House/Villa)', async () => {
     // await this.verifyOwnerDetailsSectionText(testInfo);

      await this.verifyOwnerDetailsSection(testInfo);
    });
    
    // await this.pdComponentsPage.clickOverviewBarTab('Society Reviews');
    // await this.page.waitForTimeout(7000);
    // await runReportedStep(testInfo, this.page, 'Verifying Society Review components (House/Villa)', async () => {
    //   await this.VerifyingSocietyReviewComponents(testInfo);
    // });

    await this.pdComponentsPage.clickOverviewBarTab('Featured Dealers');
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Featured Dealers components (House/Villa)', async () => {
      await this.VerifyingFeatureDealerComponents(testInfo);
    });
  }

  // Unused (2026-07-15): only called from a fully commented-out RENT test in pdComponentsVerification.spec.js; no active caller.
//   /**
//    * House/Villa-type Rent owner PDP: independent copy of verifyHouseVillaComponents, kept separate so
//    * rent-specific tabs/assertions can diverge safely from the sale flow.
//    * Shared by the Independent House/Villa, 1 RK/Studio Apartment, Farm House, and Other Rent test cases —
//    * same as the sale-side verifyHouseVillaComponents being shared by their sale counterparts.
//    * @param {import('@playwright/test').TestInfo} [testInfo]
//    */
//   async verifyHouseVillaComponentsRent(testInfo) {
//     await runReportedStep(testInfo, this.page, 'Verifying Breadcrumbs (House/Villa Rent)', async () => {
//       await this.verifyBreadcrumbs(testInfo);
//     });
//     await runReportedStep(testInfo, this.page, 'Verifying Overview Bar (House/Villa Rent)', async () => {
//       await this.verifyOverviewBar(testInfo);
//     });
//     const canContinueAfterPDDetails = await runReportedStep(testInfo, this.page, 'Verifying PD Details (House/Villa Rent)', async () =>
//       this.verifyPDDetailsVisibilityOnly(testInfo)
//     );
//     if (canContinueAfterPDDetails === false) {
//       console.log('Stopping test flow after PD details pre-check failure (House/Villa Rent).');
//       return;
//     }
//     await runReportedStep(testInfo, this.page, 'Verifying Layout (House/Villa Rent)', async () => {
//       await this.verifyLayout(testInfo);
//     });
// 
//     await this.pdComponentsPage.clickOverviewBarTab('Owner Details');
//     await this.page.waitForTimeout(7000);
//     await runReportedStep(testInfo, this.page, 'Verifying Owner Details section text (House/Villa Rent)', async () => {
//       await this.verifyOwnerDetailsSection(testInfo);
//     });
// 
//     await this.pdComponentsPage.clickOverviewBarTab('Featured Dealers');
//     await this.page.waitForTimeout(7000);
//     await runReportedStep(testInfo, this.page, 'Verifying Featured Dealers components (House/Villa Rent)', async () => {
//       await this.VerifyingFeatureDealerComponents(testInfo);
//     });
//   }

  /**
   * Serviced apartment owner PDP: same flow as verifyHouseVillaComponents, with step names tagged for reports.
   * Adjust this method when serviced-apartment tabs or assertions diverge from house/villa PDPs.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyServiceApartmentComponents(testInfo) {
    await runReportedStep(testInfo, this.page, 'Scrolltolast', async () => {
      await this.scrollToBottomAndBackToTop();
    });
    await runReportedStep(testInfo, this.page, 'Verifying Breadcrumbs (Service Apartment)', async () => {
      await this.verifyBreadcrumbs(testInfo);
    });

    const canContinueAfterPDDetails = await runReportedStep(testInfo, this.page, 'Verifying PD Details (Service Apartment)', async () =>
      this.verifyPDDetailsVisibilityOnly(testInfo)
    );
    if (canContinueAfterPDDetails === false) {
      console.log('Stopping test flow after PD details pre-check failure (Service Apartment).');
      return;
    }
    await runReportedStep(testInfo, this.page, 'Verifying Layout (Service Apartment)', async () => {
      await this.verifyLayout(testInfo);
    });

    await runReportedStep(testInfo, this.page, 'Verifying Overview Bar (Service Apartment)', async () => {
      await this.verifyOverviewBar(testInfo);
    });

    await this.pdComponentsPage.clickOverviewBarTab('Owner Details');
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Owner Details section text (Service Apartment)', async () => {
      await this.verifyOwnerDetailsSection(testInfo);
    });

    await this.pdComponentsPage.clickOverviewBarTab('Featured Dealers');
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Featured Dealers components (Service Apartment)', async () => {
      await this.VerifyingFeatureDealerComponents(testInfo);
    });
  }

  // Unused (2026-07-15): only called from a fully commented-out RENT test in pdComponentsVerification.spec.js; no active caller.
//   /**
//    * Serviced apartment Rent owner PDP: independent copy of verifyServiceApartmentComponents, kept separate
//    * so rent-specific tabs/assertions can diverge safely from the sale flow.
//    * @param {import('@playwright/test').TestInfo} [testInfo]
//    */
//   async verifyServiceApartmentComponentsRent(testInfo) {
//     await runReportedStep(testInfo, this.page, 'Scrolltolast (Service Apartment Rent)', async () => {
//       await this.scrollToBottomAndBackToTop();
//     });
//     await runReportedStep(testInfo, this.page, 'Verifying Breadcrumbs (Service Apartment Rent)', async () => {
//       await this.verifyBreadcrumbs(testInfo);
//     });
// 
//     const canContinueAfterPDDetails = await runReportedStep(testInfo, this.page, 'Verifying PD Details (Service Apartment Rent)', async () =>
//       this.verifyPDDetailsVisibilityOnly(testInfo)
//     );
//     if (canContinueAfterPDDetails === false) {
//       console.log('Stopping test flow after PD details pre-check failure (Service Apartment Rent).');
//       return;
//     }
//     await runReportedStep(testInfo, this.page, 'Verifying Layout (Service Apartment Rent)', async () => {
//       await this.verifyLayout(testInfo);
//     });
// 
//     await runReportedStep(testInfo, this.page, 'Verifying Overview Bar (Service Apartment Rent)', async () => {
//       await this.verifyOverviewBar(testInfo);
//     });
// 
//     await this.pdComponentsPage.clickOverviewBarTab('Owner Details');
//     await this.page.waitForTimeout(7000);
//     await runReportedStep(testInfo, this.page, 'Verifying Owner Details section text (Service Apartment Rent)', async () => {
//       await this.verifyOwnerDetailsSection(testInfo);
//     });
// 
//     await this.pdComponentsPage.clickOverviewBarTab('Featured Dealers');
//     await this.page.waitForTimeout(7000);
//     await runReportedStep(testInfo, this.page, 'Verifying Featured Dealers components (Service Apartment Rent)', async () => {
//       await this.VerifyingFeatureDealerComponents(testInfo);
//     });
//   }

  /**
   * Verify all components for Commercial properties.
   * Mirrors verifyComponents structure with reporting for commercial-specific contexts.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyCommercialComponents(testInfo) {

     await runReportedStep(testInfo, this.page, 'Scrolltolast', async () => {
      await this.scrollToBottomAndBackToTop();
    });
    
    await runReportedStep(testInfo, this.page, 'Verifying Breadcrumbs (Commercial)', async () => {
      await this.verifyBreadcrumbs(testInfo);
    });

    if (this.getTestDataValue('AREA')) {
      await runReportedStep(testInfo, this.page, 'Verifying PD Nudge (Commercial)', async () => {
        return await this.verifyPDNudge(testInfo);
      });
    }
    await runReportedStep(testInfo, this.page, 'Verifying RERA (Commercial)', async () => {
      await expect(this.pdComponentsPage.reraWrap).toBeVisible();
      const actual = ((await this.pdComponentsPage.reraWrap.innerText()) || '').replace(/\s+/g, ' ').trim();
      const expected = this.getTestDataValue('RERA').replace(/\s+/g, ' ').trim();
      await expectTextEqualsAndLog(actual, expected, testInfo, 'RERA section text verification', true, this.pdComponentsPage.reraWrap);
      return `RERA text verified | Column: RERA`;
    });
   
    const canContinueAfterPDDetails = await runReportedStep(testInfo, this.page, 'Verifying PD Details (Commercial)', async () =>
      this.verifyPDDetailsVisibilityOnly(testInfo)
    );
    if (canContinueAfterPDDetails === false) {
      console.log('Stopping test flow after PD details pre-check failure (Commercial).');
      return;
    }

     await runReportedStep(testInfo, this.page, 'Verifying Overview Bar (Commercial)', async () => {
    //  await this.scrollToBottomAndBackToTop();
      await this.verifyOverviewBar(testInfo);

    await runReportedStep(testInfo, this.page, 'Verifying Layout (Commercial)', async () => {
      await this.verifyLayout(testInfo);
    });

    

    if(this.getTestDataValue('PRE_LEASED_DETAILS')){
      
      await this.pdComponentsPage.clickOverviewBarTab("Pre Leased Details");
      await this.page.waitForTimeout(7000);
      
      await runReportedStep(testInfo, this.page, 'Verifying Pre Leased Details section text', async () => {
      const actual = ((await this.pdComponentsPage.preLeasedDetailsSection.innerText()) || '').replace(/\s+/g, ' ').trim();
      const expected = this.getTestDataValue('PRE_LEASED_DETAILS').replace(/\s+/g, ' ').trim();
      await expectTextEqualsAndLog(actual, expected, testInfo, 'Pre Leased Details section text verification', true, this.pdComponentsPage.preLeasedDetailsSection);
      return `Pre Leased Details section text verified | Column: PRE_LEASED_DETAILS`;
    });
    }

    if (this.getTestDataValue('SOCIETY_SECTION')) {
      await this.pdComponentsPage.clickOverviewBarTab('Society');
      await this.page.waitForTimeout(7000);
      await runReportedStep(testInfo, this.page, 'Verifying Society components (Commercial)', async () => {
        await this.verifySocietyComponents(testInfo);
      });
    }

    await this.pdComponentsPage.clickOverviewBarTab('Owner Details');
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Owner Details section text (Commercial)', async () => {
      await this.verifyOwnerDetailsSection(testInfo);
    });

    await this.pdComponentsPage.clickOverviewBarTab('Featured Dealers');
    await this.page.waitForTimeout(7000);
    await runReportedStep(testInfo, this.page, 'Verifying Featured Dealers components (Commercial)', async () => {
      await this.VerifyingFeatureDealerComponents(testInfo);
    });

    // await this.pdComponentsPage.clickOverviewBarTab("Recommendations");
    // await this.page.waitForTimeout(7000);
    // await runReportedStep(testInfo, this.page, 'Verifying Recommendations section text', async () => {
    //   await this.verifyingCommRecommendations(testInfo);
    // });
    
    
    });
  }

  /**
   * Get text of Owner Details section by its container id.
   * @returns {Promise<string>}
   */
  async getOwnerDetailsSectionText() {
    return this.pdComponentsPage.getSectionTextById(SECTION_IDS.ownerDetails);
  }

  /**
   * Verify Dealer Details section text against dealerDetails column from test data.
   * Section locator: .pd__contentInnerWrap.pd__clrAftr.pd__dealerInfo
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyDealerDetailsSection(testInfo) {
    const expected = this.getTestDataValue('OWNER_DETAILS_SECTION_TXT');
    const actual = await this.getOwnerDetailsSectionText();
    await expectTextEqualsAndLog(
      actual,
      expected,
      testInfo,
      'Dealer Details section text verification',
      true,
      this.page.locator(SECTION_IDS.ownerDetails).first()
    );
  }

  /**
   * Get text of Featured Dealers section by its container id.
   * @returns {Promise<string>}
   */
  async getFeaturedDealersSectionText() {
    return this.pdComponentsPage.getSectionTextById(SECTION_IDS.featuredDealers);
  }

  // Unused (2026-07-15): defined but never referenced (or only from other dead code) anywhere in PD scope.
//   /**
//    * Get text of Recommendation section by its container id/selector.
//    * @returns {Promise<string>}
//    */
//   async getRecommendationSectionText() {
//     return this.pdComponentsPage.getSectionTextById(SECTION_IDS.recommendation);
//   }

  /**
   * Verify Featured Dealers section text against FEATURED_DEALERS_SECTION_TXT column from Excel.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyFeaturedDealersSectionText(testInfo) {
    const expected = this.getTestDataValue('FEATURED_DEALERS');
    const actual = await this.getFeaturedDealersSectionText();
    await expectTextEqualsAndLog(actual, expected, testInfo, 'Featured Dealers section text verification', true, this.pdComponentsPage.featureDealer);
  }

  /**
   * Verify Featured Dealer components:
   * 1) section text (via verifyFeaturedDealersSectionText)
   * 2) Dealer carousel wrapper visibility
   * 3) More dealers wrapper visibility
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async VerifyingFeatureDealerComponents(testInfo) {
    const step = (name, fn) => runReportedStep(testInfo, this.page, name, fn);

    await step('Featured Dealer — Verifying section text', async () => {
      await this.verifyFeaturedDealersSectionText(testInfo);
      return 'Featured Dealers section text verified.';
    });

    await step('Featured Dealer — Visibility: DealerCaraousel__dealerwrap', async () =>
      this.assertPDDetailsComponentVisibility(
        'Dealer carousel wrapper',
        this.pdComponentsPage.featureDealerCarouselWrap,
        true,
        testInfo
      )
    );

    await step('Featured Dealer — Visibility: MoreDealers__outerwrap.MoreDealers__moreDealersWidth', async () =>
      this.assertPDDetailsComponentVisibility(
        'More dealers wrapper',
        this.pdComponentsPage.moreDealersOuterWrap,
        true,
        testInfo
      )
    );
  }

  /**
   * Verify Recommendations components visibility.
   * 1) div.Recommendations (or div#Recommendations)
   * 2) section.recommNB (or section containing #recommNB)
   * 3) #PD_NEW_LAUNCH
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyingRecommendationsComponents(testInfo) {
    const step = (name, fn) => runReportedStep(testInfo, this.page, name, fn);

    await step('Validate Similar Properties Section', async () => {
      const actualHeading = ((await this.pdComponentsPage.similarPropertiesHeading.textContent()) || '').trim();
      await expectTextEqualsAndLog(
        actualHeading,
        'Similar Properties',
        testInfo,
        'Similar Properties heading text verification',
        true,
        this.pdComponentsPage.similarPropertiesHeading
      );

      const tuplesResult = await this.assertPDDetailsComponentVisibility(
        'Similar Properties tuples (#pdReactVsp > div)',
        this.pdComponentsPage.similarPropertiesTuples,
        true,
        testInfo
      );
      return `Similar Properties heading text validated | ${tuplesResult}`;
    });

    await step('Validate New Launch Project Section', async () => {
      const actualHeading = ((await this.pdComponentsPage.newLaunchProjectHeading.textContent()) || '').trim();
      await expectTextEqualsAndLog(
        actualHeading,
        'Newly launched projects',
        testInfo,
        'New Launch Project heading text verification',
        true,
        this.pdComponentsPage.newLaunchProjectHeading
      );

      const tuplesResult = await this.assertPDDetailsComponentVisibility(
        "New Launch Project tuples",
        this.pdComponentsPage.newLaunchProjectTuples,
        true,
        testInfo
      );
      return `New Launch Project heading text validated | ${tuplesResult}`;
    });
  }

  // Unused (2026-07-15): defined but never referenced (or only from other dead code) anywhere in PD scope.
//   /**
//    * Returns the text of the section currently in the viewport (e.g. after clicking a tab like Society).
//    * Call after clickOverviewBarTab(tabName) to get the content now visible.
//    * @returns {Promise<string>}
//    */
//   async getVisibleSectionText() {
//     return this.pdComponentsPage.getVisibleViewportTextFromMain();
//   }

  /**
   * Check whether an element is actually on the current viewport (without auto-scrolling).
   * Visibility = rendered + intersects viewport bounds.
   * @param {import('@playwright/test').Locator} locator
   * @param {number} [timeoutMs=5000]
   * @returns {Promise<boolean>}
   */
  async isElementVisibleOnScreen(locator, timeoutMs = 15000) {
    try {
      const handle = await locator.elementHandle({ timeout: timeoutMs });
      if (!handle) return false;
      return await handle.evaluate((el) => {
        const style = window.getComputedStyle(el);
        if (
          style.display === 'none' ||
          style.visibility === 'hidden' ||
          style.visibility === 'collapse' ||
          style.opacity === '0'
        ) {
          return false;
        }
        const rect = el.getBoundingClientRect();
        return (
          rect.width > 0 &&
          rect.height > 0 &&
          rect.bottom > 0 &&
          rect.right > 0 &&
          rect.top < window.innerHeight &&
          rect.left < window.innerWidth
        );
      });
    } catch {
      return false;
    }
  }

  /**
   * Verify all components within the Society section.
   * Same pattern as verifyLayout: runReportedStep + assertPDDetailsComponentVisibility
   * (soft assertions; one failure does not stop remaining steps; test fails if any soft assert failed).
   * Total Occupied Area is optional: missing/hidden on some PDPs — step passes with an explanatory message (no failure).
   * All components expect visible (true) for now; use getBooleanDataValue('COLUMN') inline when needed.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifySocietyComponents(testInfo) {
    const step = (name, fn) => runReportedStep(testInfo, this.page, name, fn);
    let isSocietyVisibleInViewport = true;

    await step('Viewport: Society root block', async () => {
      const societyRoot = this.page.locator(`#${SECTION_IDS.society}`).first();
      const inViewport = await this.isElementVisibleOnScreen(societyRoot);
      if (!inViewport) {
        await this.capturePDDetailsFailureScreenshot('Society root block not in viewport', testInfo);
        isSocietyVisibleInViewport = false;
        expect.soft(inViewport, 'Society root block should be in viewport').toBeTruthy();
        return `${STEP_FAIL_PREFIX} Society root block not in viewport`;
      }
      return `In viewport: ${inViewport ? 'Yes' : 'No'}`;
    });

    if (isSocietyVisibleInViewport) {
      await step('Text: Society section block vs Excel (SOCIETY_SECTION)', async () =>
        this.verifySocietySectionText(testInfo, 'SOCIETY_SECTION')
      );
    } else {
      await step('Text: Society section block (skipped)', async () =>
        'Skipped because Society root block is not in viewport.'
      );
    }

    // await step('Visibility: Society Title', async () =>
    //   this.assertPDDetailsComponentVisibility(
    //     'Society Title',
    //     this.pdComponentsPage.societySectionTitle,
    //     true,
    //     testInfo
    //   )
    // );

    // await step('Visibility: Project Name', async () =>
    //   this.assertPDDetailsComponentVisibility(
    //     'Project Name',
    //     this.pdComponentsPage.societyProjectName,
    //     this.getBooleanDataValue('Project_Name'),
    //     testInfo
    //   )
    // );

    // await step('Visibility: Total Occupied Area Info (optional on some PDPs)', async () => {
    //   const loc = this.pdComponentsPage.totalOccupiedAreaBlock;
    //   // const onScreen = await this.isElementVisibleOnScreen(loc);
    //   // if (!onScreen) {
    //   //   return 'Not visible — valid for some property detail pages; step passes';
    //   // }
    //   return this.assertPDDetailsComponentVisibility(
    //     'Total occupied area block',
    //     loc,
    //     this.getBooleanDataValue('Total_Occupied'),
    //     testInfo
    //   );
    // });

    // await step('Visibility: Project Details Info', async () =>
    //   this.assertPDDetailsComponentVisibility(
    //     'Project Details',
    //     this.pdComponentsPage.projectDetailsBlock,
    //     this.getBooleanDataValue('Project_Details'),
    //     testInfo
    //   )
    // );

    // await step('Visibility: Configuration Info', async () =>
    //   this.assertPDDetailsComponentVisibility(
    //     'Configuration (Society)',
    //     this.pdComponentsPage.configurationBlock,
    //     this.getBooleanDataValue('Config_Info'),
    //     testInfo
    //   )
    // );

    // await step('Visibility: Property Types Info', async () =>
    //   this.assertPDDetailsComponentVisibility(
    //     'Property Types',
    //     this.pdComponentsPage.propertyTypesBlock,
    //     true,
    //     testInfo
    //   )
    // );

    // await step('Visibility: Additional Details Text', async () =>
    //   this.assertPDDetailsComponentVisibility(
    //     'Additional Detail text',
    //     this.pdComponentsPage.additionalDetailText,
    //     true,
    //     testInfo
    //   )
    // );

    // await step('Visibility: Resale Properties Link', async () =>
    //   this.assertPDDetailsComponentVisibility(
    //     'Resale properties link',
    //     this.pdComponentsPage.resalePropertiesLink,
    //     this.getBooleanDataValue('Resale_Link'),
    //     testInfo
    //   )
    // );

    // await step('Visibility: Rent Properties Link', async () =>
    //   this.assertPDDetailsComponentVisibility(
    //     'Rent properties link',
    //     this.pdComponentsPage.rentPropertiesLink,
    //     this.getBooleanDataValue('Rent_Link'),
    //     testInfo
    //   )
    // );

    // await step('Visibility: Download brochure button', async () =>
    //   this.assertPDDetailsComponentVisibility(
    //     'Download brochure button',
    //     this.pdComponentsPage.societyDownloadBrochureLink,
    //     this.getBooleanDataValue('Brochure'),
    //     testInfo
    //   )
    // );

    // await step('Visibility: Locality photos and videos section', async () => {
    //   const loc = this.pdComponentsPage.localityPhotosSection;
    //   await loc.scrollIntoViewIfNeeded().catch(() => {});
    //   return this.assertPDDetailsComponentVisibility(
    //     'Locality photos/videos (#LocalityPhotosComponent)',
    //     loc,
    //     true,
    //     testInfo
    //   );
    // });

    console.log('Society section components visibility verified.');
  }

  // Unused (2026-07-15): defined but never referenced (or only from other dead code) anywhere in PD scope.
//   /**
//    * Verify individual components within the Society Reviews section.
//    * Handles the carousel dynamically (validates positive if present or absent).
//    * @param {import('@playwright/test').TestInfo} [testInfo]
//    */
//   async verifySocietyReviewsComponents(testInfo) {
//     const page = this.page;
//     const step = (name, fn) => runReportedStep(testInfo, page, name, fn);
// 
//     try {
//       await step('Visibility: Society Reviews Heading Wrap', async () => {
//         await expect(this.pdComponentsPage.societyReviewsHeadingWrap).toBeVisible();
//         return 'Visible on screen: Yes';
//       });
//     } catch (e) { }
// 
//     try {
//       await step('Visibility: Society Reviews Top Wrapper', async () => {
//         await expect(this.pdComponentsPage.societyReviewsTopWrapper).toBeVisible();
//         return 'Visible on screen: Yes';
//       });
//     } catch (e) { }
// 
//     try {
//       await step('Visibility: Society Reviews Component Heading', async () => {
//         await expect(this.pdComponentsPage.societyReviewsComponentHeading).toBeVisible();
//         return 'Visible on screen: Yes';
//       });
//     } catch (e) { }
// 
//     try {
//       await step('Visibility: Society Reviews Chips', async () => {
//         // Only run this if the chips section actually exists in the DOM for this property
//         if (await this.pdComponentsPage.societyReviewsChips.isVisible()) {
//           await expect(this.pdComponentsPage.societyReviewsChips).toBeVisible();
//           return 'Visible on screen: Yes';
//         }
//         return 'Visible on screen: No (Chips are optional)';
//       });
//     } catch (e) { }
// 
//     // Carousel Logic (Handles both positive cases: Present or Not Present)
//     await step('Visibility & Count: Society Reviews Carousel', async () => {
//       const carouselLoc = this.pdComponentsPage.societyReviewsCarouselContainer;
// 
//       // Scroll to it if needed
//       await carouselLoc.scrollIntoViewIfNeeded().catch(() => { });
//       const isVisible = await carouselLoc.isVisible().catch(() => false);
// 
//       if (!isVisible) {
//         return 'Carousel container is NOT present. Valid positive state for this property.';
//       } else {
//         // If it is present, ensure there are multiple items appearing
//         const count = await carouselLoc.count();
//         expect.soft(count, 'Expected carousels to be present on page').toBeGreaterThan(0);
//         return `Carousel container IS present. Number of carousels appearing: ${count}.`;
//       }
//     });
// 
//     try {
//       await step('Visibility: Society Reviews Feedback Bar', async () => {
//         await expect(this.pdComponentsPage.societyReviewsFeedbackBar).toBeVisible();
//         return 'Visible on screen: Yes';
//       });
//     } catch (e) { }
// 
//     try {
//       await step('Visibility: Society Reviews CTA Feedback', async () => {
//         await expect(this.pdComponentsPage.societyReviewsCtaFeedback).toBeVisible();
//         return 'Visible on screen: Yes';
//       });
//     } catch (e) { }
//   }

  /**
   * Verify Owner Details section: all locators checked for visibility on screen/UI.
   * Each step is reported to Allure with PASS/FAIL, visibility/clickability/data; screenshot on failure.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyOwnerDetailsSection(testInfo) {
    const page = this.page;
    const attach = (name, status, details) => testInfo && attachStepResult(testInfo, name, status, details);
    const step = (name, fn) => runReportedStep(testInfo, page, name, fn);

    const screenshotOnFail = async (stepName) => {
      if (testInfo && typeof testInfo.attach === 'function') {
        try {
          const screenshot = await page.screenshot();
          await testInfo.attach(`${stepName} - Screenshot on failure`, { body: screenshot, contentType: 'image/png' });
        } catch (e) { /* ignore */ }
      }
    };

    // await step('Viewport: Owner Details root block', async () => {
    //   const ownerDetailsRoot = this.page.locator(this.pdComponentsPage.ownerDetailsRootTab).first();
    //   const inViewport = await this.isElementVisibleOnScreen(ownerDetailsRoot);
    //   if (!inViewport) {
    //     await this.capturePDDetailsFailureScreenshot('Owner Details root block not in viewport', testInfo);
    //     throw new Error('Owner Details root block should be in viewport');
    //   }
    //   return `In viewport: ${inViewport ? 'Yes' : 'No'}`;
    // });

    await step('Visibility & Click: OWNER_DETAILS tab', async () => {
      const visible = await this.isElementVisibleOnScreen(this.pdComponentsPage.ownerDetailsAfterClick);
      expect.soft(visible, 'OWNER_DETAILS tab should be visible').toBe(true);
      if (!visible) {
        await screenshotOnFail('Visibility & Click: OWNER_DETAILS tab');
        return `${STEP_FAIL_PREFIX} Visible on screen: No | Skipped click.`;
      }
      await this.pdComponentsPage.ownerDetailsTab.click();
      await this.page.waitForTimeout(1000);
      console.log('Owner Details section verified.');
      return 'Visible on screen: Yes | Clicked: Yes';
    });

    await step('Visibility: VIEW_PHONE input', async () => {
      const visible = await this.isElementVisibleOnScreen(this.pdComponentsPage.viewPhoneInput);
      expect.soft(visible, 'VIEW_PHONE input should be visible').toBe(true);
      if (!visible) {
        await screenshotOnFail('Visibility: VIEW_PHONE input');
        return `${STEP_FAIL_PREFIX} Visible on screen: No.`;
      }
      return 'Visible on screen: Yes';
    });

    await step('Visibility: pd__heading div', async () => {
      const visible = await this.isElementVisibleOnScreen(this.pdComponentsPage.pdHeading);
      expect.soft(visible, 'pd__heading div should be visible').toBe(true);
      if (!visible) {
        await screenshotOnFail('Visibility: pd__heading div');
        return `${STEP_FAIL_PREFIX} Visible on screen: No.`;
      }
      return 'Visible on screen: Yes';
    });

    await step('Visibility & Clickability: Individual radio (identityRadio1I)', async () => {
      const loc = this.pdComponentsPage.identityRadioIndividual;
      const visible = await loc.isVisible().catch(() => false);
      expect.soft(visible, 'Individual radio should be visible').toBe(true);
      if (!visible) {
        await screenshotOnFail('Visibility & Clickability: Individual radio (identityRadio1I)');
        return `${STEP_FAIL_PREFIX} Visible on screen: No.`;
      }
      await expect(loc).toBeEnabled();
      await loc.click();
      return 'Visible on screen: Yes | Clickable: Yes';
    });

    await step('Visibility & Clickability: Dealer radio (identityRadio1D)', async () => {
      const loc = this.pdComponentsPage.identityRadioDealer;
      const visible = await loc.isVisible().catch(() => false);
      expect.soft(visible, 'Dealer radio should be visible').toBe(true);
      if (!visible) {
        await screenshotOnFail('Visibility & Clickability: Dealer radio (identityRadio1D)');
        return `${STEP_FAIL_PREFIX} Visible on screen: No.`;
      }
      await expect(loc).toBeEnabled();
      await loc.click();
      return 'Visible on screen: Yes | Clickable: Yes';
    });

    await step('Visibility: Investment radio (reason to buy) should NOT be visible', async () => {
      const loc = this.pdComponentsPage.investorPreferenceRadio;
      const visible = await loc.isVisible().catch(() => false);
      expect.soft(visible, 'Investment radio should NOT be visible').toBe(false);
      if (visible) {
        await screenshotOnFail('Visibility: Investment radio (reason to buy) should NOT be visible');
        return `${STEP_FAIL_PREFIX} Visible on screen: Yes (unexpected).`;
      }
      return 'Visible on screen: No (expected)';
    });

    await step('Visibility: Non-investment radio should NOT be visible', async () => {
      const loc = this.pdComponentsPage.nonInvestorPreferenceRadio;
      const visible = await loc.isVisible().catch(() => false);
      expect.soft(visible, 'Non-investment radio should NOT be visible').toBe(false);
      if (visible) {
        await screenshotOnFail('Visibility: Non-investment radio should NOT be visible');
        return `${STEP_FAIL_PREFIX} Visible on screen: Yes (unexpected).`;
      }
      return 'Visible on screen: No (expected)';
    });

    await step('Visibility: Phone Number input', async () => {
      const visible = await this.isElementVisibleOnScreen(this.pdComponentsPage.phoneNumberInput);
      expect.soft(visible, 'Phone Number input should be visible').toBe(true);
      if (!visible) {
        await screenshotOnFail('Visibility: Phone Number input');
        return `${STEP_FAIL_PREFIX} Visible on screen: No.`;
      }
      return 'Visible on screen: Yes';
    });

    await step('Visibility & Clickability: Share mobile info checkbox (share_mobile_infoY)', async () => {
      const loc = this.pdComponentsPage.shareMobileInfoCheckbox;
      const visible = await this.isElementVisibleOnScreen(loc);
      expect.soft(visible, 'Share mobile info checkbox should be visible').toBe(true);
      if (!visible) {
        await screenshotOnFail('Visibility & Clickability: Share mobile info checkbox (share_mobile_infoY)');
        return `${STEP_FAIL_PREFIX} Visible on screen: No.`;
      }
      await expect(loc).toBeEnabled();
      return 'Visible on screen: Yes | Clickable: Yes';
    });

    await step('Visibility, Click & Fill: Message textarea (name=msg)', async () => {
      const loc = this.pdComponentsPage.messageTextarea;
      const visible = await this.isElementVisibleOnScreen(loc);
      expect.soft(visible, 'Message textarea should be visible').toBe(true);
      if (!visible) {
        await screenshotOnFail('Visibility, Click & Fill: Message textarea (name=msg)');
        return `${STEP_FAIL_PREFIX} Visible on screen: No.`;
      }
      await loc.click();
      await loc.fill('for testing purpose');
      return 'Visible on screen: Yes | Clicked: Yes | Data value entered: "for testing purpose"';
    });

    await step('Visibility & Clickability: Send Email & SMS button', async () => {
      const loc = this.pdComponentsPage.sendEmailSmsButton;
      const visible = await this.isElementVisibleOnScreen(loc);
      expect.soft(visible, 'Send Email & SMS button should be visible').toBe(true);
      if (!visible) {
        await screenshotOnFail('Visibility & Clickability: Send Email & SMS button');
        return `${STEP_FAIL_PREFIX} Visible on screen: No.`;
      }
      await expect(loc).toBeEnabled();
      await loc.click();
      return 'Visible on screen: Yes | Clickable: Yes | Clicked: Yes';
    });

    attach('Owner Details section', 'PASS', 'All visibility and clickability steps completed.');
  }

  // Unused (2026-07-15): defined but never referenced (or only from other dead code) anywhere in PD scope.
//   /**
//    * Verify Price Trends section: PRICE_TRENDS tab, Price Insights heading, subheading, TUPLE rows.
//    * Each step reported to Allure with PASS/FAIL and data values; screenshot on failure.
//    * @param {import('@playwright/test').TestInfo} [testInfo]
//    */
//   async verifyPriceTrendSection(testInfo) {
//     const page = this.page;
//     const step = (name, fn) => runReportedStep(testInfo, page, name, fn);
//     const attach = (name, status, details) => testInfo && attachStepResult(testInfo, name, status, details);
// 
//     const priceTrendsVisible = await this.isElementVisibleOnScreen(this.pdComponentsPage.priceTrendsTab);
//     await step('Visibility & Click: PRICE_TRENDS tab', async () => {
//       if (!priceTrendsVisible) return 'Visible on screen: No | Skipped.';
//       await this.pdComponentsPage.priceTrendsTab.click();
//       await this.page.waitForTimeout(1000);
//       return 'Visible on screen: Yes | Clicked: Yes';
//     });
//     if (!priceTrendsVisible) {
//       attach('Price Trends section', 'INFO', 'PRICE_TRENDS tab not visible; remaining steps skipped.');
//       return;
//     }
// 
//     await step('Visibility: Price Trend & Comparison header (h2)', async () => {
//       const loc = this.pdComponentsPage.priceTrendComparisonHeader;
//       const visible = await this.isElementVisibleOnScreen(loc);
//       if (!visible) return 'Visible on screen: No.';
//       const headingText = (await loc.textContent()).trim() || '';
//       if (testInfo && typeof testInfo.attach === 'function') {
//         await testInfo.attach('Price Trend & Comparison heading text', {
//           body: `Heading text: ${headingText}`,
//           contentType: 'text/plain'
//         });
//       }
//       return `Visible on screen: Yes | Heading text: "${headingText}"`;
//     });
// 
//     await step('Visibility: Price Insights heading', async () => {
//       const loc = this.pdComponentsPage.priceInsightsHeading;
//       await loc.scrollIntoViewIfNeeded().catch(() => { });
//       await this.page.waitForTimeout(500);
//       const visible = await this.isElementVisibleOnScreen(loc);
//       return `Visible on screen: ${visible ? 'Yes' : 'No'}`;
//     });
// 
//     await step('Visibility: Subheading (For NDA Century Apartments, Sector 1, Noida)', async () => {
//       const visible = await this.isElementVisibleOnScreen(this.pdComponentsPage.priceTrendsSubheading);
//       return `Visible on screen: ${visible ? 'Yes' : 'No'}`;
//     });
// 
//     await step('Visibility & Price verification: TUPLE[1] vs PD_DETAILS (Excel)', async () => {
//       const loc = this.pdComponentsPage.priceTuple1;
//       const visible = await this.isElementVisibleOnScreen(loc);
//       if (!visible) return 'Visible on screen: No | Price comparison skipped.';
//       const tupleText = (await loc.textContent()).trim() || '';
//       const actualPrice = this.extractPriceFromText(tupleText) || tupleText;
//       const pdDetailsFromExcel = this.getTestDataValue('PD_DETAILS');
//       const expectedPrice = this.extractPriceFromText(pdDetailsFromExcel);
//       const match = actualPrice === expectedPrice;
// 
//       if (testInfo && typeof testInfo.attach === 'function') {
//         await testInfo.attach('Price comparison (Expected vs Actual)', {
//           body: [
//             `Expected: ${expectedPrice || '(from Excel PD_DETAILS column)'}`,
//             `Actual: ${actualPrice || '(from TUPLE[1] on page)'}`,
//             `Match: ${match ? 'Yes' : 'No'}`
//           ].join('\n'),
//           contentType: 'text/plain'
//         });
//       }
// 
//       if (!actualPrice && !expectedPrice) {
//         return 'Visible: Yes | No price extracted; comparison skipped.';
//       }
//       expect(actualPrice, `Expected price (Excel PD_DETAILS): "${expectedPrice}" | Actual price (TUPLE[1]): "${actualPrice}"`).toBe(expectedPrice);
//       return `Visible: Yes | Expected: "${expectedPrice}" | Actual: "${actualPrice}" | Match: Yes`;
//     });
// 
//     await step('Visibility & Data: TUPLE[2] - Price increase', async () => {
//       const visible = await this.isElementVisibleOnScreen(this.pdComponentsPage.priceTuple2);
//       if (!visible) return 'Visible on screen: No.';
//       return 'Visible on screen: Yes | Data: Property Prices increased by 44.4%';
//     });
// 
//     await step('Visibility: Price trend graph (highcharts)', async () => {
//       const visible = await this.isElementVisibleOnScreen(this.pdComponentsPage.priceTrendGraph);
//       if (visible && testInfo && typeof testInfo.attach === 'function') {
//         await testInfo.attach('Price trend graph', {
//           body: 'Graphic for price trend is visible',
//           contentType: 'text/plain'
//         });
//       }
//       return visible ? 'Visible on screen: Yes | Graphic for price trend is visible' : 'Visible on screen: No';
//     });
// 
//     await step('Visibility & Click: Price trends toggle (active tab)', async () => {
//       const loc = this.pdComponentsPage.priceTrendsToggleActive;
//       const visible = await this.isElementVisibleOnScreen(loc);
//       if (!visible) return 'Visible on screen: No | Click skipped.';
//       await loc.click();
//       await this.page.waitForTimeout(500);
//       return 'Visible on screen: Yes | Clicked: Yes';
//     });
// 
//     await step('Visibility & Click: Price trends toggle (inactive tab)', async () => {
//       const loc = this.pdComponentsPage.priceTrendsToggleInactive;
//       const visible = await this.isElementVisibleOnScreen(loc);
//       if (!visible) return 'Visible on screen: No | Click skipped.';
//       await loc.click();
//       await this.page.waitForTimeout(500);
//       return 'Visible on screen: Yes | Clicked: Yes';
//     });
// 
//     attach('Price Trends section', 'PASS', 'All steps completed.');
//   }

  /**
   * Verify Price Trends data for both tabs:
   * 1) With Locality (default selected)
   * 2) With Societies (after click)
   * @param {import('@playwright/test').TestInfo} [testInfo]
   * @param {string} [localityExpectedColumn='PRICE_TREND_LOCALITY']
   * @param {string} [societiesExpectedColumn='PRICE_TREND_SOCIETY']
   * @returns {Promise<string>}
   */
  async verifyPriceTrendsSection(
    testInfo,
    localityExpectedColumn = 'PRICE_TREND_LOCALITY',
    societiesExpectedColumn = 'PRICE_TREND_SOCIETY'
  ) {
    const step = (name, fn) => runReportedStep(testInfo, this.page, name, fn);

    await step('Price Trends: Verify default "With Locality" section text', async () => {
      await expect(this.pdComponentsPage.priceTrend).toBeVisible();
      const actualLocalityRaw = ((await this.pdComponentsPage.priceTrend.innerText()) || '')
        .replace(/\s+/g, ' ')
        .trim();
      const expectedLocalityRaw = this.getTestDataValue(localityExpectedColumn).replace(/\s+/g, ' ').trim();

      // "increased/decreased by X%" is live data that shifts constantly — mask it on both sides
      const actualLocality = this.maskDynamicPropertyCounts(actualLocalityRaw);
      const expectedLocality = this.maskDynamicPropertyCounts(expectedLocalityRaw);

      await expectTextEqualsAndLog(
        actualLocality,
        expectedLocality,
        testInfo,
        `Price Trends (With Locality) text verification (${localityExpectedColumn})`,
        true,
        this.pdComponentsPage.priceTrend
      );
      return `Verified default tab "With Locality" | Column: ${localityExpectedColumn}`;
    });

    await step('Price Trends: Click "With Societies" and verify section text', async () => {
      const expectedSocietiesRaw = this.getTestDataValue(societiesExpectedColumn).replace(/\s+/g, ' ').trim();
      if (!expectedSocietiesRaw) {
        return `Skipped — column "${societiesExpectedColumn}" is empty in test data`;
      }

      await expect(this.pdComponentsPage.priceTrendWithSocietiesTab).toBeVisible();
      await this.pdComponentsPage.priceTrendWithSocietiesTab.click();
      await this.page.waitForTimeout(1000);

      const actualSocietiesRaw = ((await this.pdComponentsPage.priceTrend.innerText()) || '')
        .replace(/\s+/g, ' ')
        .trim();

      // "increased/decreased by X%" is live data that shifts constantly — mask it on both sides
      const actualSocieties = this.maskDynamicPropertyCounts(actualSocietiesRaw);
      const expectedSocieties = this.maskDynamicPropertyCounts(expectedSocietiesRaw);

      await expectTextEqualsAndLog(
        actualSocieties,
        expectedSocieties,
        testInfo,
        `Price Trends (With Societies) text verification (${societiesExpectedColumn})`,
        true,
        this.pdComponentsPage.priceTrend
      );
      return `Verified tab "With Societies" | Column: ${societiesExpectedColumn}`;
    });

    return `Price Trends text checked for both tabs | Columns: ${localityExpectedColumn}, ${societiesExpectedColumn}`;
  }

  // Unused (2026-07-15): defined but never referenced (or only from other dead code) anywhere in PD scope.
//   /**
//    * Verify Compare localities elements: visibility and clickability for span.fcbtn__compareText and button[data-label='COMPARE_LOCALITIES'].
//    * @param {import('@playwright/test').TestInfo} [testInfo]
//    */
//   async verifyCompareLocalityElements(testInfo) {
//     const page = this.page;
//     const step = (name, fn) => runReportedStep(testInfo, page, name, fn);
// 
//     await step('Visibility & Click: Compare text (span.fcbtn__compareText)', async () => {
//       const loc = this.pdComponentsPage.compareTextSpan;
//       const visible = await this.isElementVisibleOnScreen(loc);
//       if (!visible) return 'Visible on screen: No | Click skipped.';
//       const enabled = await loc.isEnabled().catch(() => false);
//       if (!enabled) return 'Visible: Yes | Enabled: No | Click skipped.';
//       await loc.click();
//       await this.page.waitForTimeout(500);
//       return 'Visible on screen: Yes | Clickable: Yes | Clicked: Yes';
//     });
// 
//     await step('Visibility & Click: Compare localities button', async () => {
//       const loc = this.pdComponentsPage.compareLocalitiesButton;
//       const visible = await this.isElementVisibleOnScreen(loc);
//       if (!visible) return 'Visible on screen: No | Click skipped.';
//       const enabled = await loc.isEnabled().catch(() => false);
//       if (!enabled) return 'Visible: Yes | Enabled: No | Click skipped.';
//       await loc.click();
//       await this.page.waitForTimeout(500);
//       return 'Visible on screen: Yes | Clickable: Yes | Clicked: Yes';
//     });
//   }

  /**
   * Navigate to URL from test data row (column URL) if present
   */
  async navigateToTestUrl() {
    const url = this.getTestDataValue('URL');
    if (url) {
      await this.page.goto(url, { timeout: 60000, waitUntil: 'domcontentloaded' });

      const hostname = new URL(url).hostname;
      const domainParts = hostname.split('.');
      const cookieDomain = '.' + domainParts.slice(-2).join('.');

      const xABValue = process.env.xAB || configLoader.getConfig('xABCookieValue');
      await this.page.context().addCookies([{
        name: 'xAB',
        value: xABValue,
        domain: cookieDomain,
        path: '/',
      }]);

      await this.page.reload({ timeout: 60000, waitUntil: 'domcontentloaded' });
    }
  }

  /**
   * Verify Society Ratings & Review sub-components text against Excel columns.
   * Each sub-component runs in its own Playwright test.step() so the report shows which block is verified.
   * Expected columns (PDRegression.xlsx): REVIEW_HEADING, SOCIETY_REVIEW_TOP_WRAPPER_TXT,
   * SOCIETY_REVIEW_PAGE_HEADING_TXT, SOCIETY_REVIEW_FEEDBACK_BAR_TXT, SOCIETY_REVIEW_CTA_FEEDBACK_WRAP_TXT.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async VerifyingSocietyReviewComponents(testInfo) {
    const page = this.pdComponentsPage;
    const actions = page.actions;

    await test.step('Society Review — Verifying Heading of Component', async () => {
      console.log('Society Review: verifying review__headingWrap');
      await actions.waitForVisibility(page.societyReviewHeadingWrap);
      const headingWrapText = ((await page.societyReviewHeadingWrap.innerText()) || '').replace(/\s+/g, ' ').trim();
      await expectTextEqualsAndLog(
        headingWrapText,
        this.getTestDataValue('REVIEW_HEADING'),
        testInfo,
        'Society Review Heading',
        true,
        page.societyReviewHeadingWrap
      );
    });

    await test.step('Society Review — Verifying Rating Section', async () => {
      console.log('Society Review: verifying review__topWrapper');
      await actions.waitForVisibility(page.societyReviewTopWrapper);
      const topWrapperText = ((await page.societyReviewTopWrapper.innerText()) || '').replace(/\s+/g, ' ').trim();
      await expectTextEqualsAndLog(
        topWrapperText,
        this.getTestDataValue('REVIEW_COMPONENT'),
        testInfo,
        'Society Review: COMPONENT VERIFICATION',
        true,
        page.societyReviewTopWrapper
      );
    });

    await test.step('Society Review — Verifying Chips Heading', async () => {
      await actions.waitForVisibility(page.societyReviewPageHeadingWrap);
      const pageHeadingText = ((await page.societyReviewPageHeadingWrap.innerText()) || '').replace(/\s+/g, ' ').trim();
      await expectTextEqualsAndLog(
        pageHeadingText,
        "Reviews by residents View All",
        testInfo,
        'REVIEW BY RESIDENT SECTION',
        true,
        page.societyReviewPageHeadingWrap
      );
    });

    await test.step('Society Review — Verifying Feedback Section', async () => {
      const feedbackLoc = page.societyReviewCtaFeedbackWrap;
      await feedbackLoc.waitFor({ state: 'attached' });
      await feedbackLoc.scrollIntoViewIfNeeded({ block: 'center' });
      await actions.waitForVisibility(feedbackLoc);
      const feedbackBarText = ((await feedbackLoc.innerText()) || '').replace(/\s+/g, ' ').trim();
      await expectTextEqualsAndLog(
        feedbackBarText,
        "Is this helpful?YesNo Review your Society / Locality",
        testInfo,
        'Society Review: Feedback Section',
        true,
        feedbackLoc
      );
    });

  }

  // Unused (2026-07-15): defined but never referenced (or only from other dead code) anywhere in PD scope.
//   /**
//    * Verify Recommendations section for Commercial PDPs (Similar Properties + Pre-Leased Properties).
//    * Not currently called from verifyCommercialComponents (that call is commented out) — kept for future use.
//    * @param {import('@playwright/test').TestInfo} [testInfo]
//    */
//   async verifyingCommRecommendations(testInfo) {
//     const step = (name, fn) => runReportedStep(testInfo, this.page, name, fn);
// 
//     await step('Validate Similar Properties Section', async () => {
//       const actualHeading = ((await this.pdComponentsPage.similarPropertiesHeading.textContent()) || '').trim();
//       await expectTextEqualsAndLog(
//         actualHeading,
//         'Similar Properties',
//         testInfo,
//         'Similar Properties heading text verification',
//         true,
//         this.pdComponentsPage.similarPropertiesHeading
//       );
// 
//       const tuplesResult = await this.assertPDDetailsComponentVisibility(
//         'Similar Properties tuples ',
//         this.pdComponentsPage.similarPropertiesTuples,
//         true,
//         testInfo
//       );
//       return `Similar Properties heading text validated | ${tuplesResult}`;
//     });
// 
//     await step('Validate Pre-Leased Properties Section', async () => {
//       const headingResult = await this.assertPDDetailsComponentVisibility(
//         'Pre-Leased Properties heading ',
//         this.pdComponentsPage.preLeasedHeading,
//         true,
//         testInfo
//       );
//       const headingText = ((await this.pdComponentsPage.preLeasedHeading.textContent().catch(() => '')) || '').trim();
// 
//       const tuplesResult = await this.assertPDDetailsComponentVisibility(
//         'Pre-Leased Properties tuples ',
//         this.pdComponentsPage.preLeasedTuples,
//         true,
//         testInfo
//       );
//       return `Pre-Leased heading: "${headingText}" | ${headingResult} | ${tuplesResult}`;
//     });
//   }

  // Unused (2026-07-15): defined but never referenced (or only from other dead code) anywhere in PD scope.
//   /**
//    * Run all component verifications (assertions in each verify* method; failures will throw)
//    * @returns {Promise<Object>} Results object with pass/fail per component when run with continue-on-error
//    */
//   async verifyAllComponents() {
//     const results = {};
//     try {
//       await this.verifyHeader();
//       results.header = true;
//     } catch (e) {
//       results.header = false;
//       console.error('Header verification failed:', e.message);
//     }
//     try {
//       await this.verifyFooter();
//       results.footer = true;
//     } catch (e) {
//       results.footer = false;
//       console.error('Footer verification failed:', e.message);
//     }
//     try {
//       await this.verifyNavigation();
//       results.navigation = true;
//     } catch (e) {
//       results.navigation = false;
//       console.error('Navigation verification failed:', e.message);
//     }
//     try {
//       await this.verifyMainContent();
//       results.mainContent = true;
//     } catch (e) {
//       results.mainContent = false;
//       console.error('Main content verification failed:', e.message);
//     }
//     try {
//       await this.verifySidebar();
//       results.sidebar = true;
//     } catch (e) {
//       results.sidebar = false;
//       console.error('Sidebar verification failed:', e.message);
//     }
//     return results;
//   }

  /**
   * Scrolls to the bottom of the page, then back to the top.
   * Useful for forcing lazy-loaded sections to render before verification.
   * @param {number} [pauseMs=1000] - Wait time (ms) after each scroll for lazy-loaded content to settle
   */
  async scrollToBottomAndBackToTop(pauseMs = 1000) {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await this.page.waitForTimeout(pauseMs);
    await this.page.evaluate(() => window.scrollTo(0, 0));
    await this.page.waitForTimeout(pauseMs);
  }

  // Unused (2026-07-15): defined but never referenced (or only from other dead code) anywhere in PD scope.
//   /**
//    * Basic "page loaded fully" check ONLY — no section-by-section content verification. For
//    * property types with no real DOM inspection yet (their section ids/template are unconfirmed),
//    * this at least catches a blank page, an error page, or a page that never finished loading,
//    * without asserting anything about sections we don't yet know apply to this listing type.
//    * @param {import('@playwright/test').TestInfo} [testInfo]
//    */
//   async verifyPageLoadedOnly(testInfo) {
//     return runReportedStep(testInfo, this.page, 'Verifying page loaded fully — basic load check only, no section verification', async () => {
//       await this.page.waitForLoadState('load').catch(() => {});
// 
//       const title = await this.page.title().catch(() => '');
//       const bodyText = await this.page.locator('body').innerText().catch(() => '');
//       const bodyLength = bodyText.trim().length;
// 
//       expect.soft(title.length, 'Page title should not be empty').toBeGreaterThan(0);
//       expect.soft(bodyLength, 'Page body should have substantial visible content (not blank/error page)').toBeGreaterThan(100);
// 
//       if (testInfo && typeof testInfo.attach === 'function') {
//         await testInfo.attach('Page load verification', {
//           body: `Title: ${title}\nBody text length: ${bodyLength}`,
//           contentType: 'text/plain'
//         });
//       }
// 
//       return (title.length > 0 && bodyLength > 100) ? 'Page loaded fully' : 'FAILED — page did not load fully, see attachment';
//     });
//   }
}

module.exports = { PDComponentsLogic };
