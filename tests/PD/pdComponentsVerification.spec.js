// Test: PD Components Verification
// PD Components Verification Test Suite

// `expect` unused (2026-07-15): destructured but never referenced anywhere in this file.
const { test, getTestData, config } = require('./baseTest');
const configLoader = require('../../utils/configLoader');
const { PDComponentsLogic } = require('../../businessLogic/PD/PDComponentsLogic.js');

// Get sheet name based on environment (same pattern as PPF DEALER)
function getSheetName() {
  const environment = process.env.CONFIG_FILE_NAME || process.env.environment || configLoader.getConfig('environment') || 'live';

  if (environment.includes('live')) {
    return 'pdRegression';
  } else if (environment.includes('stage2')) {
    return 'pdRegressionStageTwo';
  } else if (environment.includes('stage')) {
    return 'pdRegressionStage';
  } else {
    return 'pdRegression';
  }
}

const SHEET_NAME = getSheetName();
const DETAIL_PAGE_DATA_SHEET = 'PDRegression';
const URL = configLoader.getSystemUrl();

test.describe('PD Components Verification', () => {
  test.describe.configure({ mode: 'parallel' });
  let testData = [];

  test.beforeAll(async () => {
    // Load test data (same as PPF DEALER)
    testData = await getTestData(DETAIL_PAGE_DATA_SHEET, SHEET_NAME, '');
    console.log('Sheet Name:', SHEET_NAME);
    console.log('URL:', URL);
    console.log('########### PD Components Verification #############');
  });

  // ==================== BUY (SALE) TEST CASES ====================

  // Residential apartment listed by an Owner: full PDP flow (Society, Owner Details form, Price Trends, Reviews, Recommendations)
  test('ResidentialApartmentOwnerVerification', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);

    // Get ALL matching rows (same pattern as PPF DEALER - filter by TEST_CASE_NAME or TEST_CASE)
    const allDataMaps = testData.filter(
      d => (d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('ResidentialApartmentOwnerVerification'))
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Residential Apartment Owner verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyComponents(testInfo);
        console.log(`✅ ResidentialApartmentOwnerVerification (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/ResidentialApartmentOwnerVerification_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  // Residential apartment listed by a Dealer: same as Owner flow but with Dealer Details text-diff + Registry Record tab
  test('ResidentialApartmentDealerVerification', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);

    const allDataMaps = testData.filter(
      d => (d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('ResidentialApartmentDealerVerification'))
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Residential Apartment Dealer verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyApartmentDealerComponents(testInfo);
        console.log(`✅ ResidentialApartmentDealerVerification (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/ResidentialApartmentDealerVerification_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  // Builder-floor (independent floor) listing: skips Society/Society Reviews tabs, keeps Owner Details/Price Trends/Featured Dealers/Recommendations
  test('BuilderFloorOwnerVerification', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);

    const allDataMaps = testData.filter(
      d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('BuilderFloorOwnerVerification')
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Builder Floor Owner verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyBuilderFloorComponents(testInfo);
        console.log(`✅ BuilderFloorOwnerVerification (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/BuilderFloorOwnerVerification_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  // Residential land/plot listing: short flow, no Society/Reviews/Price Trends tabs (plots don't have them)
  test('LandOwnerVerification', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);

    const allDataMaps = testData.filter(
      d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('LandOwnerVerification')
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Land Owner verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyLandOwnerComponents(testInfo);
        console.log(`✅ LandOwnerVerification (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/LandOwnerVerification_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  // Standalone house/villa listing: Breadcrumbs, Overview Bar, PD Details, Layout, Owner Details, Featured Dealers
  test('IndependentHouseVillaOwner', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);

    const allDataMaps = testData.filter(
      d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('IndependentHouseVillaOwner')
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Independent House / Villa Owner verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyHouseVillaComponents(testInfo);
        console.log(`✅ IndependentHouseVillaOwner (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/IndependentHouseVillaOwner_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  // Serviced apartment listing: Breadcrumbs, Overview Bar, PD Details, Layout, Owner Details (interactive), Featured Dealers
  test('ServicedApartmentOwner', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);

    const allDataMaps = testData.filter(
      d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('ServicedApartmentOwner')
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Serviced Apartment Owner verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyServiceApartmentComponents(testInfo);
        console.log(`✅ ServicedApartmentOwner (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/ServicedApartmentOwner_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  // Farm house listing: same simplified House/Villa flow (Breadcrumbs, Overview Bar, PD Details, Layout, Owner Details, Featured Dealers)
  test('FarmHouseOwner', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);

    const allDataMaps = testData.filter(
      d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('FarmHouseOwner')
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Farm House Owner verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyHouseVillaComponents(testInfo);
        console.log(`✅ FarmHouseOwner (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/FarmHouseOwner_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  // Studio apartment listing: same simplified House/Villa flow (Breadcrumbs, Overview Bar, PD Details, Layout, Owner Details, Featured Dealers)
  test('StudioApartmentOwner', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);

    const allDataMaps = testData.filter(
      d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('StudioApartmentOwner')
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Studio Apartment Owner verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyHouseVillaComponents(testInfo);
        console.log(`✅ StudioApartmentOwner (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/StudioApartmentOwner_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  // ==================== COMMERCIAL TEST CASES ====================

  // Commercial: Bare-shell unit. Uses shared verifyCommercialComponents (RERA, PD Nudge/Society/Pre-Leased steps are conditional on Excel columns)
  test('SellBareshellVerification', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);

    const allDataMaps = testData.filter(
      d => (d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellBareshellVerification'))
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Sell Bareshell verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyCommercialComponents(testInfo);
        console.log(`✅ SellBareshellVerification (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/SellBareshellVerification_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  // Commercial: Land. Uses shared verifyCommercialComponents
  test('SellCommLandVerification', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);

    const allDataMaps = testData.filter(
      d => (d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellCommLandVerification'))
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Sell Comm Land verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyCommercialComponents(testInfo);
        console.log(`✅ SellCommLandVerification (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/SellCommLandVerification_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  // Commercial: Shops & Retail space. Uses shared verifyCommercialComponents
  test('SellShopsRetailVerification', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellShopsRetailVerification'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting Shops & Retail verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyCommercialComponents(testInfo);
        console.log(`✅ SellShopsRetailVerification (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/SellShopsRetailVerification_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  // Commercial: Agricultural/Farm Land. Uses shared verifyCommercialComponents
  test('SellAgriFarmLandVerification', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellAgriFarmLandVerification'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting Agricultural/Farm Land verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyCommercialComponents(testInfo);
        console.log(`✅ SellAgriFarmLandVerification (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/SellAgriFarmLandVerification_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  // Commercial: Industrial Land/Plots. Uses shared verifyCommercialComponents
  test('SellIndustrialLandVerification', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellIndustrialLandVerification'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting Industrial Land/Plots verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyCommercialComponents(testInfo);
        console.log(`✅ SellIndustrialLandVerification (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/SellIndustrialLandVerification_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  // Commercial: Warehouse. Uses shared verifyCommercialComponents
  test('SellWareHouseVerification', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellWareHouseVerification'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting Ware House verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyCommercialComponents(testInfo);
        console.log(`✅ SellWareHouseVerification (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/SellWareHouseVerification_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  // Commercial: Cold Storage facility. Uses shared verifyCommercialComponents
  test('SellColdStorageVerification', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellColdStorageVerification'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting Cold Storage verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyCommercialComponents(testInfo);
        console.log(`✅ SellColdStorageVerification (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/SellColdStorageVerification_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  // Commercial: Factory. Uses shared verifyCommercialComponents
  test('SellFactoryVerification', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellFactoryVerification'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting Factory verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyCommercialComponents(testInfo);
        console.log(`✅ SellFactoryVerification (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/SellFactoryVerification_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  // Commercial: Manufacturing unit. Uses shared verifyCommercialComponents
  test('SellManufacturingVerification', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellManufacturingVerification'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting Manufacturing verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyCommercialComponents(testInfo);
        console.log(`✅ SellManufacturingVerification (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/SellManufacturingVerification_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  // Commercial: Hotel/Resorts property. Uses shared verifyCommercialComponents
  test('SellHotelResortsVerification', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellHotelResortsVerification'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting Hotel/Resorts verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyCommercialComponents(testInfo);
        console.log(`✅ SellHotelResortsVerification (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/SellHotelResortsVerification_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  // Commercial: Guest House / Banquet Hall. Uses shared verifyCommercialComponents
  test('SellGuestHouseBanquetHallVerification', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('SellGuestHouseBanquetHallVerification'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting Guest-House/Banquet-Halls verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyCommercialComponents(testInfo);
        console.log(`✅ SellGuestHouseBanquetHallVerification (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/SellGuestHouseBanquetHallVerification_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  // Commercial: Ready-To-Move (RTM) property. Uses shared verifyCommercialComponents
  test('CommercialRTMOwnerVerifcation', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);

    const allDataMaps = testData.filter(
      d => (d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('CommercialRTMOwnerVerifcation'))
    );

    if (!allDataMaps || allDataMaps.length === 0) {
      test.skip();
      return;
    }

    for (let i = 0; i < allDataMaps.length; i++) {
      const dataMap = allDataMaps[i];
      const componentsLogic = new PDComponentsLogic(page, dataMap);

      try {
        console.log(`🚀 Starting Commercial RTM Owner verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyCommercialComponents(testInfo);
        console.log(`✅ CommercialRTMDealerVerifcation (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({
          path: `errors/CommercialRTMDealerVerifcation_${Date.now()}_${i + 1}.png`,
          fullPage: true
        });
        throw error;
      }
    }
  });

  // // ==================== RENT TEST CASES ====================

  // // Residential apartment listed for Rent by a Dealer: same flow/tabs as verifyComponents (sale), driven by a rent-specific Excel row (URL/PD_DETAILS reflect rent, not sale)
  // test.skip('ResidentialApartmentRentDealerVerification', async ({ page }, testInfo) => {
  //   testInfo.setTimeout(config.testTimeout);

  //   const allDataMaps = testData.filter(
  //     d => (d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('ResidentialApartmentRentDealerVerification'))
  //   );

  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }

  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     const componentsLogic = new PDComponentsLogic(page, dataMap);

  //     try {
  //       console.log(`🚀 Starting Residential Apartment Rent Dealer verification (${i + 1}/${allDataMaps.length})...`);
  //       await componentsLogic.navigateToTestUrl();
  //       await componentsLogic.verifyComponentsRent(testInfo);
  //       console.log(`✅ ResidentialApartmentRentDealerVerification (${i + 1}/${allDataMaps.length}) completed.`);
  //     } catch (error) {
  //       console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
  //       await page.screenshot({
  //         path: `errors/ResidentialApartmentRentDealerVerification_${Date.now()}_${i + 1}.png`,
  //         fullPage: true
  //       });
  //       throw error;
  //     }
  //   }
  // });

  // // Builder-floor listing for Rent by a Dealer: same flow as BuilderFloorOwnerVerification, driven by a rent-specific Excel row
  // test.skip('BuilderFloorRentDealerVerification', async ({ page }, testInfo) => {
  //   testInfo.setTimeout(config.testTimeout);

  //   const allDataMaps = testData.filter(
  //     d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('BuilderFloorRentDealerVerification')
  //   );

  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }

  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     const componentsLogic = new PDComponentsLogic(page, dataMap);

  //     try {
  //       console.log(`🚀 Starting Builder Floor Rent Dealer verification (${i + 1}/${allDataMaps.length})...`);
  //       await componentsLogic.navigateToTestUrl();
  //       await componentsLogic.verifyBuilderFloorComponentsRent(testInfo);
  //       console.log(`✅ BuilderFloorRentDealerVerification (${i + 1}/${allDataMaps.length}) completed.`);
  //     } catch (error) {
  //       console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
  //       await page.screenshot({
  //         path: `errors/BuilderFloorRentDealerVerification_${Date.now()}_${i + 1}.png`,
  //         fullPage: true
  //       });
  //       throw error;
  //     }
  //   }
  // });

  // // Standalone house/villa listing for Rent by a Dealer: same flow as IndependentHouseVillaOwner, driven by a rent-specific Excel row
  // test.skip('IndependentHouseVillaRentDealer', async ({ page }, testInfo) => {
  //   testInfo.setTimeout(config.testTimeout);

  //   const allDataMaps = testData.filter(
  //     d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('IndependentHouseVillaRentDealer')
  //   );

  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }

  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     const componentsLogic = new PDComponentsLogic(page, dataMap);

  //     try {
  //       console.log(`🚀 Starting Independent House / Villa Rent Dealer verification (${i + 1}/${allDataMaps.length})...`);
  //       await componentsLogic.navigateToTestUrl();
  //       await componentsLogic.verifyHouseVillaComponentsRent(testInfo);
  //       console.log(`✅ IndependentHouseVillaRentDealer (${i + 1}/${allDataMaps.length}) completed.`);
  //     } catch (error) {
  //       console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
  //       await page.screenshot({
  //         path: `errors/IndependentHouseVillaRentDealer_${Date.now()}_${i + 1}.png`,
  //         fullPage: true
  //       });
  //       throw error;
  //     }
  //   }
  // });

  // // Serviced apartment listing for Rent by a Dealer: same flow as ServicedApartmentOwner, driven by a rent-specific Excel row
  // test.skip('ServicedApartmentRentDealer', async ({ page }, testInfo) => {
  //   testInfo.setTimeout(config.testTimeout);

  //   const allDataMaps = testData.filter(
  //     d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('ServicedApartmentRentDealer')
  //   );

  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }

  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     const componentsLogic = new PDComponentsLogic(page, dataMap);

  //     try {
  //       console.log(`🚀 Starting Serviced Apartment Rent Dealer verification (${i + 1}/${allDataMaps.length})...`);
  //       await componentsLogic.navigateToTestUrl();
  //       await componentsLogic.verifyServiceApartmentComponentsRent(testInfo);
  //       console.log(`✅ ServicedApartmentRentDealer (${i + 1}/${allDataMaps.length}) completed.`);
  //     } catch (error) {
  //       console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
  //       await page.screenshot({
  //         path: `errors/ServicedApartmentRentDealer_${Date.now()}_${i + 1}.png`,
  //         fullPage: true
  //       });
  //       throw error;
  //     }
  //   }
  // });

  // // Farm house listing for Rent by a Dealer: same flow as FarmHouseOwner, driven by a rent-specific Excel row
  // test.skip('FarmHouseRentDealer', async ({ page }, testInfo) => {
  //   testInfo.setTimeout(config.testTimeout);

  //   const allDataMaps = testData.filter(
  //     d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('FarmHouseRentDealer')
  //   );

  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }

  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     const componentsLogic = new PDComponentsLogic(page, dataMap);

  //     try {
  //       console.log(`🚀 Starting Farm House Rent Dealer verification (${i + 1}/${allDataMaps.length})...`);
  //       await componentsLogic.navigateToTestUrl();
  //       await componentsLogic.verifyHouseVillaComponentsRent(testInfo);
  //       console.log(`✅ FarmHouseRentDealer (${i + 1}/${allDataMaps.length}) completed.`);
  //     } catch (error) {
  //       console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
  //       await page.screenshot({
  //         path: `errors/FarmHouseRentDealer_${Date.now()}_${i + 1}.png`,
  //         fullPage: true
  //       });
  //       throw error;
  //     }
  //   }
  // });

  // // 1 RK/Studio apartment listing for Rent by a Dealer: same flow as StudioApartmentOwner, driven by a rent-specific Excel row
  // test.skip('StudioApartmentRentDealer', async ({ page }, testInfo) => {
  //   testInfo.setTimeout(config.testTimeout);

  //   const allDataMaps = testData.filter(
  //     d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('StudioApartmentRentDealer')
  //   );

  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }

  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     const componentsLogic = new PDComponentsLogic(page, dataMap);

  //     try {
  //       console.log(`🚀 Starting Studio Apartment Rent Dealer verification (${i + 1}/${allDataMaps.length})...`);
  //       await componentsLogic.navigateToTestUrl();
  //       await componentsLogic.verifyHouseVillaComponentsRent(testInfo);
  //       console.log(`✅ StudioApartmentRentDealer (${i + 1}/${allDataMaps.length}) completed.`);
  //     } catch (error) {
  //       console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
  //       await page.screenshot({
  //         path: `errors/StudioApartmentRentDealer_${Date.now()}_${i + 1}.png`,
  //         fullPage: true
  //       });
  //       throw error;
  //     }
  //   }
  // });

  // // "Other" residential type for Rent by a Dealer (catch-all category on 99acres): reuses House/Villa Rent flow as a reasonable default — confirm against a live "Other" rent PDP
  // test.skip('OtherRentDealerVerification', async ({ page }, testInfo) => {
  //   testInfo.setTimeout(config.testTimeout);

  //   const allDataMaps = testData.filter(
  //     d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('OtherRentDealerVerification')
  //   );

  //   if (!allDataMaps || allDataMaps.length === 0) {
  //     test.skip();
  //     return;
  //   }

  //   for (let i = 0; i < allDataMaps.length; i++) {
  //     const dataMap = allDataMaps[i];
  //     const componentsLogic = new PDComponentsLogic(page, dataMap);

  //     try {
  //       console.log(`🚀 Starting Other Rent Dealer verification (${i + 1}/${allDataMaps.length})...`);
  //       await componentsLogic.navigateToTestUrl();
  //       await componentsLogic.verifyHouseVillaComponentsRent(testInfo);
  //       console.log(`✅ OtherRentDealerVerification (${i + 1}/${allDataMaps.length}) completed.`);
  //     } catch (error) {
  //       console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
  //       await page.screenshot({
  //         path: `errors/OtherRentDealerVerification_${Date.now()}_${i + 1}.png`,
  //         fullPage: true
  //       });
  //       throw error;
  //     }
  //   }
  // });

  // ==================== PG (PAYING GUEST) TEST CASES ====================
  // No real DOM inspection has been done yet for any PG sub-type on desktop — no tab structure or
  // section locators are confirmed for PG listings, so each temporarily reuses verifyComponents
  // (the Residential Apartment Owner flow: Breadcrumbs, Overview Bar, Layout, then the Society/
  // Owner Details/Price Trends/Society Reviews/Featured Dealers/Recommendations tabs) per request
  // (2026-07-14) until PG gets its own real DOM inspection and dedicated flow. Expect failures here
  // until then — same bootstrap-then-fix pattern used throughout this file: run, read Allure,
  // backfill Excel, and fork off a dedicated verifyPG*Components method once the real page structure
  // is known.

  test('PGFlatApartmentVerification', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('PGFlatApartmentVerification'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting PG Flat/Apartment verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyPGComponents(testInfo);
        console.log(`✅ PGFlatApartmentVerification (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/PGFlatApartmentVerification_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  test('PGBuilderFloorVerification', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('PGBuilderFloorVerification'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting PG Builder Floor verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyPGComponents(testInfo);
        console.log(`✅ PGBuilderFloorVerification (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/PGBuilderFloorVerification_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  test('PGIndependentHouseVillaVerification', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('PGIndependentHouseVillaVerification'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting PG Independent House/Villa verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyPGComponents(testInfo);
        console.log(`✅ PGIndependentHouseVillaVerification (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/PGIndependentHouseVillaVerification_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  test('PGStudioApartmentVerification', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('PGStudioApartmentVerification'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting PG 1 RK/Studio Apartment verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyPGComponents(testInfo);
        console.log(`✅ PGStudioApartmentVerification (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/PGStudioApartmentVerification_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

  test('PGServicedApartmentVerification', async ({ page }, testInfo) => {
    testInfo.setTimeout(config.testTimeout);
    const allDataMaps = testData.filter(d => d.TEST_CASE_NAME && d.TEST_CASE_NAME.includes('PGServicedApartmentVerification'));
    if (!allDataMaps || allDataMaps.length === 0) { test.skip(); return; }
    for (let i = 0; i < allDataMaps.length; i++) {
      const componentsLogic = new PDComponentsLogic(page, allDataMaps[i]);
      try {
        console.log(`🚀 Starting PG Serviced Apartment verification (${i + 1}/${allDataMaps.length})...`);
        await componentsLogic.navigateToTestUrl();
        await componentsLogic.verifyPGComponents(testInfo);
        console.log(`✅ PGServicedApartmentVerification (${i + 1}/${allDataMaps.length}) completed.`);
      } catch (error) {
        console.error(`❌ Test failed (${i + 1}/${allDataMaps.length}):`, error.message);
        await page.screenshot({ path: `errors/PGServicedApartmentVerification_${Date.now()}_${i + 1}.png`, fullPage: true });
        throw error;
      }
    }
  });

});
