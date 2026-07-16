const { CommonActions } = require('../../utils/CommonActions.js');

class PDComponentsPage {
  constructor(page) {
    this.page = page;
    this.actions = new CommonActions(page);

    // PD component locators - update with actual selectors
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.header = page.locator('header').first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.footer = page.locator('footer').first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.navigation = page.locator('nav').first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.mainContent = page.locator('main').first();
    this.breadCrumbComponent = page.locator('#FloatingHeaderComponentTop #BreadCrumbComponent').first();
    // Superseded (2026-07-15): div.pd__contentInnerWrap is NOT unique — real DOM inspection showed
    // many sections share this class (KEY_HIGHLIGHTS, PROPERTY_DETAILS, ABOUT_PROPERTY,
    // FOOD_PREFERENCE, HOUSE_RULES, FACILITIES, ...), each distinguished only by its data-label
    // attribute. .first() here was silently grabbing whichever one happened to be first in the DOM
    // (KEY_HIGHLIGHTS), not a real "Landmark" section. Use pdSectionBySelector(selector) instead.
    // this.pdLandmarkSection = page.locator('div.pd__contentInnerWrap').first();
    this.featureDealer = page.locator('#FeatureDealer').first();
    this.featureDealerCarouselWrap = page.locator('.DealerCaraousel__dealerwrap').first();
    this.moreDealersOuterWrap = page.locator('.MoreDealers__outerwrap.MoreDealers__moreDealersWidth').first();

    // Overview bar (PD tabs) - ul#pd_tab_list with li items
    this.overviewBarTabsList = page.locator('#pd_tab_list').first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.overviewBarTabItems = page.locator('#pd_tab_list li');
    this.overviewBarTabLinks = page.locator('#pd_tab_list li a');

    // PG Overview Bar tabs — real DOM inspection (2026-07-14): li items carry a data-label attribute
    // and have NO <a> child (unlike residential's `#pd_tab_list li a` tabs), and there is no
    // "Society"/"Price Trends"/"Society Reviews"/"Owner Details" tab at all — only these 5.
    this.pgOverviewBarTabItems = page.locator('#pd_tab_list li[data-label]');
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.pgOverviewTab = page.locator("li[data-label='OVERVIEW']").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.pgDealerDetailsTab = page.locator("li[data-label='DEALER_DETAILS']").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.pgExploreLocalityTab = page.locator("li[data-label='EXPLORE_LOCALITY']").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.pgRecommendationsTab = page.locator("li[data-label='RECOMMENDATIONS']").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.pgArticlesTab = page.locator("li[data-label='ARTICLES']").first();

    // PD main details block (rent/sale summary: component__pdMainDetail + component__rentMainDetail + pd__rentMainDetail)
    this.pdMainDetailBlock = page.locator('div.component__pdMainDetail.component__rentMainDetail.pd__rentMainDetail').first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.pdPriceValue = this.pdMainDetailBlock.locator('div.component__pdPropVal').first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.pdPricePerUnit = this.pdMainDetailBlock.locator('#pricePerUnitArea, div.component__pdPropArea.pd__pdPropArea').first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.pdEstimatedEmi = this.pdMainDetailBlock.locator('a.component__pdPropEmi.pd__pdPropEmi').first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.pdBhkConfig = this.pdMainDetailBlock.locator('#bedwash, span.component__pdPropDetail2Heading').first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.pdPropertyType = this.pdMainDetailBlock.locator('#headerDescription, div.component__pdPropConfSide').first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.pdSocietyDetail = this.pdMainDetailBlock.locator('div.component__pdPropSocietyDetail.pd__pdPropEmi').first();

    // Overview gallery section (id="OverviewGalleryComponent")
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.overviewGalleryComponent = page.locator('#FactTableComponent tbody').first();
    this.layoutSectionRoot = page.locator('#FactTableComponent').first();
    // Unused (2026-07-15): only referenced by layoutAreaSection/layoutFloorNumberSection, both commented out above/below as dead.
    // const layoutRoot = this.layoutSectionRoot;
    // OR: different prop types use different FactTable area labels — first matching td in DOM order
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.layoutAreaSection = layoutRoot
//       .locator("td:has-text('Area')")
//       .or(layoutRoot.locator("td:has-text('Dimensions')"))
//       .first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.layoutConfigurationSection = this.layoutSectionRoot.locator("td:has-text('Configuration')").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.layoutPriceSection = this.layoutSectionRoot.locator("td:has-text('Price')").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.layoutAddressSection = this.layoutSectionRoot.locator("td:has-text('Address')").first();
    // OR: different prop types use different FactTable labels — matches the first present cell in DOM order
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.layoutFloorNumberSection = layoutRoot
//       .locator("td:has-text('Floor Number')")
//       .or(layoutRoot.locator("td:has-text('Total Floors')"))
//       .or(layoutRoot.locator("td:has-text('Floors Allowed For Construction')"))
//       .first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.layoutOverlookingSection = this.layoutSectionRoot.locator("td:has-text('Overlooking')").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.layoutFacingSection = this.layoutSectionRoot.locator("td:has-text('Facing')").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.layoutPropertyAgeSection = this.layoutSectionRoot.locator("td:has-text('Property Age')").first();
    // FactTable cell often present on independent house / villa PDPs; used only when test title includes HouseVilla
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.layoutGatedSocietySection = this.layoutSectionRoot.locator("td:has-text('Gated Society')").first();

    // Owner Details section
    this.ownerDetailsTab = page.locator("li[data-label='OWNER_DETAILS']").first();
    this.ownerDetailsAfterClick = page.locator("#advertiseTabPD0").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.ownerDetailsRootTab = page.locator("div.component__company").first();
    this.viewPhoneInput = page.locator("input[data-galabel='VIEW_PHONE']").first();
    this.pdHeading = page.locator("div.pd__heading").first();
    this.identityRadioIndividual = page.locator("label[for='identityRadio1I']").first();
    this.identityRadioDealer = page.locator("label[for='identityRadio1D']").first();
    this.investorPreferenceRadio = page.locator("label[for='investorDetailPreferenceINVESTOR:INLINE']").first();
    this.nonInvestorPreferenceRadio = page.locator("label[for='investorDetailPreferenceNON_INVESTOR:INLINE']").first();
    this.phoneNumberInput = page.locator("input[placeholder='Phone Number ']").first();
    this.shareMobileInfoCheckbox = page.locator("label[for='share_mobile_infoY']").first();
    this.messageTextarea = page.locator("textarea[name='msg']").first();
    this.sendEmailSmsButton = page.locator("input[value='Send Email & SMS']").first();

    // Price Trends section
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.priceTrendsTab = page.locator("li[data-label='PRICE_TRENDS']").first();
    this.priceTrend = page.locator('#PriceTrend > div:nth-child(3)').first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.priceTrendWithLocalityTab = page.locator('#PriceTrend').getByText('With Locality', { exact: true }).first();
    this.priceTrendWithSocietiesTab = page.locator('#PriceTrend').getByText('With Societies', { exact: true }).first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.priceTrendComparisonHeader = page.locator("h2").filter({ hasText: 'Price Trend & Comparison' }).first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.priceInsightsHeading = page.getByText('Price Insights', { exact: true }).first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.priceTrendsSubheading = page.getByText('For NDA Century Apartments, Sector 1, Noida', { exact: false }).first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.priceTuple1 = page.locator("li[data-label='TUPLE']").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.priceTuple2 = page.locator("li[data-label='TUPLE']").nth(1);
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.priceTrendGraph = page.locator("div[id='highcharts-mzz4p3q-0']").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.priceTrendsToggleActive = page.locator("span.pageComponent.list_header_semiBold.priceTrendsHeading__toggleTabTuple.priceTrendsHeading__active").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.priceTrendsToggleInactive = page.locator("span.priceTrendsHeading__toggleTabTuple:not(.priceTrendsHeading__active)").first();

    // Compare localities
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.compareTextSpan = page.locator("span.fcbtn__compareText").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.compareLocalitiesButton = page.locator("button[data-label='COMPARE_LOCALITIES']").first();

    // Society Section components
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.societySectionTitle = page.locator("//div[@class='component__socLpane']/h2[text()='Society']").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.societyProjectName = page.locator("//div[@class='component__socLpane']/a[contains(@class,'component__link')]").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.totalOccupiedAreaBlock = page.locator("//li[div[text()='Total occupied area']]").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.projectDetailsBlock = page.locator("//li[div[text()='Project Details']]").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.configurationBlock = page.locator("//li[div[text()='Configuration']]").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.propertyTypesBlock = page.locator("//li[div[text()='Property Types']]").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.additionalDetailText = page.locator("//div[contains(@class,'component__socProjectDescription')]/div[contains(.,'Additional Detail')]").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.resalePropertiesLink = page.locator("//div[contains(@class,'component__socUnit4Sale')]").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.rentPropertiesLink = page.locator("//div[contains(@class,'component__socUnit4Rent')]").first();
    // Prefer visible match — DOM often has duplicate nodes (e.g. desktop/mobile); .first() alone can target a hidden one and click won't open the modal.
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.societyDownloadBrochureLink = page
//       .locator('a.component__socDownloadBrochure[data-galabel="DOWNLOAD_BROCHURE"]')
//       .filter({ visible: true })
//       .first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.localityPhotosSection = page.locator('#LocalityPhotosComponent.component__localityGallery').first();

    // RERA section
    this.reraWrap = page.locator('.component__reraWrap').first();
    this.pdNudge = page.locator('.component__pdNudge').first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.pdNudgeViewContactButton = page.locator('.component__pdNudge .component__button.trackGAClick').first();
    this.preLeasedDetailsSection = page.locator('#PreLeasedDetails').first();

    // Society Ratings & Reviews (inside #societyRatingsandReviews / data-label="RATING_REVIEW")
    const societyRatingReviewRoot = page.locator('#societyRatingsandReviews [data-label="RATING_REVIEW"]');
    this.societyReviewHeadingWrap = societyRatingReviewRoot.locator('.review__headingWrap').first();
    this.societyReviewTopWrapper = societyRatingReviewRoot.locator('[class*="review__topWrapper"]').first();
    this.societyReviewPageHeadingWrap = societyRatingReviewRoot
      .locator('.ComponentHeading__PageHeadingwrap.ComponentHeading__paddingTopBottom')
      .first();
    this.societyReviewCtaFeedbackWrap = societyRatingReviewRoot.locator('.review__ctaFeedBackWrap').first();

    // Recommendations section components
    this.similarPropertiesHeading = page.locator('.pdMainHeading').first();
    this.similarPropertiesTuples = page.locator('#pdReactVsp > div').first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.recommendationsRootDiv = page.locator('div.Recommendations, div#Recommendations').first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.recommendationsPdNewLaunch = page.locator('#PD_NEW_LAUNCH').first();
    this.newLaunchProjectHeading = page.locator("p[qa-id='NLP_HEADING']").first();
    this.newLaunchProjectTuples = page.locator("#PD_NEW_LAUNCH>div[qa-id='NLP_WIDGET']>div:nth-child(2)>div>div>div").first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.preLeasedHeading = page.locator('.recommAppProp__preLeasedHeading').first();
    // Unused (2026-07-15): defined but never referenced by active PD businessLogic code (only in commented-out blocks or zero references).
//     this.preLeasedTuples = page.locator('#preLeased>div>div:nth-child(2)').first();
  }

