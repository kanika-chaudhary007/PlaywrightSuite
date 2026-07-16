const { CommonActions } = require('../../utils/CommonActions.js');

/**
 * Mobile-site (Msite) counterpart of PDComponentsPage.js.
 * Kept as a fully separate class so desktop PD locators/behavior are never touched by mobile work.
 *
 * IMPORTANT: the locators below are seeded from the desktop selectors as a starting scaffold —
 * they have NOT been verified against the real mobile DOM (m-site markup commonly differs from
 * desktop: different tab structure, hamburger/accordion menus, different container ids/classes).
 * Treat every locator here as a TODO until confirmed against a live mobile PD page.
 */
class PDComponentsMsitePage {
  constructor(page) {
    this.page = page;
    this.actions = new CommonActions(page);

    // "Open 99acres in App" bottom sheet — confirmed via real mobile DOM inspection. Appears on
    // page load (mobile only, no desktop equivalent). Structure: #BOTTOMSHEET wraps a pageComponent
    // with data-label="APP_OPEN_CONTINUE_POPUP", whose header contains the close (X) icon at
    // [data-label="CLOSE"].
    this.appOpenBottomSheet = page.locator('#BOTTOMSHEET').first();
    this.appOpenBottomSheetCloseButton = this.appOpenBottomSheet.locator('[data-label="CLOSE"]').first();

    // TODO: verify against real mobile DOM — scaffolded from desktop PDComponentsPage.js
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.header = page.locator('header').first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.footer = page.locator('footer').first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.navigation = page.locator('nav').first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.mainContent = page.locator('main').first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.breadCrumbComponent = page.locator('#FloatingHeaderComponentTop #BreadCrumbComponent').first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.featureDealer = page.locator('#FeatureDealer').first();

    // TODO: mobile PD tabs are commonly a horizontal-scroll strip or accordion, not the desktop ul#pd_tab_list
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.overviewBarTabsList = page.locator('#pd_tab_list').first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.overviewBarTabItems = page.locator('#pd_tab_list li');
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.overviewBarTabLinks = page.locator('#pd_tab_list li a');

    // TODO: verify mobile PD main detail block selector
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.pdMainDetailBlock = page.locator('div.component__pdMainDetail.component__rentMainDetail.pd__rentMainDetail').first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.pdPriceValue = this.pdMainDetailBlock.locator('div.component__pdPropVal').first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.pdPricePerUnit = this.pdMainDetailBlock.locator('#pricePerUnitArea, div.component__pdPropArea.pd__pdPropArea').first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.pdEstimatedEmi = this.pdMainDetailBlock.locator('a.component__pdPropEmi.pd__pdPropEmi').first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.pdBhkConfig = this.pdMainDetailBlock.locator('#bedwash, span.component__pdPropDetail2Heading').first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.pdPropertyType = this.pdMainDetailBlock.locator('#headerDescription, div.component__pdPropConfSide').first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.pdSocietyDetail = this.pdMainDetailBlock.locator('div.component__pdPropSocietyDetail.pd__pdPropEmi').first();

    // TODO: verify mobile Layout/FactTable section selector
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.overviewGalleryComponent = page.locator('#FactTableComponent tbody').first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.layoutSectionRoot = page.locator('#FactTableComponent').first();

    // TODO: verify mobile Owner Details form selectors — mobile enquiry forms often differ structurally
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.ownerDetailsTab = page.locator("li[data-label='OWNER_DETAILS']").first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.viewPhoneInput = page.locator("input[data-galabel='VIEW_PHONE']").first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.pdHeading = page.locator('div.pd__heading').first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.identityRadioIndividual = page.locator("label[for='identityRadio1I']").first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.identityRadioDealer = page.locator("label[for='identityRadio1D']").first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.phoneNumberInput = page.locator("input[placeholder='Phone Number ']").first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.shareMobileInfoCheckbox = page.locator("label[for='share_mobile_infoY']").first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.messageTextarea = page.locator("textarea[name='msg']").first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.sendEmailSmsButton = page.locator("input[value='Send Email & SMS']").first();

    // TODO: verify mobile Featured Dealers selectors
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.featureDealerCarouselWrap = page.locator('.DealerCaraousel__dealerwrap').first();
    // Unused (2026-07-15): scaffolded from desktop page object but never referenced by the active msite flow (which uses getSectionTextById()/sectionLocator() instead).
//     this.moreDealersOuterWrap = page.locator('.MoreDealers__outerwrap.MoreDealers__moreDealersWidth').first();
  }

  // Unused (2026-07-15): never called from PDComponentsMsiteLogic.js — the active msite flow uses getSectionTextById()/sectionLocator() instead.
//   /**
//    * Returns the text content of the breadcrumb div. Mirrors PDComponentsPage.getHeader().
//    * @returns {Promise<string>}
//    */
//   async getHeader() {
//     await this.actions.waitForVisibility(this.breadCrumbComponent);
//     const text = await this.actions.getText(this.breadCrumbComponent, 'Breadcrumb (Msite)');
//     return (text || '').trim();
//   }

  // Unused (2026-07-15): never called from PDComponentsMsiteLogic.js — the active msite flow uses getSectionTextById()/sectionLocator() instead.
//   /**
//    * Clicks a tab/heading by its visible text. On mobile this may be behind a horizontal-scroll
//    * strip or an accordion toggle — TODO: confirm real interaction pattern and adjust if a plain
//    * click isn't enough (e.g. may need scrollIntoViewIfNeeded or an accordion-expand click first).
//    * @param {string} headingText
//    * @returns {Promise<void>}
//    */
//   async clickOverviewBarTab(headingText) {
//     const label = headingText.trim();
//     await this.actions.waitForVisibility(this.overviewBarTabsList);
//     const tabLink = this.overviewBarTabsList.getByText(label, { exact: true }).first();
//     await this.actions.waitForVisibility(tabLink);
//     await this.actions.waitAndClick(tabLink);
//   }

  /**
   * Returns a locator for a section container by its element id (e.g. 'RES_SUMMARY_LAYER').
   * @param {string} id
   * @returns {import('@playwright/test').Locator}
   */
  sectionLocator(id) {
    return this.page.locator(`#${id}`).first();
  }

  /**
   * Returns the text of a section container identified by id or CSS selector.
   * Mirrors PDComponentsPage.getSectionTextById().
   * @param {string} sectionIdOrSelector
   * @returns {Promise<string>}
   */
  async getSectionTextById(sectionIdOrSelector) {
    const selector = (sectionIdOrSelector && (sectionIdOrSelector.includes('.') || sectionIdOrSelector.includes(' ')))
      ? sectionIdOrSelector.trim()
      : `#${sectionIdOrSelector}`;
    const locator = this.page.locator(selector).first();
    await this.actions.waitForVisibility(locator);
    const text = await locator.innerText();
    return (text || '').replace(/\r?\n|\r/g, ' ').replace(/\s+/g, ' ').trim();
  }
}

module.exports = { PDComponentsMsitePage };
