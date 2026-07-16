// Test: PD Components Verification (Msite)
// Mobile-site counterpart of pdComponentsVerification.spec.js — kept as a fully separate file so
// desktop PD tests are never affected. Mobile emulation (iPhone 12 Pro viewport/UA) is applied
// automatically by tests/PD/baseTest.js because this filename contains "Msite".
//
// Test names/grouping mirror pdComponentsVerification.spec.js exactly (+ "Msite" suffix), and each
// TEST_CASE_NAME matches a row already present in the pdRegressionMsite Excel tab. Only
// ResidentialApartmentOwnerVerificationMsite calls a verify method backed by real mobile DOM
// inspection (verifyComponentsMsite) — every other test calls a PLACEHOLDER method in
// PDComponentsMsiteLogic.js that currently just delegates to that same method. See the
// "PLACEHOLDER METHODS" section in that file for why, and what needs to happen before trusting them.

// `expect` unused (2026-07-15): destructured but never referenced anywhere in this file.
const { test, getTestData, config } = require('./baseTest');
const configLoader = require('../../utils/configLoader');
const { PDComponentsMsiteLogic } = require('../../businessLogic/PD/PDComponentsMsiteLogic.js');

// Msite has its own dedicated tab in the same PDRegression.xlsx file — 'pdRegressionMsite' —
// kept separate from desktop's pdRegression/pdRegressionStage/pdRegressionStageTwo tabs so
// mobile-specific expected text (breadcrumbs, layout, etc.) doesn't collide with desktop rows.
const SHEET_NAME = 'pdRegressionMsite';
const DETAIL_PAGE_DATA_SHEET = 'PDRegression';
const URL = configLoader.getSystemUrl();

// Msite needs more time than desktop's config.testTimeout (120s default): the bottom-sheet
// dismissal (14s) plus a 7s wait per RES_* section alone can exceed it. Scoped to this file only —
// utils/config.js and desktop PD tests are untouched.
const MSITE_TEST_TIMEOUT = Math.max(config.testTimeout, 400000);