  /**
   * Returns a locator for a PG content section by arbitrary CSS selector — real DOM inspection
   * (2026-07-15) showed most PG sections are `div.pd__contentInnerWrap[data-label="..."]`, but a
   * few have no data-label at all (identified by id/name instead) or reuse the same class across
   * multiple sibling blocks. Pass whatever selector uniquely (or best-effort) targets the section —
   * see PG_CONTENT_SECTIONS for the confirmed selector per section.
   * @param {string} selector - e.g. "div.pd__contentInnerWrap[data-label='KEY_HIGHLIGHTS']", "#LocalityPhotosComponent"
   * @returns {import('@playwright/test').Locator}
   */
  pdSectionBySelector(selector) {
    return this.page.locator(selector).first();
  }

  /**
   * Returns the text content of the breadcrumb div (BreadCrumbComponent).
   * Uses CommonActions: waitForVisibility, getText.
   * @returns {Promise<string>}
   */
  async getHeader() {
    await this.actions.waitForVisibility(this.breadCrumbComponent);
    const text = await this.actions.getText(this.breadCrumbComponent, 'Breadcrumb');
    return (text || '').trim();
  }

  /**
   * Returns data for the PD main details div (component__pdMainDetail component__rentMainDetail pd__rentMainDetail).
   * Waits for the block to be visible, then returns full text and structured fields from child elements (pdPropDetail1, pdPropDetail2).
   * @returns {Promise<{ fullText: string, propDetail1?: string, propDetail2?: string }>}
   */
  async getPDMainDetails() {
    await this.actions.waitForVisibility(this.pdMainDetailBlock);
    const fullText = (await this.pdMainDetailBlock.textContent()) || '';
    const data = { fullText: fullText.trim() };

    const detail1 = this.pdMainDetailBlock.locator('.component__pdPropDetail1').first();
    if (await detail1.isVisible().catch(() => false)) {
      data.propDetail1 = (await detail1.textContent()) || '';
      data.propDetail1 = data.propDetail1.trim();
    }

    const detail2 = this.pdMainDetailBlock.locator('.component__pdPropDetail2').first();
    if (await detail2.isVisible().catch(() => false)) {
      data.propDetail2 = (await detail2.textContent()) || '';
      data.propDetail2 = data.propDetail2.trim();
    }

    return data;
  }

  // Unused (2026-07-15): zero callers anywhere in PD scope; its locator overviewGalleryComponent is also commented out as dead.
//   /**
//    * Returns the text content of the OverviewGalleryComponent element (id="OverviewGalleryComponent").
//    * Waits for the element to be visible, then returns its text as one string with every newline replaced by a space.
//    * @returns {Promise<string>}
//    */
//   async getOverviewGalleryText() {
//     await this.actions.waitForVisibility(this.overviewGalleryComponent);
//     await this.page.waitForTimeout(5000);
//     const text = await this.overviewGalleryComponent.innerText();
//     return (text || '').replace(/\r?\n|\r/g, '').trim();
//   }

  /**
   * Clicks on a tab/heading in the WIDGET_MENU_TAB (ul#pd_tab_list) by its visible text.
   * Waits for the tab list and the specific tab. (scrollIntoViewIfNeeded removed to avoid "element not stable" / detached DOM errors.)
   * @param {string} headingText - Exact tab label to click, e.g. "Overview", "Society", "Owner Details", "Price Trends", "Society Reviews", "Articles"
   * @returns {Promise<void>}
   */
  async clickOverviewBarTab(headingText) {
    const label = headingText.trim();
    await this.actions.waitForVisibility(this.overviewBarTabsList);
    const tabLink = this.overviewBarTabsList.getByText(label, { exact: true }).first();
    await this.actions.waitForVisibility(tabLink);
    await this.actions.waitAndClick(tabLink);
  }