test.describe('PD Components Verification (Msite)', () => {
  test.describe.configure({ mode: 'parallel' });
  let testData = [];

  test.beforeAll(async () => {
    testData = await getTestData(DETAIL_PAGE_DATA_SHEET, SHEET_NAME, '');
    console.log('Sheet Name:', SHEET_NAME);
    console.log('URL:', URL);
    console.log('########### PD Components Verification (Msite) #############');
  });

  // ==================== BUY (SALE) TEST CASES ====================

  // Residential apartment listed by an Owner (Msite): the one flow backed by real mobile DOM inspection
  test('ResidentialApartmentOwnerVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);

    const allDataMaps = testData.filter(
      d => (d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('ResidentialApartmentOwnerVerificationMsite'))
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsMsiteLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Residential Apartment Owner (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyComponentsMsite(testInfo);
        console.log(`✅ ResidentialApartmentOwnerVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/ResidentialApartmentOwnerVerificationMsite_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  // Residential apartment listed by a Dealer (Msite). PLACEHOLDER flow — see file header.
  test('ResidentialApartmentDealerVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);

    const allDataMaps = testData.filter(
      d => (d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('ResidentialApartmentDealerVerificationMsite'))
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsMsiteLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Residential Apartment Dealer (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyApartmentDealerComponentsMsite(testInfo);
        console.log(`✅ ResidentialApartmentDealerVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/ResidentialApartmentDealerVerificationMsite_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  // Builder-floor listing (Msite). PLACEHOLDER flow — see file header.
  test('BuilderFloorOwnerVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);

    const allDataMaps = testData.filter(
      d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('BuilderFloorOwnerVerificationMsite')
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsMsiteLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Builder Floor Owner (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyBuilderFloorComponentsMsite(testInfo);
        console.log(`✅ BuilderFloorOwnerVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/BuilderFloorOwnerVerificationMsite_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  // Residential land/plot listing (Msite). PLACEHOLDER flow — see file header.
  test('LandOwnerVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);

    const allDataMaps = testData.filter(
      d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('LandOwnerVerificationMsite')
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsMsiteLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Land Owner (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyLandOwnerComponentsMsite(testInfo);
        console.log(`✅ LandOwnerVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/LandOwnerVerificationMsite_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  // Standalone house/villa listing (Msite). PLACEHOLDER flow — see file header.
  test('IndependentHouseVillaOwnerMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);

    const allDataMaps = testData.filter(
      d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('IndependentHouseVillaOwnerMsite')
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsMsiteLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Independent House / Villa Owner (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyIndependentHouseVillaOwnerComponentsMsite(testInfo);
        console.log(`✅ IndependentHouseVillaOwnerMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/IndependentHouseVillaOwnerMsite_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  // Serviced apartment listing (Msite). PLACEHOLDER flow — see file header.
  test('ServicedApartmentOwnerMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);

    const allDataMaps = testData.filter(
      d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('ServicedApartmentOwnerMsite')
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsMsiteLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Serviced Apartment Owner (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyServiceApartmentComponentsMsite(testInfo);
        console.log(`✅ ServicedApartmentOwnerMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/ServicedApartmentOwnerMsite_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  // Farm house listing (Msite). PLACEHOLDER flow — see file header.
  test('FarmHouseOwnerMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);

    const allDataMaps = testData.filter(
      d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('FarmHouseOwnerMsite')
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsMsiteLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Farm House Owner (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyFarmHouseOwnerComponentsMsite(testInfo);
        console.log(`✅ FarmHouseOwnerMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/FarmHouseOwnerMsite_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  // Studio apartment listing (Msite). PLACEHOLDER flow — see file header.
  test('StudioApartmentOwnerMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);

    const allDataMaps = testData.filter(
      d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('StudioApartmentOwnerMsite')
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsMsiteLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Studio Apartment Owner (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyStudioApartmentOwnerComponentsMsite(testInfo);
        console.log(`✅ StudioApartmentOwnerMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/StudioApartmentOwnerMsite_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  // ==================== COMMERCIAL TEST CASES ====================
  // 8 still share verifyCommercialComponentsMsite (COMM_SECTION_ORDER, confirmed for
  // SellCommLandVerificationMsite from a commercial-institutional-land-for-sale listing, 2026-07-10)
  // — NOT yet verified for the remaining 8 (Agri/Farm Land, Industrial Land, Warehouse, Cold
  // Storage, Factory, Manufacturing, Hotel/Resorts, Guest House/Banquet Hall).
  // Three have forked into their own confirmed flows:
  //   - SellShopsRetailVerificationMsite -> verifyCommercialShopsRetailComponentsMsite
  //     (COMMERCIAL_SHOPS_RETAIL_SECTION_ORDER, real DOM inspection, 2026-07-10)
  //   - SellBareshellVerificationMsite -> verifyCommercialBareshellComponentsMsite
  //     (COMMERCIAL_BARESHELL_SECTION_ORDER, real DOM inspection of bare-shell-office-space-for-sale)
  //   - CommercialRTMOwnerVerifcationMsite -> verifyCommercialRTMComponentsMsite
  //     (COMMERCIAL_RTM_SECTION_ORDER, real DOM inspection of ready-to-move-office-space-for-sale)

  test('SellBareshellVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellBareshellVerificationMsite'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsMsiteLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting Sell Bareshell (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyCommercialBareshellComponentsMsite(testInfo);
        console.log(`✅ SellBareshellVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/SellBareshellVerificationMsite_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  test('SellCommLandVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellCommLandVerificationMsite'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsMsiteLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting Sell Comm Land (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyCommercialComponentsMsite(testInfo);
        console.log(`✅ SellCommLandVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/SellCommLandVerificationMsite_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  test('SellShopsRetailVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellShopsRetailVerificationMsite'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsMsiteLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting Shops & Retail (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyCommercialShopsRetailComponentsMsite(testInfo);
        console.log(`✅ SellShopsRetailVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/SellShopsRetailVerificationMsite_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  test('SellAgriFarmLandVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellAgriFarmLandVerificationMsite'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsMsiteLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting Agricultural/Farm Land (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyCommercialAgriFarmLandComponentsMsite(testInfo);
        console.log(`✅ SellAgriFarmLandVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/SellAgriFarmLandVerificationMsite_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  // ---- The 7 commercial sub-types below have NOT had their own real mobile DOM inspection yet,
  // so their section ids/template are still unconfirmed (every sub-type inspected so far — Shops/
  // Retail, Bareshell, RTM, Agri/Farm Land, Comm Land — turned out to need its own distinct
  // template). Rather than leave them fully disabled or risk them against a probably-wrong section
  // list, each calls verifyPageLoadedOnlyMsite — a basic "did the page actually load" check with no
  // section-by-section content verification. Upgrade each to its own dedicated section-order
  // array/method once it gets real DOM inspection, same as the other 5 commercial sub-types.
  test('SellIndustrialLandVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellIndustrialLandVerificationMsite'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsMsiteLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting Industrial Land/Plots (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyPageLoadedOnlyMsite(testInfo);
        console.log(`✅ SellIndustrialLandVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/SellIndustrialLandVerificationMsite_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  test('SellWareHouseVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellWareHouseVerificationMsite'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsMsiteLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting Ware House (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyPageLoadedOnlyMsite(testInfo);
        console.log(`✅ SellWareHouseVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/SellWareHouseVerificationMsite_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  test('SellColdStorageVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellColdStorageVerificationMsite'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsMsiteLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting Cold Storage (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyPageLoadedOnlyMsite(testInfo);
        console.log(`✅ SellColdStorageVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/SellColdStorageVerificationMsite_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  test('SellFactoryVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellFactoryVerificationMsite'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsMsiteLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting Factory (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyPageLoadedOnlyMsite(testInfo);
        console.log(`✅ SellFactoryVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/SellFactoryVerificationMsite_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  test('SellManufacturingVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellManufacturingVerificationMsite'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsMsiteLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting Manufacturing (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyPageLoadedOnlyMsite(testInfo);
        console.log(`✅ SellManufacturingVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/SellManufacturingVerificationMsite_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  test('SellHotelResortsVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellHotelResortsVerificationMsite'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsMsiteLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting Hotel/Resorts (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyPageLoadedOnlyMsite(testInfo);
        console.log(`✅ SellHotelResortsVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/SellHotelResortsVerificationMsite_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  test('SellGuestHouseBanquetHallVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellGuestHouseBanquetHallVerificationMsite'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsMsiteLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting Guest-House/Banquet-Halls (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyPageLoadedOnlyMsite(testInfo);
        console.log(`✅ SellGuestHouseBanquetHallVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/SellGuestHouseBanquetHallVerificationMsite_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  test('CommercialRTMOwnerVerifcationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('CommercialRTMOwnerVerifcationMsite'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsMsiteLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting Commercial RTM Owner (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyCommercialRTMComponentsMsite(testInfo);
        console.log(`✅ CommercialRTMOwnerVerifcationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/CommercialRTMOwnerVerifcationMsite_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  // ==================== RENT TEST CASES ====================
  // All PLACEHOLDER flows — see file header.

  test('ResidentialApartmentRentDealerVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);

    const allDataMaps = testData.filter(
      d => (d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('ResidentialApartmentRentDealerVerificationMsite'))
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsMsiteLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Residential Apartment Rent Dealer (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyComponentsRentMsite(testInfo);
        console.log(`✅ ResidentialApartmentRentDealerVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/ResidentialApartmentRentDealerVerificationMsite_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  test('BuilderFloorRentDealerVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);

    const allDataMaps = testData.filter(
      d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('BuilderFloorRentDealerVerificationMsite')
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsMsiteLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Builder Floor Rent Dealer (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyBuilderFloorComponentsRentMsite(testInfo);
        console.log(`✅ BuilderFloorRentDealerVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/BuilderFloorRentDealerVerificationMsite_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  test('IndependentHouseVillaRentDealerMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);

    const allDataMaps = testData.filter(
      d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('IndependentHouseVillaRentDealerMsite')
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsMsiteLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Independent House / Villa Rent Dealer (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyIndependentHouseVillaComponentsRentMsite(testInfo);
        console.log(`✅ IndependentHouseVillaRentDealerMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/IndependentHouseVillaRentDealerMsite_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  test('ServicedApartmentRentDealerMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);

    const allDataMaps = testData.filter(
      d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('ServicedApartmentRentDealerMsite')
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsMsiteLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Serviced Apartment Rent Dealer (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyServiceApartmentComponentsRentMsite(testInfo);
        console.log(`✅ ServicedApartmentRentDealerMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/ServicedApartmentRentDealerMsite_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  test('FarmHouseRentDealerMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);

    const allDataMaps = testData.filter(
      d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('FarmHouseRentDealerMsite')
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsMsiteLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Farm House Rent Dealer (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyFarmHouseComponentsRentMsite(testInfo);
        console.log(`✅ FarmHouseRentDealerMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/FarmHouseRentDealerMsite_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  test('StudioApartmentRentDealerMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);

    const allDataMaps = testData.filter(
      d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('StudioApartmentRentDealerMsite')
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsMsiteLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Studio Apartment Rent Dealer (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyHouseVillaComponentsRentMsite(testInfo);
        console.log(`✅ StudioApartmentRentDealerMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/StudioApartmentRentDealerMsite_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  test('OtherRentDealerVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);

    const allDataMaps = testData.filter(
      d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('OtherRentDealerVerificationMsite')
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsMsiteLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Other Rent Dealer (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyOtherRentComponentsMsite(testInfo);
        console.log(`✅ OtherRentDealerVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/OtherRentDealerVerificationMsite_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  // ==================== PG (PAYING GUEST) TEST CASES ====================
  // No real DOM inspection has been done yet for any PG sub-type — their section ids/template are
  // unconfirmed. Each calls verifyPageLoadedOnlyMsite — a basic "did the page actually load" check
  // with no section-by-section content verification, same pattern used for the unconfirmed
  // Commercial sub-types. Upgrade each to its own dedicated section-order array/method once it gets
  // real DOM inspection. Excel (PDRegression.xlsx, pdRegressionMsite tab) needs a TEST_CASE_NAME
  // row + real URL for each before these will do anything beyond test.skip().

  test('PGFlatApartmentVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('PGFlatApartmentVerificationMsite'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsMsiteLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting PG Flat/Apartment (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyPGFlatApartmentComponentsMsite(testInfo);
        console.log(`✅ PGFlatApartmentVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/PGFlatApartmentVerificationMsite_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  test('PGBuilderFloorVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('PGBuilderFloorVerificationMsite'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsMsiteLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting PG Builder Floor (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyPGComponentsMsite(testInfo);
        console.log(`✅ PGBuilderFloorVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/PGBuilderFloorVerificationMsite_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  test('PGIndependentHouseVillaVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('PGIndependentHouseVillaVerificationMsite'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsMsiteLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting PG Independent House/Villa (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyPGComponentsMsite(testInfo);
        console.log(`✅ PGIndependentHouseVillaVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/PGIndependentHouseVillaVerificationMsite_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  test('PGStudioApartmentVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('PGStudioApartmentVerificationMsite'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsMsiteLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting PG 1 RK/Studio Apartment (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyPGComponentsMsite(testInfo);
        console.log(`✅ PGStudioApartmentVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/PGStudioApartmentVerificationMsite_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  test('PGServicedApartmentVerificationMsite', async ({ page }, testInfo) => {
    testInfo.setTimeout(MSITE_TEST_TIMEOUT);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('PGServicedApartmentVerificationMsite'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsMsiteLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting PG Serviced Apartment (Msite) verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyPGComponentsMsite(testInfo);
        console.log(`✅ PGServicedApartmentVerificationMsite (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/PGServicedApartmentVerificationMsite_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

});