  /**
   * Returns the text of the section currently in the viewport (elements that intersect the visible area).
   * Newlines are replaced with a space so the result is one string.
   *
   * Why the result can differ between runs:
   * - Dynamic content: "X people viewed/shortlisted", timestamps, ads, recommendations load at different times.
   * - Timing: Content that loads or appears after a delay may or may not be in view when we capture.
   * - Overlays: Banners, tooltips, or modals can be visible in one run and not another.
   * - Scroll/layout: Slight differences in scroll position or layout shift change which elements are "in view".
   * For stable verification, prefer getVisibleViewportTextFromMain() or assert on a specific container.
   *
   * @returns {Promise<string>}
   */
  async getVisibleViewportText() {
    const text = await this.page.evaluate(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const texts = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node;
      const seen = new Set();
      while ((node = walker.nextNode())) {
        const el = node.parentElement;
        if (!el || !el.getBoundingClientRect) continue;
        const rect = el.getBoundingClientRect();
        const inView = rect.top < vh && rect.bottom > 0 && rect.left < vw && rect.right > 0;
        const style = window.getComputedStyle(el);
        const visible = style.visibility !== 'hidden' && style.display !== 'none' && style.opacity !== '0';
        if (inView && visible) {
          const t = node.textContent.trim();
          if (t && !seen.has(node)) {
            seen.add(node);
            texts.push(t);
          }
        }
      }
      return texts.join(' ');
    });
    return (text || '').replace(/\s+/g, ' ').trim();
  }

  /**
   * Returns the text of the visible viewport but only from the main content area (element "main" or fallback to body).
   * More stable than getVisibleViewportText() because it excludes header, nav, footer and many floating widgets.
   * Use this for section verification when you want consistent results.
   * @returns {Promise<string>}
   */
  async getVisibleViewportTextFromMain() {
    const text = await this.page.evaluate(() => {
      const root = document.querySelector('main') || document.body;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const texts = [];
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      const seen = new Set();
      while ((node = walker.nextNode())) {
        const el = node.parentElement;
        if (!el || !el.getBoundingClientRect) continue;
        const rect = el.getBoundingClientRect();
        const inView = rect.top < vh && rect.bottom > 0 && rect.left < vw && rect.right > 0;
        const style = window.getComputedStyle(el);
        const visible = style.visibility !== 'hidden' && style.display !== 'none' && style.opacity !== '0';
        if (inView && visible) {
          const t = node.textContent.trim();
          if (t && !seen.has(node)) {
            seen.add(node);
            texts.push(t);
          }
        }
      }
      return texts.join(' ');
    });
    return (text || '').replace(/\s+/g, ' ').trim();
  }

  /**
   * Returns the text of a section container identified by id or CSS selector.
   * Waits for the element to be visible. For <select> dropdowns, only the selected option text is included
   * (e.g. "IND (+91)"), not all options, so you don't get "+91, +44, +1..." from every country code.
   * - If sectionIdOrSelector contains '.' or a space, it is used as a full CSS selector (e.g. 'div.pd__dealerInfo').
   * - Otherwise it is treated as an id and used as '#sectionId' (e.g. 'FeatureDealer' -> '#FeatureDealer').
   * @param {string} sectionIdOrSelector - Id (e.g. 'FeatureDealer') or full selector (e.g. 'div.pd__contentInnerWrap.pd__dealerInfo').
   * @returns {Promise<string>}
   */
  async getSectionTextById(sectionIdOrSelector) {
    const selector = (sectionIdOrSelector && (sectionIdOrSelector.includes('.') || sectionIdOrSelector.includes(' ')))
      ? sectionIdOrSelector.trim()
      : `#${sectionIdOrSelector}`;
    const locator = this.page.locator(selector).first();
    await this.actions.waitForVisibility(locator);

    const text = await this.page.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (!el) return '';

      function getText(node) {
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim();
        if (node.tagName === 'SELECT') {
          const opt = node.options[node.selectedIndex];
          return opt ? opt.textContent.trim() : '';
        }
        const parts = [];
        for (let i = 0; i < node.childNodes.length; i++) parts.push(getText(node.childNodes[i]));
        return parts.filter(Boolean).join(' ');
      }
      return getText(el);
    }, selector);

    return (text || '').replace(/\r?\n|\r/g, ' ').replace(/\s+/g, ' ').trim();
  }
}

module.exports = { PDComponentsPage };
