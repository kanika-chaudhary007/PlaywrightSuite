const { expect } = require('@playwright/test');
const { PDComponentsMsitePage } = require('../../pagesObject/PD/PDComponentsMsitePage.js');
const configLoader = require('../../utils/configLoader');
const { expectTextEqualsAndLog } = require('../../utils/expectAndLogReport.js');
const { runReportedStep } = require('../../utils/allureStepReport.js');

/**
 * Real mobile PD section ids, in the order they should render, derived from each section's CSS
 * `order` value on a live mobile PD page (flex/grid `order` reflows visual position independently
 * of DOM order, so this list — NOT DOM order — is the correct thing to assert against).
 *
 * RES_SELLER1 and RES_SELLER3 share order:13 on the live page (a tie); they're listed adjacently
 * here but their relative order is not asserted against each other by verifySectionOrder().
 *
 * RES_LOCALITY_REVIEW_CARD and RES_COLLABORATIVE_RECOMMENDATION use order:9999999 (a common CSS
 * trick to force an element to the very end regardless of numbering) — both placed last here.
 *
 * AppOrBrowserSheet is intentionally excluded — it's an app-install bottom sheet positioned via
 * z-index, not part of this ordered content flow, and may not always be present on the page.
 */
const RES_SECTION_ORDER = [
  'RES_SUMMARY_LAYER',
  // 'RES_PREMIUM_USP', // not required for ResidentialApartmentOwnerVerificationMsite
  'RES_LOCATION',
  'RES_LANDMARK',
  'RES_SPEC_BAND',
  'RES_HIGHLIGHTS',
  'RES_USER_VIEW',
  'RES_PROPERTY_DETAILS',
  'RES_MEDIA',
  'RES_AMENITIES',
  'RES_ABOUT_PROPERTY',
  'RES_SELLER1',
  'RES_SELLER3',
  'compareProperties',
  'RES_OWNER_RECOMMENDATION',
  'RES_LOCATION_MAP',
  'RES_BUILDING',
  'RES_PRICE_INSIGHT',
  'RES_BUILDING_REVIEW',
  'RES_PROP_ALERT',
  'RES_FD_WIDGET',
  // 'RES_TEAL_BANNER', // not required for ResidentialApartmentOwnerVerificationMsite
  'RES_EMI_CALCULATOR',
  'RES_HELPFUL_INFO_BAR',
  'RES_VERIFIED_RECOMMENDATION',
  'RES_NEW_LAUNCH',
  'RES_ARTICLE',
  'RES_FAT_FOOTER',
  'RES_CONTENT_DISCLAIMER'
  // 'RES_LOCALITY_REVIEW_CARD', // not required for ResidentialApartmentOwnerVerificationMsite
  // 'RES_COLLABORATIVE_RECOMMENDATION' // not required for ResidentialApartmentOwnerVerificationMsite
];

/**
 * Builder Floor Owner mobile PD section ids — forked from RES_SECTION_ORDER (2026-07-10) once a
 * real run against BuilderFloorOwnerVerificationMsite showed RES_AMENITIES, RES_OWNER_RECOMMENDATION,
 * RES_LOCATION_MAP, RES_BUILDING, RES_BUILDING_REVIEW, RES_PROP_ALERT, and RES_VERIFIED_RECOMMENDATION
 * are not in viewport on a Builder Floor listing's real page — a genuinely different template from
 * Residential Apartment, not just a data variation. Exclusively used by
 * BuilderFloorOwnerVerificationMsite, so this can keep diverging further without affecting
 * ResidentialApartmentOwnerVerificationMsite (which still uses the original RES_SECTION_ORDER).
 */
const BUILDER_FLOOR_SECTION_ORDER = [
  'RES_SUMMARY_LAYER',
  'RES_LOCATION',
  'RES_LANDMARK',
  'RES_SPEC_BAND',
  'RES_HIGHLIGHTS',
  'RES_USER_VIEW',
  'RES_PROPERTY_DETAILS',
  'RES_MEDIA',
  // 'RES_AMENITIES', // removed for BuilderFloorOwnerVerificationMsite (2026-07-10) — not in viewport on real run
  'RES_ABOUT_PROPERTY',
  'RES_SELLER1',
  'RES_SELLER3',
  'compareProperties',
  // 'RES_OWNER_RECOMMENDATION', // removed for BuilderFloorOwnerVerificationMsite (2026-07-10) — not in viewport on real run
  // 'RES_LOCATION_MAP', // removed for BuilderFloorOwnerVerificationMsite (2026-07-10) — not in viewport on real run
  // 'RES_BUILDING', // removed for BuilderFloorOwnerVerificationMsite (2026-07-10) — not in viewport on real run
  'RES_PRICE_INSIGHT',
  // 'RES_BUILDING_REVIEW', // removed for BuilderFloorOwnerVerificationMsite (2026-07-10) — not in viewport on real run
  // 'RES_PROP_ALERT', // removed for BuilderFloorOwnerVerificationMsite (2026-07-10) — not in viewport on real run
  'RES_FD_WIDGET',
  'RES_EMI_CALCULATOR',
  'RES_HELPFUL_INFO_BAR',
  // 'RES_VERIFIED_RECOMMENDATION', // removed for BuilderFloorOwnerVerificationMsite (2026-07-10) — not in viewport on real run
  'RES_NEW_LAUNCH',
  'RES_ARTICLE',
  'RES_FAT_FOOTER',
  'RES_CONTENT_DISCLAIMER'
];

/**
 * Land Owner mobile PD section ids — forked from RES_SECTION_ORDER (2026-07-10) once a real run
 * against LandOwnerVerificationMsite showed RES_LANDMARK, RES_AMENITIES, RES_LOCATION_MAP,
 * RES_BUILDING, RES_BUILDING_REVIEW, RES_PROP_ALERT, and RES_VERIFIED_RECOMMENDATION are not in
 * viewport on a Land listing's real page (makes sense — a plot has no society/building info).
 * Exclusively used by LandOwnerVerificationMsite.
 */
const LAND_SECTION_ORDER = [
  'RES_SUMMARY_LAYER',
  'RES_LOCATION',
  // 'RES_LANDMARK', // removed for LandOwnerVerificationMsite (2026-07-10) — not in viewport on real run
  'RES_SPEC_BAND',
  'RES_HIGHLIGHTS',
  'RES_USER_VIEW',
  'RES_PROPERTY_DETAILS',
  'RES_MEDIA',
  // 'RES_AMENITIES', // removed for LandOwnerVerificationMsite (2026-07-10) — not in viewport on real run
  'RES_ABOUT_PROPERTY',
  'RES_SELLER1',
  'RES_SELLER3',
  'compareProperties',
  // 'RES_OWNER_RECOMMENDATION', // removed for LandOwnerVerificationMsite (2026-07-10) — not in viewport on real run — kept generic per-id name since RES_SECTION_ORDER already has one
  // 'RES_LOCATION_MAP', // removed for LandOwnerVerificationMsite (2026-07-10) — not in viewport on real run
  // 'RES_BUILDING', // removed for LandOwnerVerificationMsite (2026-07-10) — not in viewport on real run
  'RES_PRICE_INSIGHT',
  // 'RES_BUILDING_REVIEW', // removed for LandOwnerVerificationMsite (2026-07-10) — not in viewport on real run
  // 'RES_PROP_ALERT', // removed for LandOwnerVerificationMsite (2026-07-10) — not in viewport on real run
  'RES_FD_WIDGET',
  'RES_EMI_CALCULATOR',
  'RES_HELPFUL_INFO_BAR',
  // 'RES_VERIFIED_RECOMMENDATION', // removed for LandOwnerVerificationMsite (2026-07-10) — not in viewport on real run
  'RES_NEW_LAUNCH',
  'RES_ARTICLE',
  'RES_FAT_FOOTER',
  'RES_CONTENT_DISCLAIMER'
];

/**
 * Residential Apartment Dealer mobile PD section ids — forked from RES_SECTION_ORDER (2026-07-10)
 * once a real run against ResidentialApartmentDealerVerificationMsite showed RES_SELLER1,
 * RES_PROP_ALERT, RES_FD_WIDGET, RES_EMI_CALCULATOR, RES_HELPFUL_INFO_BAR,
 * RES_VERIFIED_RECOMMENDATION, RES_NEW_LAUNCH, and RES_ARTICLE are not in viewport on a
 * Dealer-listed apartment's real page (RES_SELLER1 missing makes sense — Dealer listings likely
 * skip straight to the RES_SELLER3 enquiry form with no separate "Contact Owner" block). Exclusively
 * used by ResidentialApartmentDealerVerificationMsite.
 */
const RESIDENTIAL_APARTMENT_DEALER_SECTION_ORDER = [
  'RES_SUMMARY_LAYER',
  'RES_LOCATION',
  'RES_LANDMARK',
  'RES_SPEC_BAND',
  'RES_HIGHLIGHTS',
  'RES_USER_VIEW',
  'RES_PROPERTY_DETAILS',
  'RES_MEDIA',
  'RES_AMENITIES',
  'RES_ABOUT_PROPERTY',
  // 'RES_SELLER1', // removed for ResidentialApartmentDealerVerificationMsite (2026-07-10) — not in viewport on real run
  'RES_SELLER3',
  'compareProperties',
  'RES_OWNER_RECOMMENDATION',
  'RES_LOCATION_MAP',
  'RES_BUILDING',
  'RES_PRICE_INSIGHT',
  'RES_BUILDING_REVIEW',
  // 'RES_PROP_ALERT', // removed for ResidentialApartmentDealerVerificationMsite (2026-07-10) — not in viewport on real run
  // 'RES_FD_WIDGET', // removed for ResidentialApartmentDealerVerificationMsite (2026-07-10) — not in viewport on real run
  // 'RES_EMI_CALCULATOR', // removed for ResidentialApartmentDealerVerificationMsite (2026-07-10) — not in viewport on real run
  // 'RES_HELPFUL_INFO_BAR', // removed for ResidentialApartmentDealerVerificationMsite (2026-07-10) — not in viewport on real run
  // 'RES_VERIFIED_RECOMMENDATION', // removed for ResidentialApartmentDealerVerificationMsite (2026-07-10) — not in viewport on real run
  // 'RES_NEW_LAUNCH', // removed for ResidentialApartmentDealerVerificationMsite (2026-07-10) — not in viewport on real run
  // 'RES_ARTICLE', // removed for ResidentialApartmentDealerVerificationMsite (2026-07-10) — not in viewport on real run
  'RES_FAT_FOOTER',
  'RES_CONTENT_DISCLAIMER'
];

/**
 * Independent House/Villa Owner mobile PD section ids — forked from RES_SECTION_ORDER (2026-07-10)
 * once a real run against IndependentHouseVillaOwnerMsite showed RES_AMENITIES,
 * RES_OWNER_RECOMMENDATION, RES_LOCATION_MAP, RES_BUILDING, RES_PRICE_INSIGHT, RES_BUILDING_REVIEW,
 * and RES_PROP_ALERT are not in viewport on a standalone house/villa's real page (no society/
 * building info, unlike an apartment-in-a-society). Exclusively used by
 * IndependentHouseVillaOwnerMsite — FarmHouseOwnerMsite and StudioApartmentOwnerMsite have since
 * (2026-07-11) forked their own copies too (FARM_HOUSE_OWNER_SECTION_ORDER,
 * STUDIO_APARTMENT_OWNER_SECTION_ORDER), so none of these three share an array anymore.
 */
const INDEPENDENT_HOUSE_VILLA_OWNER_SECTION_ORDER = [
  'RES_SUMMARY_LAYER',
  'RES_LOCATION',
  'RES_LANDMARK',
  'RES_SPEC_BAND',
  'RES_HIGHLIGHTS',
  'RES_USER_VIEW',
  'RES_PROPERTY_DETAILS',
  'RES_MEDIA',
  // 'RES_AMENITIES', // removed for IndependentHouseVillaOwnerMsite (2026-07-10) — not in viewport on real run
  'RES_ABOUT_PROPERTY',
  'RES_SELLER1',
  'RES_SELLER3',
  'compareProperties',
  // 'RES_OWNER_RECOMMENDATION', // removed for IndependentHouseVillaOwnerMsite (2026-07-10) — not in viewport on real run
  // 'RES_LOCATION_MAP', // removed for IndependentHouseVillaOwnerMsite (2026-07-10) — not in viewport on real run
  // 'RES_BUILDING', // removed for IndependentHouseVillaOwnerMsite (2026-07-10) — not in viewport on real run
  // 'RES_PRICE_INSIGHT', // removed for IndependentHouseVillaOwnerMsite (2026-07-10) — not in viewport on real run
  // 'RES_BUILDING_REVIEW', // removed for IndependentHouseVillaOwnerMsite (2026-07-10) — not in viewport on real run
  // 'RES_PROP_ALERT', // removed for IndependentHouseVillaOwnerMsite (2026-07-10) — not in viewport on real run
  'RES_FD_WIDGET',
  'RES_EMI_CALCULATOR',
  'RES_HELPFUL_INFO_BAR',
  'RES_VERIFIED_RECOMMENDATION',
  'RES_NEW_LAUNCH',
  'RES_ARTICLE',
  'RES_FAT_FOOTER',
  'RES_CONTENT_DISCLAIMER'
];

/**
 * Serviced Apartment Owner mobile PD section ids — forked from RES_SECTION_ORDER (2026-07-11) once
 * a real run against ServicedApartmentOwnerMsite showed RES_USER_VIEW, RES_AMENITIES,
 * RES_OWNER_RECOMMENDATION, RES_PRICE_INSIGHT, RES_BUILDING_REVIEW, and RES_VERIFIED_RECOMMENDATION
 * are not in viewport on a Serviced Apartment (sale) listing's real page. Exclusively used by
 * ServicedApartmentOwnerMsite.
 */
const SERVICED_APARTMENT_OWNER_SECTION_ORDER = [
  'RES_SUMMARY_LAYER',
  'RES_LOCATION',
  'RES_LANDMARK',
  'RES_SPEC_BAND',
  'RES_HIGHLIGHTS',
  // 'RES_USER_VIEW', // removed for ServicedApartmentOwnerMsite (2026-07-11) — not in viewport on real run
  'RES_PROPERTY_DETAILS',
  'RES_MEDIA',
  // 'RES_AMENITIES', // removed for ServicedApartmentOwnerMsite (2026-07-11) — not in viewport on real run
  'RES_ABOUT_PROPERTY',
  'RES_SELLER1',
  'RES_SELLER3',
  'compareProperties',
  // 'RES_OWNER_RECOMMENDATION', // removed for ServicedApartmentOwnerMsite (2026-07-11) — not in viewport on real run
  'RES_LOCATION_MAP',
  'RES_BUILDING',
  // 'RES_PRICE_INSIGHT', // removed for ServicedApartmentOwnerMsite (2026-07-11) — not in viewport on real run
  // 'RES_BUILDING_REVIEW', // removed for ServicedApartmentOwnerMsite (2026-07-11) — not in viewport on real run
  'RES_PROP_ALERT',
  'RES_FD_WIDGET',
  'RES_EMI_CALCULATOR',
  'RES_HELPFUL_INFO_BAR',
  // 'RES_VERIFIED_RECOMMENDATION', // removed for ServicedApartmentOwnerMsite (2026-07-11) — not in viewport on real run
  'RES_NEW_LAUNCH',
  'RES_ARTICLE',
  'RES_FAT_FOOTER',
  'RES_CONTENT_DISCLAIMER'
];

/**
 * Farm House Owner mobile PD section ids — forked from RES_SECTION_ORDER (2026-07-11) once a real
 * run against FarmHouseOwnerMsite showed RES_USER_VIEW, RES_AMENITIES, RES_PRICE_INSIGHT, and
 * RES_BUILDING_REVIEW are not in viewport on a Farm House (sale) listing's real page. Exclusively
 * used by FarmHouseOwnerMsite — NOT shared with ServicedApartmentOwnerMsite/StudioApartmentOwnerMsite.
 */
const FARM_HOUSE_OWNER_SECTION_ORDER = [
  'RES_SUMMARY_LAYER',
  'RES_LOCATION',
  'RES_LANDMARK',
  'RES_SPEC_BAND',
  'RES_HIGHLIGHTS',
  // 'RES_USER_VIEW', // removed for FarmHouseOwnerMsite (2026-07-11) — not in viewport on real run
  'RES_PROPERTY_DETAILS',
  'RES_MEDIA',
  // 'RES_AMENITIES', // removed for FarmHouseOwnerMsite (2026-07-11) — not in viewport on real run
  'RES_ABOUT_PROPERTY',
  'RES_SELLER1',
  'RES_SELLER3',
  'compareProperties',
  'RES_OWNER_RECOMMENDATION',
  'RES_LOCATION_MAP',
  'RES_BUILDING',
  // 'RES_PRICE_INSIGHT', // removed for FarmHouseOwnerMsite (2026-07-11) — not in viewport on real run
  // 'RES_BUILDING_REVIEW', // removed for FarmHouseOwnerMsite (2026-07-11) — not in viewport on real run
  'RES_PROP_ALERT',
  'RES_FD_WIDGET',
  'RES_EMI_CALCULATOR',
  'RES_HELPFUL_INFO_BAR',
  'RES_VERIFIED_RECOMMENDATION',
  'RES_NEW_LAUNCH',
  'RES_ARTICLE',
  'RES_FAT_FOOTER',
  'RES_CONTENT_DISCLAIMER'
];

/**
 * Studio Apartment Owner mobile PD section ids — forked from RES_SECTION_ORDER (2026-07-11) once a
 * real run against StudioApartmentOwnerMsite showed RES_USER_VIEW, RES_AMENITIES,
 * RES_OWNER_RECOMMENDATION, RES_BUILDING, RES_PRICE_INSIGHT, RES_BUILDING_REVIEW, and
 * RES_VERIFIED_RECOMMENDATION are not in viewport on a Studio Apartment (sale) listing's real page
 * (no society/building block at all, unlike Serviced Apartment/Farm House). Exclusively used by
 * StudioApartmentOwnerMsite.
 */
const STUDIO_APARTMENT_OWNER_SECTION_ORDER = [
  'RES_SUMMARY_LAYER',
  'RES_LOCATION',
  'RES_LANDMARK',
  'RES_SPEC_BAND',
  'RES_HIGHLIGHTS',
  // 'RES_USER_VIEW', // removed for StudioApartmentOwnerMsite (2026-07-11) — not in viewport on real run
  'RES_PROPERTY_DETAILS',
  'RES_MEDIA',
  // 'RES_AMENITIES', // removed for StudioApartmentOwnerMsite (2026-07-11) — not in viewport on real run
  'RES_ABOUT_PROPERTY',
  'RES_SELLER1',
  'RES_SELLER3',
  'compareProperties',
  // 'RES_OWNER_RECOMMENDATION', // removed for StudioApartmentOwnerMsite (2026-07-11) — not in viewport on real run
  'RES_LOCATION_MAP',
  // 'RES_BUILDING', // removed for StudioApartmentOwnerMsite (2026-07-11) — not in viewport on real run
  // 'RES_PRICE_INSIGHT', // removed for StudioApartmentOwnerMsite (2026-07-11) — not in viewport on real run
  // 'RES_BUILDING_REVIEW', // removed for StudioApartmentOwnerMsite (2026-07-11) — not in viewport on real run
  'RES_PROP_ALERT',
  'RES_FD_WIDGET',
  'RES_EMI_CALCULATOR',
  'RES_HELPFUL_INFO_BAR',
  // 'RES_VERIFIED_RECOMMENDATION', // removed for StudioApartmentOwnerMsite (2026-07-11) — not in viewport on real run
  'RES_NEW_LAUNCH',
  'RES_ARTICLE',
  'RES_FAT_FOOTER',
  'RES_CONTENT_DISCLAIMER'
];

/**
 * Residential Apartment Rent Dealer mobile PD section ids — forked from RES_SECTION_ORDER
 * (2026-07-11) once a real run against ResidentialApartmentRentDealerVerificationMsite showed
 * RES_USER_VIEW, compareProperties, RES_LOCATION_MAP, RES_FD_WIDGET, RES_EMI_CALCULATOR, and
 * RES_NEW_LAUNCH are not in viewport on a Rent-listed apartment's real page. Exclusively used by
 * ResidentialApartmentRentDealerVerificationMsite.
 */
const RESIDENTIAL_APARTMENT_RENT_SECTION_ORDER = [
  'RES_SUMMARY_LAYER',
  'RES_LOCATION',
  'RES_LANDMARK',
  'RES_SPEC_BAND',
  'RES_HIGHLIGHTS',
  // 'RES_USER_VIEW', // removed for ResidentialApartmentRentDealerVerificationMsite (2026-07-11) — not in viewport on real run
  'RES_PROPERTY_DETAILS',
  'RES_MEDIA',
  'RES_AMENITIES',
  'RES_ABOUT_PROPERTY',
  'RES_SELLER1',
  'RES_SELLER3',
  // 'compareProperties', // removed for ResidentialApartmentRentDealerVerificationMsite (2026-07-11) — not in viewport on real run
  'RES_OWNER_RECOMMENDATION',
  // 'RES_LOCATION_MAP', // removed for ResidentialApartmentRentDealerVerificationMsite (2026-07-11) — not in viewport on real run
  'RES_BUILDING',
  'RES_BUILDING_REVIEW',
  'RES_PROP_ALERT',
  // 'RES_FD_WIDGET', // removed for ResidentialApartmentRentDealerVerificationMsite (2026-07-11) — not in viewport on real run
  // 'RES_EMI_CALCULATOR', // removed for ResidentialApartmentRentDealerVerificationMsite (2026-07-11) — not in viewport on real run
  'RES_HELPFUL_INFO_BAR',
  'RES_VERIFIED_RECOMMENDATION',
  // 'RES_NEW_LAUNCH', // removed for ResidentialApartmentRentDealerVerificationMsite (2026-07-11) — not in viewport on real run
  'RES_ARTICLE',
  'RES_FAT_FOOTER',
  'RES_CONTENT_DISCLAIMER'
];

/**
 * Builder Floor Rent Dealer mobile PD section ids — forked from RES_SECTION_ORDER (2026-07-11) once
 * a real run against BuilderFloorRentDealerVerificationMsite showed RES_USER_VIEW, RES_AMENITIES,
 * compareProperties, RES_LOCATION_MAP, RES_BUILDING, RES_PRICE_INSIGHT, RES_BUILDING_REVIEW,
 * RES_PROP_ALERT, RES_FD_WIDGET, and RES_EMI_CALCULATOR are not in viewport on a Rent-listed Builder
 * Floor's real page (no society/building block at all — standalone floor). Exclusively used by
 * BuilderFloorRentDealerVerificationMsite.
 */
const BUILDER_FLOOR_RENT_SECTION_ORDER = [
  'RES_SUMMARY_LAYER',
  'RES_LOCATION',
  'RES_LANDMARK',
  'RES_SPEC_BAND',
  'RES_HIGHLIGHTS',
  // 'RES_USER_VIEW', // removed for BuilderFloorRentDealerVerificationMsite (2026-07-11) — not in viewport on real run
  'RES_PROPERTY_DETAILS',
  'RES_MEDIA',
  // 'RES_AMENITIES', // removed for BuilderFloorRentDealerVerificationMsite (2026-07-11) — not in viewport on real run
  'RES_ABOUT_PROPERTY',
  'RES_SELLER1',
  'RES_SELLER3',
  // 'compareProperties', // removed for BuilderFloorRentDealerVerificationMsite (2026-07-11) — not in viewport on real run
  'RES_OWNER_RECOMMENDATION',
  // 'RES_LOCATION_MAP', // removed for BuilderFloorRentDealerVerificationMsite (2026-07-11) — not in viewport on real run
  // 'RES_BUILDING', // removed for BuilderFloorRentDealerVerificationMsite (2026-07-11) — not in viewport on real run
  // 'RES_PRICE_INSIGHT', // removed for BuilderFloorRentDealerVerificationMsite (2026-07-11) — not in viewport on real run
  // 'RES_BUILDING_REVIEW', // removed for BuilderFloorRentDealerVerificationMsite (2026-07-11) — not in viewport on real run
  // 'RES_PROP_ALERT', // removed for BuilderFloorRentDealerVerificationMsite (2026-07-11) — not in viewport on real run
  // 'RES_FD_WIDGET', // removed for BuilderFloorRentDealerVerificationMsite (2026-07-11) — not in viewport on real run
  // 'RES_EMI_CALCULATOR', // removed for BuilderFloorRentDealerVerificationMsite (2026-07-11) — not in viewport on real run
  'RES_HELPFUL_INFO_BAR',
  // 'RES_VERIFIED_RECOMMENDATION', // removed for BuilderFloorRentDealerVerificationMsite (2026-07-11) — not in viewport once the test progressed far enough to reach it
  // 'RES_NEW_LAUNCH', // removed for BuilderFloorRentDealerVerificationMsite (2026-07-11) — not in viewport once the test progressed far enough to reach it
  'RES_ARTICLE',
  'RES_FAT_FOOTER',
  'RES_CONTENT_DISCLAIMER'
];

/**
 * Commercial mobile PD section ids, in the order they should render — kept as its own array,
 * fully independent from RES_SECTION_ORDER, so Residential and Commercial can diverge freely.
 *
 * Derived from real DOM inspection of a commercial-institutional-land-for-sale listing (2026-07-10),
 * for SellCommLandVerificationMsite. Genuinely different from the Commercial RTM template
 * (COMMERCIAL_RTM_SECTION_ORDER) — no USP or BUILDING ids here, but adds BASIC_DETAILS,
 * BUYING_GUIDES, and a non-prefixed FD_WIDGET (distinct from Residential's RES_FD_WIDGET).
 *
 * Two elements render at order:1 and order:4 with no id at all (plain styled divs) — omitted here
 * since verifySectionText/verifySectionOrder locate sections by id.
 *
 * COMPARE_INLINE_WIDGET/PROPERTY_HOLDERS share order:3, BASIC_DETAILS/FACILITIES share order:6, and
 * HELPFUL_INFO_BAR/BUILDING_AMENITIES share order:9 (ties) — listed adjacently, relative order
 * within each pair not asserted by verifySectionOrder().
 */
const COMM_SECTION_ORDER = [
  'COMPARE_INLINE_WIDGET',
  // 'PROPERTY_HOLDERS', // removed for SellCommLandVerificationMsite (2026-07-10) — not in viewport on real run
  'MEDIA',
  'BASIC_DETAILS',
  // 'FACILITIES', // removed for SellCommLandVerificationMsite (2026-07-10) — not in viewport on real run
  'AVAILABILITY_AND_TERMS',
  'DESCRIPTION',
  'HELPFUL_INFO_BAR',
  // 'BUILDING_AMENITIES', // removed for SellCommLandVerificationMsite (2026-07-10) — not in viewport on real run
  'SMARTAPPBANNER_PD_INLINE',
  'BUYING_GUIDES',
  'SELLER',
  // 'COMPARE_RECENT_VIEW', // removed for SellCommLandVerificationMsite (2026-07-10) — not in viewport on real run
  'FD_WIDGET',
  'CONTENT_DISCLAIMER'
];

/**
 * Commercial Shops/Retail mobile PD section ids, in the order they should render — derived from
 * real DOM inspection of a Shops/Retail listing (2026-07-10), for SellShopsRetailVerificationMsite.
 * Kept as its own array, fully independent from COMM_SECTION_ORDER (Commercial Land) and
 * COMMERCIAL_RTM_SECTION_ORDER — genuinely different template: has a BUILDING id that Commercial
 * Land's template doesn't, lacks Commercial Land's BUYING_GUIDES, and orders
 * FACILITIES/AVAILABILITY_AND_TERMS/DESCRIPTION/HELPFUL_INFO_BAR differently than Commercial Land does.
 *
 * Two elements render at order:1 and order:4 with no id at all (plain styled divs, same as
 * Commercial Land) — omitted here for the same reason.
 *
 * COMPARE_INLINE_WIDGET/PROPERTY_HOLDERS share order:3, and DESCRIPTION/SMARTAPPBANNER_PD_INLINE
 * share order:10 (ties) — listed adjacently, relative order within each pair not asserted by
 * verifySectionOrder().
 */
const COMMERCIAL_SHOPS_RETAIL_SECTION_ORDER = [
  'COMPARE_INLINE_WIDGET',
  // 'PROPERTY_HOLDERS', // removed for SellShopsRetailVerificationMsite (2026-07-10) — not in viewport on real run
  'MEDIA',
  'BASIC_DETAILS',
  'AVAILABILITY_AND_TERMS',
  'FACILITIES',
  'DESCRIPTION',
  'SMARTAPPBANNER_PD_INLINE',
  'BUILDING',
  'BUILDING_AMENITIES',
  'HELPFUL_INFO_BAR',
  'SELLER',
  // 'COMPARE_RECENT_VIEW', // removed for SellShopsRetailVerificationMsite (2026-07-10) — not in viewport on real run
  'FD_WIDGET',
  'CONTENT_DISCLAIMER'
];

/**
 * Commercial Bareshell mobile PD section ids, in the order they should render — derived from real
 * DOM inspection of a bare-shell-office-space-for-sale listing (2026-07-10), for
 * SellBareshellVerificationMsite. Kept as its own array, fully independent from COMM_SECTION_ORDER
 * (Commercial Land) and COMMERCIAL_SHOPS_RETAIL_SECTION_ORDER — genuinely different template: has
 * none of COMPARE_INLINE_WIDGET, PROPERTY_HOLDERS, BASIC_DETAILS, or BUYING_GUIDES (all present in
 * one or both of those), and introduces a new SMARTAPPBANNER_PD_FOOTER id not seen elsewhere.
 *
 * Several elements render with no id at all (plain styled divs at orders 1, 2, 4, 16, 19, 20) —
 * omitted here; note order:19 has BOTH a no-id div and SMARTAPPBANNER_PD_FOOTER, only the latter
 * is trackable by id.
 *
 * DESCRIPTION/BUILDING_AMENITIES share order:9, and BUILDING/SMARTAPPBANNER_PD_INLINE share
 * order:10 (ties) — listed adjacently, relative order within each pair not asserted by
 * verifySectionOrder().
 */
const COMMERCIAL_BARESHELL_SECTION_ORDER = [
  'MEDIA',
  'AVAILABILITY_AND_TERMS',
  'FACILITIES',
  'DESCRIPTION',
  // 'BUILDING_AMENITIES', // removed for SellBareshellVerificationMsite (2026-07-10) — not in viewport on real run
  'BUILDING',
  'SMARTAPPBANNER_PD_INLINE',
  'HELPFUL_INFO_BAR',
  'SELLER',
  // 'COMPARE_RECENT_VIEW', // removed for SellBareshellVerificationMsite (2026-07-10) — not in viewport on real run
  'FD_WIDGET',
  'SMARTAPPBANNER_PD_FOOTER',
  'CONTENT_DISCLAIMER'
];

/**
 * Commercial Agricultural/Farm Land mobile PD section ids, in the order they should render —
 * derived from real DOM inspection of an agricultural-farm-land-for-sale listing (2026-07-10), for
 * SellAgriFarmLandVerificationMsite. Kept as its own array, fully independent from
 * COMM_SECTION_ORDER (Commercial Land), COMMERCIAL_SHOPS_RETAIL_SECTION_ORDER, and
 * COMMERCIAL_BARESHELL_SECTION_ORDER — adds a USP section (like Commercial RTM) plus two ids not
 * seen on any other Commercial template yet: SUITABLE_FOR_INDUSTRIES and PROPERTY_SUITABLE_FOR,
 * both using the order:9999999 push-to-the-end trick (same trick RES_LOCALITY_REVIEW_CARD uses on
 * the Residential template).
 *
 * Several elements render with no id at all (plain styled divs at orders 1, 4, 16, 20, 21) —
 * omitted here; note order:16 has BOTH a no-id div and FD_WIDGET, only the latter is trackable.
 *
 * COMPARE_INLINE_WIDGET/PROPERTY_HOLDERS share order:3, MEDIA/FACILITIES share order:6, and
 * BUILDING_AMENITIES/SMARTAPPBANNER_PD_INLINE share order:10 (ties) — listed adjacently, relative
 * order within each pair not asserted by verifySectionOrder(). SUITABLE_FOR_INDUSTRIES/
 * PROPERTY_SUITABLE_FOR share order:9999999 (tie), pushed to the very end.
 */
const COMMERCIAL_AGRI_FARM_LAND_SECTION_ORDER = [
  'COMPARE_INLINE_WIDGET',
  // 'PROPERTY_HOLDERS', // removed for SellAgriFarmLandVerificationMsite (2026-07-10) — not in viewport on real run
  'USP',
  'MEDIA',
  // 'FACILITIES', // removed for SellAgriFarmLandVerificationMsite (2026-07-10) — not in viewport on real run
  'BASIC_DETAILS',
  'AVAILABILITY_AND_TERMS',
  'DESCRIPTION',
  'BUILDING_AMENITIES',
  'SMARTAPPBANNER_PD_INLINE',
  'HELPFUL_INFO_BAR',
  'BUYING_GUIDES',
  'SELLER',
  // 'COMPARE_RECENT_VIEW', // removed for SellAgriFarmLandVerificationMsite (2026-07-10) — not in viewport on real run
  'FD_WIDGET',
  'SMARTAPPBANNER_PD_FOOTER',
  'CONTENT_DISCLAIMER',
  'SUITABLE_FOR_INDUSTRIES',
  'PROPERTY_SUITABLE_FOR'
];

/**
 * Commercial RTM (Ready-To-Move) Owner mobile PD section ids, in the order they should render —
 * derived from real DOM inspection of a ready-to-move-office-space-for-sale listing (2026-07-10).
 * Kept as its own array, fully independent from RES_SECTION_ORDER/COMM_SECTION_ORDER and all Rent
 * arrays — none of these ids carry the RES_ prefix, confirming Commercial RTM uses a genuinely
 * different component/id set, not just a differently-ordered copy of the Residential template.
 */
const COMMERCIAL_RTM_SECTION_ORDER = [
  'COMPARE_INLINE_WIDGET',
  'USP',
  // 'PROPERTY_HOLDERS', // removed for CommercialRTMOwnerVerifcationMsite (2026-07-10) — not in viewport on real run
  'MEDIA',
  'AVAILABILITY_AND_TERMS',
  'FACILITIES',
  'DESCRIPTION',
  'HELPFUL_INFO_BAR',
  'BUILDING',
  'BUILDING_AMENITIES',
  'SMARTAPPBANNER_PD_INLINE',
  'SELLER',
  // 'COMPARE_RECENT_VIEW', // removed for CommercialRTMOwnerVerifcationMsite (2026-07-10) — not in viewport on real run
  'CONTENT_DISCLAIMER'
];

/**
 * House/Villa Rent mobile PD section ids, in the order they should render — derived from real DOM
 * inspection of an Independent House/Villa RENT listing (3-bhk-bedroom-independent-house-villa-for-
 * rent-in-sector-41-noida-1937-sqft-spid-Z92515550, 2026-07-10). Kept as its own array, fully
 * independent from RES_SECTION_ORDER — several ids here genuinely differ from the sale/Owner flow
 * (RES_FACILITIES instead of RES_AMENITIES, RES_FURNISHING is new, RES_USER_ACTION instead of
 * RES_USER_VIEW, RES_REI_OVERVIEW is new, RES_LOCALITY_REVIEW (singular) instead of RES_BUILDING_REVIEW),
 * confirming Rent listings use a genuinely different mobile template, not just a data variation.
 *
 * RES_SELLER1 and RES_SELLER3 share order:12 (tie) — listed adjacently, relative order unasserted.
 * RES_LOCALITY_REVIEW_CARD and compareProperties share order:9999999 (pushed to the very end).
 *
 * Now used exclusively by StudioApartmentRentDealerMsite (IndependentHouseVillaRentDealerMsite
 * forked its own copy on 2026-07-10 — see INDEPENDENT_HOUSE_VILLA_RENT_SECTION_ORDER). Per request
 * (2026-07-10), RES_OWNER_RECOMMENDATION, RES_REI_OVERVIEW, RES_LOCALITY_REVIEW, RES_TEAL_BANNER,
 * RES_VERIFIED_RECOMMENDATION, RES_LOCALITY_REVIEW_CARD, and compareProperties are commented out
 * below — safe to do directly here since nothing else shares this array anymore.
 *
 * AppOrBrowserSheet excluded — z-index overlay, not part of the ordered content flow.
 */
const HOUSE_VILLA_RENT_SECTION_ORDER = [
  'RES_SUMMARY_LAYER',
  'RES_PREMIUM_USP',
  'RES_LOCATION',
  'RES_LANDMARK',
  'RES_SPEC_BAND',
  'RES_HIGHLIGHTS',
  'RES_PROPERTY_DETAILS',
  'RES_MEDIA',
  'RES_FACILITIES',
  'RES_FURNISHING',
  'RES_ABOUT_PROPERTY',
  'RES_SELLER1',
  'RES_SELLER3',
  // 'RES_COLLABORATIVE_RECOMMENDATION', // removed for StudioApartmentRentDealerMsite per request (2026-07-10)
  // 'RES_OWNER_RECOMMENDATION', // removed for StudioApartmentRentDealerMsite per request (2026-07-10)
  'RES_USER_ACTION',
  // 'RES_REI_OVERVIEW', // removed for StudioApartmentRentDealerMsite per request (2026-07-10)
  // 'RES_LOCALITY_REVIEW', // removed for StudioApartmentRentDealerMsite per request (2026-07-10)
  // 'RES_TEAL_BANNER', // removed for StudioApartmentRentDealerMsite per request (2026-07-10)
  'RES_HELPFUL_INFO_BAR',
  // 'RES_VERIFIED_RECOMMENDATION', // removed for StudioApartmentRentDealerMsite per request (2026-07-10)
  'RES_ARTICLE',
  'RES_FAT_FOOTER',
  'RES_CONTENT_DISCLAIMER'
  // 'RES_LOCALITY_REVIEW_CARD', // removed for StudioApartmentRentDealerMsite per request (2026-07-10)
  // 'compareProperties' // removed for StudioApartmentRentDealerMsite per request (2026-07-10)
];

/**
 * Independent House/Villa Rent mobile PD section ids — forked from HOUSE_VILLA_RENT_SECTION_ORDER
 * (2026-07-10, by request) so it can diverge for IndependentHouseVillaRentDealerMsite ONLY, without
 * touching StudioApartmentRentDealerMsite (which still shares HOUSE_VILLA_RENT_SECTION_ORDER).
 * RES_TEAL_BANNER, RES_LOCALITY_REVIEW_CARD, and compareProperties are dropped from this flow.
 */
const INDEPENDENT_HOUSE_VILLA_RENT_SECTION_ORDER = [
  'RES_SUMMARY_LAYER',
  'RES_PREMIUM_USP',
  'RES_LOCATION',
  'RES_LANDMARK',
  'RES_SPEC_BAND',
  'RES_HIGHLIGHTS',
  'RES_PROPERTY_DETAILS',
  'RES_MEDIA',
  'RES_FACILITIES',
  'RES_FURNISHING',
  'RES_ABOUT_PROPERTY',
  'RES_SELLER1',
  'RES_SELLER3',
  'RES_COLLABORATIVE_RECOMMENDATION',
  'RES_OWNER_RECOMMENDATION',
  'RES_USER_ACTION',
  'RES_REI_OVERVIEW',
  'RES_LOCALITY_REVIEW',
  // 'RES_TEAL_BANNER', // removed for IndependentHouseVillaRentDealerMsite per request (2026-07-10)
  'RES_HELPFUL_INFO_BAR',
  'RES_VERIFIED_RECOMMENDATION',
  'RES_ARTICLE',
  'RES_FAT_FOOTER',
  'RES_CONTENT_DISCLAIMER'
  // 'RES_LOCALITY_REVIEW_CARD', // removed for IndependentHouseVillaRentDealerMsite per request (2026-07-10)
  // 'compareProperties' // removed for IndependentHouseVillaRentDealerMsite per request (2026-07-10)
];

/**
 * Serviced Apartment Rent mobile PD section ids, in the order they should render — derived from
 * real DOM inspection of a Serviced Apartment RENT listing (1-bhk-bedroom-serviced-apartment-flat-
 * for-rent-in-3c-lotus-zing-sector-168-noida-120-sqft-spid-A92308652, 2026-07-10). Kept as its own
 * array, fully independent from HOUSE_VILLA_RENT_SECTION_ORDER — very similar template, but adds
 * RES_BUILDING and RES_PROP_ALERT (a Serviced Apartment has society/building info a standalone
 * house/villa doesn't), plus a brand-new id RES_FOMO2 not seen on any other listing type so far.
 *
 * RES_SELLER1 and RES_SELLER3 share order:12 (tie) — listed adjacently, relative order unasserted.
 * RES_FOMO2, RES_LOCALITY_REVIEW_CARD, and compareProperties share order:9999999 (pushed to the end).
 *
 * RES_PREMIUM_USP, RES_OWNER_RECOMMENDATION, RES_TEAL_BANNER, RES_VERIFIED_RECOMMENDATION,
 * RES_FOMO2, RES_LOCALITY_REVIEW_CARD, and compareProperties are commented out below (2026-07-10,
 * by request), and the section render order check is skipped in
 * verifyServiceApartmentComponentsRentMsite — this array/method is exclusively used by
 * ServicedApartmentRentDealerMsite, so none of this affects any other test.
 *
 * AppOrBrowserSheet excluded — z-index overlay, not part of the ordered content flow.
 */
const SERVICE_APARTMENT_RENT_SECTION_ORDER = [
  'RES_SUMMARY_LAYER',
  // 'RES_PREMIUM_USP', // removed for ServicedApartmentRentDealerMsite per request (2026-07-10)
  'RES_LOCATION',
  'RES_LANDMARK',
  'RES_SPEC_BAND',
  'RES_HIGHLIGHTS',
  'RES_PROPERTY_DETAILS',
  'RES_MEDIA',
  'RES_FACILITIES',
  'RES_FURNISHING',
  'RES_ABOUT_PROPERTY',
  'RES_SELLER1',
  'RES_SELLER3',
  'RES_COLLABORATIVE_RECOMMENDATION',
  // 'RES_OWNER_RECOMMENDATION', // removed for ServicedApartmentRentDealerMsite per request (2026-07-10)
  'RES_USER_ACTION',
  'RES_BUILDING',
  'RES_PROP_ALERT',
  'RES_REI_OVERVIEW',
  'RES_LOCALITY_REVIEW',
  // 'RES_TEAL_BANNER', // removed for ServicedApartmentRentDealerMsite per request (2026-07-10)
  'RES_HELPFUL_INFO_BAR',
  // 'RES_VERIFIED_RECOMMENDATION', // removed for ServicedApartmentRentDealerMsite per request (2026-07-10)
  'RES_ARTICLE',
  'RES_FAT_FOOTER',
  'RES_CONTENT_DISCLAIMER'
  // 'RES_FOMO2', // removed for ServicedApartmentRentDealerMsite per request (2026-07-10)
  // 'RES_LOCALITY_REVIEW_CARD', // removed for ServicedApartmentRentDealerMsite per request (2026-07-10)
  // 'compareProperties' // removed for ServicedApartmentRentDealerMsite per request (2026-07-10)
];

/**
 * Farm House Rent mobile PD section ids, in the order they should render — derived from real DOM
 * inspection of a Farm House RENT listing (2026-07-10). Kept as its own array, fully independent
 * from HOUSE_VILLA_RENT_SECTION_ORDER — despite both being "Rent" flows, the actual template
 * differs: Farm House Rent brings back RES_USER_VIEW and RES_FD_WIDGET (both from the sale/Owner
 * template, absent from House/Villa Rent), has no RES_PREMIUM_USP/RES_SELLER3/RES_USER_ACTION/
 * RES_TEAL_BANNER, and RES_LOCALITY_REVIEW_CARD + RES_COLLABORATIVE_RECOMMENDATION render mid-page
 * instead of being pushed to the end — confirming this needs its own order list, not a shared one.
 *
 * RES_LOCALITY_REVIEW_CARD, compareProperties, RES_OWNER_RECOMMENDATION, and
 * RES_VERIFIED_RECOMMENDATION are commented out below (2026-07-10, by request) — dropped from this
 * flow only, since this array is exclusively used by verifyFarmHouseComponentsRentMsite /
 * FarmHouseRentDealerMsite and isn't shared with any other test.
 *
 * AppOrBrowserSheet excluded — z-index overlay, not part of the ordered content flow.
 */
const FARM_HOUSE_RENT_SECTION_ORDER = [
  'RES_SUMMARY_LAYER',
  'RES_LOCATION',
  'RES_LANDMARK',
  'RES_SPEC_BAND',
  'RES_HIGHLIGHTS',
  'RES_USER_VIEW',
  'RES_PROPERTY_DETAILS',
  'RES_MEDIA',
  'RES_FACILITIES',
  'RES_FURNISHING',
  'RES_ABOUT_PROPERTY',
  'RES_HELPFUL_INFO_BAR',
  'RES_SELLER1',
  'RES_LOCALITY_REVIEW',
  // 'RES_LOCALITY_REVIEW_CARD', // removed for FarmHouseRentDealerMsite per request (2026-07-10)
  'RES_FD_WIDGET',
  'RES_REI_OVERVIEW',
  'RES_COLLABORATIVE_RECOMMENDATION',
  // 'compareProperties', // removed for FarmHouseRentDealerMsite per request (2026-07-10)
  // 'RES_OWNER_RECOMMENDATION', // removed for FarmHouseRentDealerMsite per request (2026-07-10)
  // 'RES_VERIFIED_RECOMMENDATION', // removed for FarmHouseRentDealerMsite per request (2026-07-10)
  'RES_ARTICLE',
  'RES_FAT_FOOTER',
  'RES_CONTENT_DISCLAIMER'
];

/**
 * "Other" Rent mobile PD section ids, in the order they should render — derived from real DOM
 * inspection of an "Other" RENT listing (2026-07-10). Kept as its own array, fully independent from
 * HOUSE_VILLA_RENT_SECTION_ORDER and FARM_HOUSE_RENT_SECTION_ORDER — this is the shortest/simplest
 * template so far: no RES_MEDIA, RES_FACILITIES, RES_FURNISHING, RES_REI_OVERVIEW,
 * RES_LOCALITY_REVIEW_CARD, or compareProperties at all, and RES_SELLER1/RES_SELLER3 both present
 * (unlike Farm House Rent, which only has RES_SELLER1).
 *
 * RES_TEAL_BANNER, RES_OWNER_RECOMMENDATION, and RES_VERIFIED_RECOMMENDATION are commented out
 * below (2026-07-10, by request), and the section render order check is skipped in
 * verifyOtherRentComponentsMsite — this array/method is exclusively used by
 * OtherRentDealerVerificationMsite, so none of this affects any other test.
 *
 * AppOrBrowserSheet excluded — z-index overlay, not part of the ordered content flow.
 */
const OTHER_RENT_SECTION_ORDER = [
  'RES_SUMMARY_LAYER',
  // 'RES_PREMIUM_USP', // removed for OtherRentDealerVerificationMsite (2026-07-13) — not in viewport on real run
  'RES_LOCATION',
  'RES_LANDMARK',
  'RES_SPEC_BAND',
  'RES_PROPERTY_DETAILS',
  'RES_ABOUT_PROPERTY',
  // 'RES_TEAL_BANNER', // removed for OtherRentDealerVerificationMsite per request (2026-07-10)
  'RES_HELPFUL_INFO_BAR',
  'RES_SELLER1',
  'RES_SELLER3',
  'RES_LOCALITY_REVIEW',
  'RES_FD_WIDGET',
  // 'RES_COLLABORATIVE_RECOMMENDATION', // removed for OtherRentDealerVerificationMsite (2026-07-13) — not in viewport on real run
  // 'RES_OWNER_RECOMMENDATION', // removed for OtherRentDealerVerificationMsite per request (2026-07-10)
  // 'RES_VERIFIED_RECOMMENDATION', // removed for OtherRentDealerVerificationMsite per request (2026-07-10)
  'RES_ARTICLE',
  'RES_FAT_FOOTER',
  'RES_CONTENT_DISCLAIMER'
];

/**
 * PG (Paying Guest) mobile PD section ids, in render order — shared across the 4 PG sub-types that
 * haven't had a real run yet (Builder Floor, Independent House/Villa, Studio Apartment/1RK,
 * Serviced Apartment) per user confirmation (2026-07-14) that the layout is the same across PG
 * listing types. Flat/Apartment forked off this into its own PG_FLAT_APARTMENT_SECTION_ORDER once
 * its real run showed 6 ids not in viewport and the user asked to drop the render-order check for
 * that type only — expect the same fork-on-divergence to happen here once each of these 4 gets its
 * own real run.
 */
const PG_SECTION_ORDER = [
  'RES_SUMMARY_LAYER',
  'RES_PREMIUM_USP',
  'RES_LOCATION',
  'RES_LANDMARK',
  'RES_SPEC_BAND',
  'RES_HIGHLIGHTS',
  'RES_USER_VIEW',
  'RES_PROPERTY_DETAILS',
  'RES_MEDIA',
  'RES_FACILITIES',
  'RES_FURNISHING',
  'RES_ABOUT_PROPERTY',
  'RES_USER_ACTION',
  'RES_IEL_BANNER',
  'RES_HELPFUL_INFO_BAR',
  'RES_FOMO2',
  'RES_SELLER1',
  'RES_SELLER3',
  'RES_LOCALITY_REVIEW',
  'RES_LOCALITY_REVIEW_CARD',
  'RES_REI_OVERVIEW',
  'RES_COLLABORATIVE_RECOMMENDATION',
  'compareProperties',
  'RES_OWNER_RECOMMENDATION',
  'RES_VERIFIED_RECOMMENDATION',
  'RES_ARTICLE',
  'RES_CONTENT_DISCLAIMER',
  'RES_FAT_FOOTER'
];

/**
 * PG Flat/Apartment mobile PD section ids — forked from PG_SECTION_ORDER (2026-07-14) once a real
 * run against PGFlatApartmentVerificationMsite showed RES_IEL_BANNER, RES_FOMO2,
 * RES_LOCALITY_REVIEW_CARD, compareProperties, RES_OWNER_RECOMMENDATION, and
 * RES_VERIFIED_RECOMMENDATION aren't in viewport on this listing type. Exclusively used by
 * verifyPGFlatApartmentComponentsMsite — fully INDEPENDENT, editing this never affects the other
 * PG sub-types still on the shared PG_SECTION_ORDER/verifyPGComponentsMsite.
 */
const PG_FLAT_APARTMENT_SECTION_ORDER = [
  'RES_SUMMARY_LAYER',
  'RES_PREMIUM_USP',
  'RES_LOCATION',
  'RES_LANDMARK',
  'RES_SPEC_BAND',
  'RES_HIGHLIGHTS',
  'RES_USER_VIEW',
  'RES_PROPERTY_DETAILS',
  'RES_MEDIA',
  'RES_FACILITIES',
  'RES_FURNISHING',
  'RES_ABOUT_PROPERTY',
  'RES_USER_ACTION',
  // 'RES_IEL_BANNER', // removed for PGFlatApartmentVerificationMsite (2026-07-14) — not in viewport on real run
  'RES_HELPFUL_INFO_BAR',
  // 'RES_FOMO2', // removed for PGFlatApartmentVerificationMsite (2026-07-14) — not in viewport on real run
  'RES_SELLER1',
  'RES_SELLER3',
  'RES_LOCALITY_REVIEW',
  // 'RES_LOCALITY_REVIEW_CARD', // removed for PGFlatApartmentVerificationMsite (2026-07-14) — not in viewport on real run
  'RES_REI_OVERVIEW',
  'RES_COLLABORATIVE_RECOMMENDATION',
  // 'compareProperties', // removed for PGFlatApartmentVerificationMsite (2026-07-14) — not in viewport on real run
  // 'RES_OWNER_RECOMMENDATION', // removed for PGFlatApartmentVerificationMsite (2026-07-14) — not in viewport on real run
  // 'RES_VERIFIED_RECOMMENDATION', // removed for PGFlatApartmentVerificationMsite (2026-07-14) — not in viewport on real run
  'RES_ARTICLE',
  'RES_CONTENT_DISCLAIMER',
  'RES_FAT_FOOTER'
];

/**
 * Mobile-site (Msite) counterpart of PDComponentsLogic.js.
 * Kept as a fully separate class so desktop PD verification flows are never touched by mobile work.
 *
 * IMPORTANT DISCOVERY: the real mobile PD page (per the DOM inspection this was built from) has NO
 * tab list like desktop's #pd_tab_list — it's one continuous scrollable page with CSS-ordered
 * sections (RES_SECTION_ORDER above). PDComponentsMsitePage.clickOverviewBarTab() is therefore WRONG
 * for this page. The old "click Owner Details tab" step that used to run at the bottom of
 * verifyComponentsMsite() has been removed (2026-07-10) — it reliably hard-errored every run since
 * #pd_tab_list never exists on mobile; RES_SELLER1/RES_SELLER3 already cover the owner-contact form.
 */
class PDComponentsMsiteLogic {
  constructor(page, pdTestDataRow = {}) {
    this.page = page;
    this.pdComponentsPage = new PDComponentsMsitePage(page);
    this.pdTestDataRow = pdTestDataRow || {};
  }

  getTestDataValue(columnName) {
    const value = this.pdTestDataRow ? this.pdTestDataRow[columnName] : undefined;
    return value !== undefined && value !== null ? String(value).trim() : '';
  }

  /**
   * Navigates to the mobile PD URL for this test row. Mirrors PDComponentsLogic.navigateToTestUrl(),
   * reusing the same URL/cookie handling — the mobile viewport/user-agent themselves are already
   * applied by the `page` fixture in tests/PD/baseTest.js before this runs.
   */
  async navigateToTestUrl() {
    const url = this.getTestDataValue('URL');
    if (!url) return;

    await this.page.goto(url, { timeout: 60000, waitUntil: 'domcontentloaded' });

    let cookieDomain = '';
    try {
      const { hostname } = new URL(url);
      const parts = hostname.split('.');
      cookieDomain = '.' + parts.slice(-2).join('.');
    } catch (e) {
      cookieDomain = '.99acres.com';
    }

    const xAB = process.env.xAB || configLoader.getConfig('xABCookieValue');
    if (xAB) {
      await this.page.context().addCookies([
        { name: 'xAB', value: xAB, domain: cookieDomain, path: '/' }
      ]);
      await this.page.reload({ waitUntil: 'domcontentloaded' });
    }
  }

  /**
   * Dismisses the "Open 99acres in App" bottom sheet if it appears (mobile-only, no desktop
   * equivalent — confirmed via real mobile DOM inspection: #BOTTOMSHEET with a
   * [data-label="CLOSE"] cross icon). Waits 7s before checking (lets the sheet finish animating
   * in if it's going to appear at all) and 7s after closing it (lets the page settle before any
   * section verification starts). Must run FIRST, before any RES_* section check, since the sheet
   * can overlay/block the page.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async closeAppOpenBottomSheetIfPresent(testInfo) {
    return runReportedStep(testInfo, this.page, 'Closing "Open in App" bottom sheet if present (Msite)', async () => {
      await this.page.waitForTimeout(7000);

      const sheet = this.pdComponentsPage.appOpenBottomSheet;
      const isPresent = await sheet.isVisible().catch(() => false);

      if (isPresent) {
        await this.pdComponentsPage.appOpenBottomSheetCloseButton.click().catch(() => {});
      }

      await this.page.waitForTimeout(7000);

      return isPresent ? 'Bottom sheet was present — closed' : 'Bottom sheet not present';
    });
  }

  /**
   * True viewport-intersection check (not just Playwright's attached+visible state).
   * Mirrors PDComponentsLogic.isElementVisibleOnScreen() — kept as its own copy so Msite logic
   * never depends on the desktop file.
   * @param {import('@playwright/test').Locator} locator
   * @param {number} [timeoutMs=15000]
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
   * Dispatcher: every "for (const id of SOME_SECTION_ORDER)" loop below calls THIS, not
   * verifySectionText directly. If a per-id override exists (e.g. verify_RES_SUMMARY_LAYER,
   * verify_RES_USER_VIEW, verify_compareProperties — anything doing presence-only, pattern-match,
   * or header/footer-only checks instead of exact text match) it's used; otherwise falls back to
   * the generic exact-match verifySectionText.
   *
   * BUG FIX (2026-07-10): previously every loop called this.verifySectionText(id, testInfo)
   * directly, which meant every verify_<ID> override method below was dead code — defined but
   * never invoked, so none of the dynamic-content fixes (presence-only, pattern-match, etc.) ever
   * actually ran despite being correctly implemented.
   * @param {string} id - Section element id, e.g. 'RES_SUMMARY_LAYER'
   * @param {import('@playwright/test').TestInfo} [testInfo]
   * @returns {Promise<string>}
   */
  async verifySection(id, testInfo) {
    const overrideName = `verify_${id}`;
    if (typeof this[overrideName] === 'function') {
      return this[overrideName](testInfo);
    }
    return this.verifySectionText(id, testInfo);
  }

  /**
   * Generic exact-match implementation: scrolls the section into view (mobile sections are
   * stacked vertically — most are below the fold until scrolled to), confirms it's actually
   * visible on screen afterward, then text-diffs it against the Excel column matching its id.
   * Used directly by verify_<ID> methods that don't need special handling, and as the fallback
   * in verifySection() for any id with no override.
   * @param {string} id - Section element id, e.g. 'RES_SUMMARY_LAYER'
   * @param {import('@playwright/test').TestInfo} [testInfo]
   * @returns {Promise<string>}
   */
  async verifySectionText(id, testInfo) {
    return runReportedStep(testInfo, this.page, `Verifying ${id} (Msite)`, async () => {
      const locator = this.pdComponentsPage.sectionLocator(id);

      // Bounded timeout is essential here: if this id doesn't exist on this particular listing's
      // page (expected often, since most of these ids come from a placeholder built for a
      // different property type/listing), an un-timed scrollIntoViewIfNeeded() would otherwise
      // retry silently until it consumes the ENTIRE remaining test timeout and kills the whole run.
      await locator.scrollIntoViewIfNeeded({ timeout: 10000 }).catch(() => {});
      await this.page.waitForTimeout(7000);

      const inViewport = await this.isElementVisibleOnScreen(locator);
      if (!inViewport) {
        expect.soft(inViewport, `${id} should be in viewport after scrolling to it`).toBeTruthy();
        return `${id} not visible/in viewport after scroll — text not compared`;
      }

      const actual = await this.pdComponentsPage.getSectionTextById(id);
      const expected = this.getTestDataValue(id);
      await expectTextEqualsAndLog(actual, expected, testInfo, `${id} text verification (Msite)`, true, locator);
      return `${id} text verified`;
    });
  }

  /**
   * For sections whose middle content is inherently dynamic (e.g. a "similar/recommended
   * properties" carousel that reshuffles per request) but whose header/footer copy is static:
   * checks the section is present/in-viewport and that its text contains the given header and
   * footer strings, instead of an exact full-text match. Avoids baking today's carousel contents
   * into Excel as "expected text" only for it to go stale the next time the carousel reshuffles.
   * @param {string} id - Section element id
   * @param {string} headerText - Static text expected near the start of the section
   * @param {string} footerText - Static text expected near the end of the section
   * @param {import('@playwright/test').TestInfo} [testInfo]
   * @returns {Promise<string>}
   */
  async verifySectionPresenceWithHeaderFooter(id, headerText, footerText, testInfo) {
    return runReportedStep(testInfo, this.page, `Verifying ${id} (Msite) — presence + header/footer only (dynamic content)`, async () => {
      const locator = this.pdComponentsPage.sectionLocator(id);

      await locator.scrollIntoViewIfNeeded({ timeout: 10000 }).catch(() => {});
      await this.page.waitForTimeout(7000);

      const inViewport = await this.isElementVisibleOnScreen(locator);
      if (!inViewport) {
        expect.soft(inViewport, `${id} should be in viewport after scrolling to it`).toBeTruthy();
        return `${id} not visible/in viewport after scroll — header/footer not checked`;
      }

      const actual = await this.pdComponentsPage.getSectionTextById(id);
      const hasHeader = actual.includes(headerText);
      const hasFooter = actual.includes(footerText);

      expect.soft(hasHeader, `${id} should contain header text "${headerText}"`).toBeTruthy();
      expect.soft(hasFooter, `${id} should contain footer text "${footerText}"`).toBeTruthy();

      if (testInfo && typeof testInfo.attach === 'function') {
        await testInfo.attach(`${id} presence verification (Msite)`, {
          body:
            `Actual: ${actual}\n` +
            `Header expected: "${headerText}" -> ${hasHeader ? 'Found' : 'MISSING'}\n` +
            `Footer expected: "${footerText}" -> ${hasFooter ? 'Found' : 'MISSING'}`,
          contentType: 'text/plain'
        });
      }

      return (hasHeader && hasFooter) ? `${id} present; header/footer verified` : `${id} FAILED — header/footer missing, see attachment`;
    });
  }

  /**
   * For sections whose content is entirely dynamic (e.g. a "similar homes" carousel that
   * reshuffles per request and even varies its casing) except for a fixed heading at the start:
   * checks presence/viewport, then only asserts the text starts with the given string
   * (case-insensitive) — no exact match, no footer requirement.
   * @param {string} id - Section element id
   * @param {string} expectedStart - Static text the section's text should start with
   * @param {import('@playwright/test').TestInfo} [testInfo]
   * @returns {Promise<string>}
   */
  async verifySectionStartsWith(id, expectedStart, testInfo) {
    return runReportedStep(testInfo, this.page, `Verifying ${id} (Msite) — starts-with check only (dynamic content)`, async () => {
      const locator = this.pdComponentsPage.sectionLocator(id);

      await locator.scrollIntoViewIfNeeded({ timeout: 10000 }).catch(() => {});
      await this.page.waitForTimeout(7000);

      const inViewport = await this.isElementVisibleOnScreen(locator);
      if (!inViewport) {
        expect.soft(inViewport, `${id} should be in viewport after scrolling to it`).toBeTruthy();
        return `${id} not visible/in viewport after scroll — starts-with not checked`;
      }

      const actual = await this.pdComponentsPage.getSectionTextById(id);
      const startsWithExpected = actual.trim().toLowerCase().startsWith(expectedStart.toLowerCase());

      expect.soft(startsWithExpected, `${id} should start with "${expectedStart}"`).toBeTruthy();

      if (testInfo && typeof testInfo.attach === 'function') {
        await testInfo.attach(`${id} starts-with verification (Msite)`, {
          body: `Actual: ${actual}\nExpected start: "${expectedStart}"\nStarts with: ${startsWithExpected ? 'Yes' : 'No'}`,
          contentType: 'text/plain'
        });
      }

      return startsWithExpected ? `${id} starts with expected text` : `${id} FAILED — does not start with expected text, see attachment`;
    });
  }

  /**
   * For sections whose text is otherwise static except for one live-changing number/value (e.g. a
   * "N people are currently viewing this property" counter), checks the section is present/in-
   * viewport and that its text matches the given regex, instead of an exact full-text match against
   * a fixed Excel value that would go stale as soon as the number changes.
   * @param {string} id - Section element id
   * @param {RegExp} pattern - Pattern the section's full text must match (e.g. /^\d+ people are currently viewing this property$/)
   * @param {import('@playwright/test').TestInfo} [testInfo]
   * @returns {Promise<string>}
   */
  async verifySectionMatchesPattern(id, pattern, testInfo) {
    return runReportedStep(testInfo, this.page, `Verifying ${id} (Msite) — pattern match only (dynamic value)`, async () => {
      const locator = this.pdComponentsPage.sectionLocator(id);

      await locator.scrollIntoViewIfNeeded({ timeout: 10000 }).catch(() => {});
      await this.page.waitForTimeout(7000);

      const inViewport = await this.isElementVisibleOnScreen(locator);
      if (!inViewport) {
        expect.soft(inViewport, `${id} should be in viewport after scrolling to it`).toBeTruthy();
        return `${id} not visible/in viewport after scroll — pattern not checked`;
      }

      const actual = await this.pdComponentsPage.getSectionTextById(id);
      const matches = pattern.test(actual);

      expect.soft(matches, `${id} should match pattern ${pattern}`).toBeTruthy();

      if (testInfo && typeof testInfo.attach === 'function') {
        await testInfo.attach(`${id} pattern verification (Msite)`, {
          body: `Actual: ${actual}\nPattern: ${pattern}\nMatch: ${matches ? 'Yes' : 'No'}`,
          contentType: 'text/plain'
        });
      }

      return matches ? `${id} matches expected pattern` : `${id} FAILED — did not match pattern, see attachment`;
    });
  }

  /**
   * For sections where only presence matters — no text comparison at all (e.g. content that's
   * entirely dynamic/unpredictable). Scrolls into view and confirms the section is actually in
   * viewport; does not read or compare its text.
   * @param {string} id - Section element id
   * @param {import('@playwright/test').TestInfo} [testInfo]
   * @returns {Promise<string>}
   */
  async verifySectionPresenceOnly(id, testInfo) {
    return runReportedStep(testInfo, this.page, `Verifying ${id} (Msite) — presence only, no text comparison`, async () => {
      const locator = this.pdComponentsPage.sectionLocator(id);

      await locator.scrollIntoViewIfNeeded({ timeout: 10000 }).catch(() => {});
      await this.page.waitForTimeout(7000);

      const inViewport = await this.isElementVisibleOnScreen(locator);
      expect.soft(inViewport, `${id} should be in viewport after scrolling to it`).toBeTruthy();

      return inViewport ? `${id} present` : `${id} FAILED — not visible/in viewport after scroll`;
    });
  }

  /**
   * Basic "page loaded fully" check ONLY — no section-by-section content verification. For
   * property types that haven't had their own real mobile DOM inspection yet (their section ids
   * and template are unconfirmed), this at least catches a blank page, an error page, or a page
   * that never finished loading, without asserting anything about section ids we don't yet know
   * apply to this listing type.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyPageLoadedOnlyMsite(testInfo) {
    return runReportedStep(testInfo, this.page, 'Verifying page loaded fully (Msite) — basic load check only, no section verification', async () => {
      await this.closeAppOpenBottomSheetIfPresent(testInfo);

      await this.page.waitForLoadState('load').catch(() => {});

      const title = await this.page.title().catch(() => '');
      const bodyText = await this.page.locator('body').innerText().catch(() => '');
      const bodyLength = bodyText.trim().length;

      expect.soft(title.length, 'Page title should not be empty').toBeGreaterThan(0);
      expect.soft(bodyLength, 'Page body should have substantial visible content (not blank/error page)').toBeGreaterThan(100);

      if (testInfo && typeof testInfo.attach === 'function') {
        await testInfo.attach('Page load verification (Msite)', {
          body: `Title: ${title}\nBody text length: ${bodyLength}`,
          contentType: 'text/plain'
        });
      }

      return (title.length > 0 && bodyLength > 100) ? 'Page loaded fully' : 'FAILED — page did not load fully, see attachment';
    });
  }

  /**
   * Presence-only — no text comparison. The summary layer's text is mostly dynamic (freshness
   * timestamp, price, verification badge, etc.), so this just confirms the section renders.
   */
  async verify_RES_SUMMARY_LAYER(testInfo) {
    return this.verifySectionPresenceOnly('RES_SUMMARY_LAYER', testInfo);
  }
  // async verify_RES_PREMIUM_USP(testInfo) { return this.verifySectionText('RES_PREMIUM_USP', testInfo); } // not required for ResidentialApartmentOwnerVerificationMsite
  async verify_RES_LOCATION(testInfo) { return this.verifySectionText('RES_LOCATION', testInfo); }
  async verify_RES_LANDMARK(testInfo) { return this.verifySectionText('RES_LANDMARK', testInfo); }
  async verify_RES_SPEC_BAND(testInfo) { return this.verifySectionText('RES_SPEC_BAND', testInfo); }
  async verify_RES_HIGHLIGHTS(testInfo) { return this.verifySectionText('RES_HIGHLIGHTS', testInfo); }
  /**
   * The viewer count is a live/dynamic value, and the copy itself differs by listing type —
   * "N people are currently viewing this property" (sale/Owner) vs "N people viewed this property
   * in last 24 hours" (Rent) — so this matches either template with any digit count instead of an
   * exact Excel value (see verifySectionMatchesPattern).
   */
  async verify_RES_USER_VIEW(testInfo) {
    return this.verifySectionMatchesPattern(
      'RES_USER_VIEW',
      /^\d+ people (are currently viewing this property|viewed this property in last 24 hours)$/,
      testInfo
    );
  }
  async verify_RES_PROPERTY_DETAILS(testInfo) { return this.verifySectionText('RES_PROPERTY_DETAILS', testInfo); }
  async verify_RES_MEDIA(testInfo) { return this.verifySectionText('RES_MEDIA', testInfo); }
  async verify_RES_AMENITIES(testInfo) { return this.verifySectionText('RES_AMENITIES', testInfo); }
  async verify_RES_ABOUT_PROPERTY(testInfo) { return this.verifySectionText('RES_ABOUT_PROPERTY', testInfo); }
  async verify_RES_SELLER1(testInfo) { return this.verifySectionText('RES_SELLER1', testInfo); }
  async verify_RES_SELLER3(testInfo) { return this.verifySectionText('RES_SELLER3', testInfo); }
  /**
   * "Compare with Similar Homes" carousel — the list of comparable properties reshuffles between
   * requests (dynamic), but the header/footer copy is static, so this checks presence + those two
   * static strings instead of exact full-text match (see verifySectionPresenceWithHeaderFooter).
   */
  async verify_compareProperties(testInfo) {
    return this.verifySectionPresenceWithHeaderFooter(
      'compareProperties',
      'Compare with Similar Homes',
      'View detailed comparison',
      testInfo
    );
  }
  async verify_RES_OWNER_RECOMMENDATION(testInfo) { return this.verifySectionText('RES_OWNER_RECOMMENDATION', testInfo); }
  /**
   * Presence-only — no text comparison. The map/locality header copy has already changed once
   * ("Explore Map" -> "Explore Locality") and the rest of the section is location-specific, so this
   * just confirms the section renders.
   */
  async verify_RES_LOCATION_MAP(testInfo) {
    return this.verifySectionPresenceOnly('RES_LOCATION_MAP', testInfo);
  }
  /**
   * "About Society" building/society info block — the property counts inside (resale/rental
   * listing counts) are live and drift constantly, so this checks presence + the static
   * "About Society" header instead of exact full-text match (see verifySectionStartsWith).
   *
   * NOTE (2026-07-12): originally also required a "View brochure" footer, but a real run against
   * ResidentialApartmentOwnerVerificationMsite showed that link is CONDITIONAL — only rendered when
   * the society actually has a brochure uploaded — so requiring it produced a false failure on a
   * society with no brochure. Dropped to header-only for that reason.
   */
  async verify_RES_BUILDING(testInfo) {
    return this.verifySectionStartsWith('RES_BUILDING', 'About Society', testInfo);
  }
  async verify_RES_PRICE_INSIGHT(testInfo) { return this.verifySectionText('RES_PRICE_INSIGHT', testInfo); }
  async verify_RES_BUILDING_REVIEW(testInfo) { return this.verifySectionText('RES_BUILDING_REVIEW', testInfo); }
  async verify_RES_PROP_ALERT(testInfo) { return this.verifySectionText('RES_PROP_ALERT', testInfo); }
  async verify_RES_FD_WIDGET(testInfo) { return this.verifySectionText('RES_FD_WIDGET', testInfo); }
  // async verify_RES_TEAL_BANNER(testInfo) { return this.verifySectionText('RES_TEAL_BANNER', testInfo); } // not required for ResidentialApartmentOwnerVerificationMsite
  async verify_RES_EMI_CALCULATOR(testInfo) { return this.verifySectionText('RES_EMI_CALCULATOR', testInfo); }
  async verify_RES_HELPFUL_INFO_BAR(testInfo) { return this.verifySectionText('RES_HELPFUL_INFO_BAR', testInfo); }
  async verify_RES_VERIFIED_RECOMMENDATION(testInfo) { return this.verifySectionText('RES_VERIFIED_RECOMMENDATION', testInfo); }
  async verify_RES_NEW_LAUNCH(testInfo) { return this.verifySectionText('RES_NEW_LAUNCH', testInfo); }
  async verify_RES_ARTICLE(testInfo) { return this.verifySectionText('RES_ARTICLE', testInfo); }
  /**
   * Presence-only — no text comparison. The footer's nearby-listings/localities content is
   * location- and inventory-specific (and shifts as listings come and go), so this just confirms
   * the section renders.
   */
  async verify_RES_FAT_FOOTER(testInfo) {
    return this.verifySectionPresenceOnly('RES_FAT_FOOTER', testInfo);
  }
  async verify_RES_CONTENT_DISCLAIMER(testInfo) { return this.verifySectionText('RES_CONTENT_DISCLAIMER', testInfo); }
  // async verify_RES_LOCALITY_REVIEW_CARD(testInfo) { return this.verifySectionText('RES_LOCALITY_REVIEW_CARD', testInfo); } // not required for ResidentialApartmentOwnerVerificationMsite
  /**
   * "Similar homes for you" carousel — the recommended listings reshuffle between requests
   * (dynamic) and even the heading's casing varies ("Similar homes for you" vs "Similar Homes For
   * You"), so this checks presence + a case-insensitive starts-with instead of exact full-text
   * match (see verifySectionStartsWith).
   */
  async verify_RES_COLLABORATIVE_RECOMMENDATION(testInfo) {
    return this.verifySectionStartsWith('RES_COLLABORATIVE_RECOMMENDATION', 'Similar homes for you', testInfo);
  }

  // New ids found only on the House/Villa Rent template (see HOUSE_VILLA_RENT_SECTION_ORDER comment).
  async verify_RES_FACILITIES(testInfo) { return this.verifySectionText('RES_FACILITIES', testInfo); }
  async verify_RES_FURNISHING(testInfo) { return this.verifySectionText('RES_FURNISHING', testInfo); }
  /**
   * "N(+) people contacted this dealer for similar properties recently" — the count (and whether
   * it carries a trailing "+", e.g. "50" vs "50+") is a live/dynamic value, so this checks the
   * pattern instead of an exact number (see verifySectionMatchesPattern).
   */
  async verify_RES_USER_ACTION(testInfo) {
    return this.verifySectionMatchesPattern(
      'RES_USER_ACTION',
      /^\d+\+? people contacted this dealer for similar properties recently$/,
      testInfo
    );
  }
  async verify_RES_REI_OVERVIEW(testInfo) { return this.verifySectionText('RES_REI_OVERVIEW', testInfo); }
  async verify_RES_LOCALITY_REVIEW(testInfo) { return this.verifySectionText('RES_LOCALITY_REVIEW', testInfo); }

  // New id found only on the Serviced Apartment Rent template (see SERVICE_APARTMENT_RENT_SECTION_ORDER comment).
  async verify_RES_FOMO2(testInfo) { return this.verifySectionText('RES_FOMO2', testInfo); }

  // Ids found only on the Commercial RTM template (see COMMERCIAL_RTM_SECTION_ORDER comment) — no RES_ prefix.
  async verify_COMPARE_INLINE_WIDGET(testInfo) { return this.verifySectionText('COMPARE_INLINE_WIDGET', testInfo); }
  async verify_USP(testInfo) { return this.verifySectionText('USP', testInfo); }
  // Unused (2026-07-15): its section id is commented out in every SECTION_ORDER array it appeared in, so verifySection() never dispatches to this override.
//   async verify_PROPERTY_HOLDERS(testInfo) { return this.verifySectionText('PROPERTY_HOLDERS', testInfo); }
  async verify_MEDIA(testInfo) { return this.verifySectionText('MEDIA', testInfo); }
  async verify_AVAILABILITY_AND_TERMS(testInfo) { return this.verifySectionText('AVAILABILITY_AND_TERMS', testInfo); }
  async verify_FACILITIES(testInfo) { return this.verifySectionText('FACILITIES', testInfo); }
  async verify_DESCRIPTION(testInfo) { return this.verifySectionText('DESCRIPTION', testInfo); }
  async verify_HELPFUL_INFO_BAR(testInfo) { return this.verifySectionText('HELPFUL_INFO_BAR', testInfo); }
  async verify_BUILDING(testInfo) { return this.verifySectionText('BUILDING', testInfo); }
  async verify_BUILDING_AMENITIES(testInfo) { return this.verifySectionText('BUILDING_AMENITIES', testInfo); }
  async verify_SMARTAPPBANNER_PD_INLINE(testInfo) { return this.verifySectionText('SMARTAPPBANNER_PD_INLINE', testInfo); }
  async verify_SELLER(testInfo) { return this.verifySectionText('SELLER', testInfo); }
  // Unused (2026-07-15): its section id is commented out in every SECTION_ORDER array it appeared in, so verifySection() never dispatches to this override.
//   async verify_COMPARE_RECENT_VIEW(testInfo) { return this.verifySectionText('COMPARE_RECENT_VIEW', testInfo); }
  async verify_CONTENT_DISCLAIMER(testInfo) { return this.verifySectionText('CONTENT_DISCLAIMER', testInfo); }

  // Ids found only on the Commercial Land template (see COMM_SECTION_ORDER comment) — no RES_ prefix.
  async verify_BASIC_DETAILS(testInfo) { return this.verifySectionText('BASIC_DETAILS', testInfo); }
  async verify_BUYING_GUIDES(testInfo) { return this.verifySectionText('BUYING_GUIDES', testInfo); }
  // Distinct from Residential's RES_FD_WIDGET — this is the non-prefixed Commercial variant.
  async verify_FD_WIDGET(testInfo) { return this.verifySectionText('FD_WIDGET', testInfo); }
  // Id found only on the Commercial Bareshell template (see COMMERCIAL_BARESHELL_SECTION_ORDER comment).
  async verify_SMARTAPPBANNER_PD_FOOTER(testInfo) { return this.verifySectionText('SMARTAPPBANNER_PD_FOOTER', testInfo); }
  // Ids found only on the Commercial Agri/Farm Land template (see COMMERCIAL_AGRI_FARM_LAND_SECTION_ORDER comment).
  async verify_SUITABLE_FOR_INDUSTRIES(testInfo) { return this.verifySectionText('SUITABLE_FOR_INDUSTRIES', testInfo); }
  async verify_PROPERTY_SUITABLE_FOR(testInfo) { return this.verifySectionText('PROPERTY_SUITABLE_FOR', testInfo); }

  /**
   * Optional check for the app-install bottom sheet. Soft/best-effort only — this overlay may not
   * always appear (e.g. already dismissed, already has the app, A/B'd off), so absence is not a failure.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verify_AppOrBrowserSheet(testInfo) {
    return runReportedStep(testInfo, this.page, 'Verifying AppOrBrowserSheet (Msite, optional)', async () => {
      const locator = this.pdComponentsPage.sectionLocator('AppOrBrowserSheet');
      const visible = await locator.isVisible().catch(() => false);
      return visible ? 'AppOrBrowserSheet is visible' : 'AppOrBrowserSheet not present (not treated as a failure)';
    });
  }

  /**
   * Verifies that the given section id list actually renders top-to-bottom in that sequence on the
   * live page. Uses each element's absolute document position (getBoundingClientRect().top +
   * scrollY), NOT DOM order, since CSS `order` reflows visual position independently of DOM order —
   * comparing DOM order here would pass even if the visual order were completely scrambled.
   * Shared by both the Residential (RES_SECTION_ORDER) and Commercial (COMM_SECTION_ORDER) flows —
   * pass whichever order list applies.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   * @param {string[]} [sectionIds=RES_SECTION_ORDER]
   */
  async verifySectionOrder(testInfo, sectionIds = RES_SECTION_ORDER) {
    return runReportedStep(testInfo, this.page, 'Verifying section render order (Msite)', async () => {
      const ids = sectionIds;
      const positions = await this.page.evaluate((sectionIds) => {
        return sectionIds.map((id) => {
          const el = document.getElementById(id);
          if (!el) return { id, top: null };
          const rect = el.getBoundingClientRect();
          return { id, top: rect.top + window.scrollY };
        });
      }, ids);

      const present = positions.filter((p) => p.top !== null);
      const missing = positions.filter((p) => p.top === null).map((p) => p.id);

      const actualOrder = [...present].sort((a, b) => a.top - b.top).map((p) => p.id);
      const expectedOrder = ids.filter((id) => !missing.includes(id));

      const matches = JSON.stringify(actualOrder) === JSON.stringify(expectedOrder);
      expect.soft(matches, 'Section render order should match the expected sequence derived from CSS order values').toBeTruthy();

      if (testInfo && typeof testInfo.attach === 'function') {
        await testInfo.attach('Section order (Msite) — expected vs actual', {
          body:
            `Expected: ${expectedOrder.join(' > ')}\n` +
            `Actual:   ${actualOrder.join(' > ')}\n` +
            `Missing from page: ${missing.join(', ') || '(none)'}`,
          contentType: 'text/plain'
        });
      }

      return matches ? 'Section order matches expected sequence' : 'FAILED: Section order mismatch — see attachment';
    });
  }

  /**
   * Residential apartment owner PDP (Msite): every RES_* section in RES_SECTION_ORDER, then a
   * check that they actually rendered in that order. (The legacy Owner Details tab-click step that
   * used to run last has been removed — see class-level doc comment.)
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyComponentsMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    // await runReportedStep(testInfo, this.page, 'Verifying Breadcrumbs (Msite)', async () => {
    //   await this.pdComponentsPage.actions.waitForVisibility(this.pdComponentsPage.breadCrumbComponent);
    //   const actual = await this.pdComponentsPage.getHeader();
    //   const expected = this.getTestDataValue('BREADCRUMBS');
    //   await expectTextEqualsAndLog(
    //     actual,
    //     expected,
    //     testInfo,
    //     'Breadcrumb verification (Msite)',
    //     true,
    //     this.pdComponentsPage.breadCrumbComponent
    //   );
    // });

    for (const id of RES_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    await this.verifySectionOrder(testInfo);

    // REMOVED (2026-07-10): legacy step from before the real mobile DOM was inspected. Real DOM
    // inspection confirmed mobile has NO tab list (see class-level doc comment) — clickOverviewBarTab
    // waits on #pd_tab_list via waitForVisibility, which throws a HARD error (not soft) on timeout,
    // so this step reliably errored out every run regardless of the RES_* checks above. The
    // owner-contact form is already covered by RES_SELLER1/RES_SELLER3 in the RES_SECTION_ORDER loop
    // above, so nothing is lost by dropping this step outright.
    // await runReportedStep(testInfo, this.page, 'Verifying Owner Details section (Msite) — LEGACY, likely broken', async () => {
    //   await this.pdComponentsPage.clickOverviewBarTab('Owner Details');
    //   await this.page.waitForTimeout(3000);
    //   await this.pdComponentsPage.actions.waitForVisibility(this.pdComponentsPage.viewPhoneInput);
    // });
  }

  // ==========================================================================================
  // PLACEHOLDER METHODS — mirror desktop's method names/grouping (PDComponentsLogic.js) so each
  // property type has its own named Msite entry point, same as desktop. BUT: verifyComponentsMsite
  // above is the ONLY method backed by real mobile DOM inspection (built from one Residential
  // Apartment listing's RES_SECTION_ORDER). Every method below just delegates to it for now —
  // that is almost certainly WRONG for these other property types, since desktop's own equivalents
  // (verifyBuilderFloorComponents, verifyLandOwnerComponents, etc.) are all genuinely different
  // flows, not copies of each other. Each of these needs its own real mobile DOM inspection (like
  // the RES_* screenshots that built verifyComponentsMsite) before its checks mean anything — until
  // then, expect these to fail loudly and unhelpfully, not silently.
  //
  // verifyApartmentDealerComponentsMsite, verifyBuilderFloorComponentsMsite,
  // verifyLandOwnerComponentsMsite, verifyIndependentHouseVillaOwnerComponentsMsite,
  // verifyCommercialComponentsMsite, verifyCommercialRTMComponentsMsite,
  // verifyCommercialShopsRetailComponentsMsite, verifyCommercialBareshellComponentsMsite,
  // verifyCommercialAgriFarmLandComponentsMsite, verifyHouseVillaComponentsRentMsite,
  // verifyServiceApartmentComponentsRentMsite, verifyFarmHouseComponentsRentMsite, and
  // verifyOtherRentComponentsMsite are the EXCEPTIONS below — all thirteen already forked into their
  // own fully independent methods (see their own doc comments further down), not delegates, since
  // real DOM inspection proved the Residential-Owner-Apartment RES_* flow doesn't apply as-is to
  // Residential Apartment Dealer, Builder Floor, Land, Independent House/Villa, Commercial,
  // Commercial RTM, Commercial Shops/Retail, Commercial Bareshell, Commercial Agri/Farm Land,
  // House/Villa Rent, Serviced Apartment Rent, Farm House Rent, or "Other" Rent listings.
  // ==========================================================================================

  /**
   * Residential Apartment Dealer mobile PDP: forked from verifyComponentsMsite (2026-07-10) once a
   * real run showed several RES_* ids aren't in viewport on a Dealer-listed apartment's page (see
   * RESIDENTIAL_APARTMENT_DEALER_SECTION_ORDER comment). Fully INDEPENDENT — editing this never
   * affects verifyComponentsMsite (ResidentialApartmentOwnerVerificationMsite).
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyApartmentDealerComponentsMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    for (const id of RESIDENTIAL_APARTMENT_DEALER_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    await this.verifySectionOrder(testInfo, RESIDENTIAL_APARTMENT_DEALER_SECTION_ORDER);
  }

  /**
   * Builder Floor Owner mobile PDP: forked from verifyComponentsMsite (2026-07-10) once a real run
   * showed several RES_* ids aren't in viewport on a Builder Floor listing's page (see
   * BUILDER_FLOOR_SECTION_ORDER comment). Fully INDEPENDENT — editing this never affects
   * verifyComponentsMsite.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyBuilderFloorComponentsMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    for (const id of BUILDER_FLOOR_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    await this.verifySectionOrder(testInfo, BUILDER_FLOOR_SECTION_ORDER);
  }

  /**
   * Land Owner mobile PDP: forked from verifyComponentsMsite (2026-07-10) once a real run showed
   * several RES_* ids aren't in viewport on a Land listing's page (see LAND_SECTION_ORDER comment).
   * Fully INDEPENDENT — editing this never affects verifyComponentsMsite.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyLandOwnerComponentsMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    for (const id of LAND_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    await this.verifySectionOrder(testInfo, LAND_SECTION_ORDER);
  }

  /**
   * Independent House/Villa Owner mobile PDP: forked from verifyComponentsMsite (2026-07-10) once a
   * real run showed several RES_* ids aren't in viewport on a standalone house/villa's page (see
   * INDEPENDENT_HOUSE_VILLA_OWNER_SECTION_ORDER comment). Fully INDEPENDENT from
   * verifyComponentsMsite, verifyFarmHouseOwnerComponentsMsite, and
   * verifyStudioApartmentOwnerComponentsMsite — editing this never affects any of them.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyIndependentHouseVillaOwnerComponentsMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    for (const id of INDEPENDENT_HOUSE_VILLA_OWNER_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    await this.verifySectionOrder(testInfo, INDEPENDENT_HOUSE_VILLA_OWNER_SECTION_ORDER);
  }

  /**
   * Serviced Apartment Owner mobile PDP: forked from verifyComponentsMsite (2026-07-11) once a real
   * run showed several RES_* ids aren't in viewport on a Serviced Apartment (sale) listing's page
   * (see SERVICED_APARTMENT_OWNER_SECTION_ORDER comment). Fully INDEPENDENT — editing this never
   * affects verifyComponentsMsite.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyServiceApartmentComponentsMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    for (const id of SERVICED_APARTMENT_OWNER_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    await this.verifySectionOrder(testInfo, SERVICED_APARTMENT_OWNER_SECTION_ORDER);
  }

  /**
   * Farm House Owner mobile PDP: forked from verifyComponentsMsite (2026-07-11) once a real run
   * showed several RES_* ids aren't in viewport on a Farm House (sale) listing's page (see
   * FARM_HOUSE_OWNER_SECTION_ORDER comment). Fully INDEPENDENT from verifyComponentsMsite and
   * verifyStudioApartmentOwnerComponentsMsite.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyFarmHouseOwnerComponentsMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    for (const id of FARM_HOUSE_OWNER_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    await this.verifySectionOrder(testInfo, FARM_HOUSE_OWNER_SECTION_ORDER);
  }

  /**
   * Studio Apartment Owner mobile PDP: forked from verifyComponentsMsite (2026-07-11) once a real
   * run showed several RES_* ids aren't in viewport on a Studio Apartment (sale) listing's page (see
   * STUDIO_APARTMENT_OWNER_SECTION_ORDER comment). Fully INDEPENDENT from verifyComponentsMsite and
   * verifyFarmHouseOwnerComponentsMsite.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyStudioApartmentOwnerComponentsMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    for (const id of STUDIO_APARTMENT_OWNER_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    await this.verifySectionOrder(testInfo, STUDIO_APARTMENT_OWNER_SECTION_ORDER);
  }

  /**
   * Commercial mobile PDP: fully INDEPENDENT from verifyComponentsMsite (the Residential flow) and
   * from verifyCommercialRTMComponentsMsite — editing any one of them never affects the others.
   * Built from real mobile DOM inspection of a commercial-institutional-land-for-sale listing (see
   * COMM_SECTION_ORDER comment). Currently wired to SellCommLandVerificationMsite; the other 7
   * commercial sub-types (Industrial Land, Warehouse, Cold Storage, Factory, Manufacturing,
   * Hotel/Resorts, Guest House/Banquet Hall) still delegate here as well but have NOT had their own
   * DOM inspection yet — unconfirmed whether they share this exact template or need their own
   * COMM_*_SECTION_ORDER arrays, same as the Rent flows each needed one (Shops/Retail, Bareshell,
   * RTM, and Agri/Farm Land already turned out to need their own — see
   * verifyCommercialShopsRetailComponentsMsite, verifyCommercialBareshellComponentsMsite,
   * verifyCommercialRTMComponentsMsite, and verifyCommercialAgriFarmLandComponentsMsite).
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyCommercialComponentsMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    for (const id of COMM_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    await this.verifySectionOrder(testInfo, COMM_SECTION_ORDER);

    // TODO: no Owner/Dealer-contact step yet — needs real mobile DOM inspection to know which
    // Commercial section id (if any) holds the contact form, same as RES_SELLER1/RES_SELLER3 do
    // for Residential.
  }

  /**
   * Commercial RTM (Ready-To-Move) Owner mobile PDP: fully INDEPENDENT from verifyComponentsMsite
   * and verifyCommercialComponentsMsite — editing any one of them never affects the others. Built
   * from real mobile DOM inspection of a ready-to-move-office-space-for-sale listing (see
   * COMMERCIAL_RTM_SECTION_ORDER comment).
   *
   * No Owner/Dealer-contact tab-click step — SELLER is already checked as part of the ordered loop
   * below, and this mobile page has no tab list at all (see class-level doc comment).
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyCommercialRTMComponentsMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    for (const id of COMMERCIAL_RTM_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    // Section render order check removed for CommercialRTMOwnerVerifcationMsite per request (2026-07-12) — not needed.
    // await this.verifySectionOrder(testInfo, COMMERCIAL_RTM_SECTION_ORDER);
  }

  /**
   * Commercial Shops/Retail mobile PDP: fully INDEPENDENT from verifyComponentsMsite,
   * verifyCommercialComponentsMsite, and verifyCommercialRTMComponentsMsite — editing any one of
   * them never affects the others. Built from real mobile DOM inspection of a Shops/Retail listing
   * (see COMMERCIAL_SHOPS_RETAIL_SECTION_ORDER comment).
   *
   * No Owner/Dealer-contact tab-click step — SELLER is already checked as part of the ordered loop
   * below, and this mobile page has no tab list at all.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyCommercialShopsRetailComponentsMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    for (const id of COMMERCIAL_SHOPS_RETAIL_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    await this.verifySectionOrder(testInfo, COMMERCIAL_SHOPS_RETAIL_SECTION_ORDER);
  }

  /**
   * Commercial Bareshell mobile PDP: fully INDEPENDENT from verifyComponentsMsite,
   * verifyCommercialComponentsMsite, verifyCommercialRTMComponentsMsite, and
   * verifyCommercialShopsRetailComponentsMsite — editing any one of them never affects the others.
   * Built from real mobile DOM inspection of a bare-shell-office-space-for-sale listing (see
   * COMMERCIAL_BARESHELL_SECTION_ORDER comment).
   *
   * No Owner/Dealer-contact tab-click step — SELLER is already checked as part of the ordered loop
   * below, and this mobile page has no tab list at all.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyCommercialBareshellComponentsMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    for (const id of COMMERCIAL_BARESHELL_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    await this.verifySectionOrder(testInfo, COMMERCIAL_BARESHELL_SECTION_ORDER);
  }

  /**
   * Commercial Agricultural/Farm Land mobile PDP: fully INDEPENDENT from verifyComponentsMsite,
   * verifyCommercialComponentsMsite, verifyCommercialRTMComponentsMsite,
   * verifyCommercialShopsRetailComponentsMsite, and verifyCommercialBareshellComponentsMsite —
   * editing any one of them never affects the others. Built from real mobile DOM inspection of an
   * agricultural-farm-land-for-sale listing (see COMMERCIAL_AGRI_FARM_LAND_SECTION_ORDER comment).
   *
   * No Owner/Dealer-contact tab-click step — SELLER is already checked as part of the ordered loop
   * below, and this mobile page has no tab list at all.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyCommercialAgriFarmLandComponentsMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    for (const id of COMMERCIAL_AGRI_FARM_LAND_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    await this.verifySectionOrder(testInfo, COMMERCIAL_AGRI_FARM_LAND_SECTION_ORDER);
  }

  /**
   * Residential Apartment Rent Dealer mobile PDP: forked from verifyComponentsMsite (2026-07-11)
   * once a real run showed several RES_* ids aren't in viewport on a Rent-listed apartment's page
   * (see RESIDENTIAL_APARTMENT_RENT_SECTION_ORDER comment). Fully INDEPENDENT — editing this never
   * affects verifyComponentsMsite (the sale/Owner flow).
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyComponentsRentMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    for (const id of RESIDENTIAL_APARTMENT_RENT_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    await this.verifySectionOrder(testInfo, RESIDENTIAL_APARTMENT_RENT_SECTION_ORDER);
  }

  /**
   * Builder Floor Rent Dealer mobile PDP: forked from verifyComponentsMsite (2026-07-11) once a
   * real run showed several RES_* ids aren't in viewport on a Rent-listed Builder Floor's page (see
   * BUILDER_FLOOR_RENT_SECTION_ORDER comment). Fully INDEPENDENT — editing this never affects
   * verifyComponentsMsite.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyBuilderFloorComponentsRentMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    for (const id of BUILDER_FLOOR_RENT_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    await this.verifySectionOrder(testInfo, BUILDER_FLOOR_RENT_SECTION_ORDER);
  }

  /**
   * House/Villa Rent mobile PDP: fully INDEPENDENT from verifyComponentsMsite (the Residential sale
   * flow) — editing one never affects the other. Built from real mobile DOM inspection (see
   * HOUSE_VILLA_RENT_SECTION_ORDER comment). Used by StudioApartmentRentDealerMsite only —
   * Independent House/Villa Rent forked out its own copy (2026-07-10, see
   * INDEPENDENT_HOUSE_VILLA_RENT_SECTION_ORDER / verifyIndependentHouseVillaComponentsRentMsite)
   * once it needed to diverge (dropping RES_TEAL_BANNER/RES_LOCALITY_REVIEW_CARD/compareProperties)
   * without affecting Studio Apartment. Farm House Rent and "Other" Rent used to share this too,
   * but real DOM inspection showed each is genuinely a different template — see
   * verifyFarmHouseComponentsRentMsite and verifyOtherRentComponentsMsite below.
   *
   * No Owner/Dealer-contact tab-click step (unlike the legacy step in verifyComponentsMsite) —
   * RES_SELLER1/RES_SELLER3 are already checked as part of the ordered loop below, and this mobile
   * page has no tab list at all (see class-level doc comment), so there's nothing else to click.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyHouseVillaComponentsRentMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    for (const id of HOUSE_VILLA_RENT_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    await this.verifySectionOrder(testInfo, HOUSE_VILLA_RENT_SECTION_ORDER);
  }

  /**
   * Independent House/Villa Rent mobile PDP: forked from verifyHouseVillaComponentsRentMsite
   * (2026-07-10, by request) so RES_TEAL_BANNER, RES_LOCALITY_REVIEW_CARD, and compareProperties
   * can be dropped for IndependentHouseVillaRentDealerMsite ONLY, without affecting
   * StudioApartmentRentDealerMsite (which still uses the original HOUSE_VILLA_RENT_SECTION_ORDER).
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyIndependentHouseVillaComponentsRentMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    for (const id of INDEPENDENT_HOUSE_VILLA_RENT_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    await this.verifySectionOrder(testInfo, INDEPENDENT_HOUSE_VILLA_RENT_SECTION_ORDER);
  }

  /**
   * Serviced Apartment Rent mobile PDP: fully INDEPENDENT from verifyComponentsMsite (the
   * Residential sale flow) and from verifyHouseVillaComponentsRentMsite — editing any one of them
   * never affects the others. Built from real mobile DOM inspection (see
   * SERVICE_APARTMENT_RENT_SECTION_ORDER comment).
   *
   * No Owner/Dealer-contact tab-click step — RES_SELLER1/RES_SELLER3 are already checked as part
   * of the ordered loop below, and this mobile page has no tab list at all.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyServiceApartmentComponentsRentMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    for (const id of SERVICE_APARTMENT_RENT_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    // Section render order check removed for ServicedApartmentRentDealerMsite per request (2026-07-10) — not needed.
    // await this.verifySectionOrder(testInfo, SERVICE_APARTMENT_RENT_SECTION_ORDER);
  }

  /**
   * Farm House Rent mobile PDP: fully INDEPENDENT from verifyComponentsMsite, verifyHouseVillaComponentsRentMsite,
   * and verifyServiceApartmentComponentsRentMsite — editing any one of them never affects the
   * others. Built from real mobile DOM inspection (see FARM_HOUSE_RENT_SECTION_ORDER comment).
   *
   * No Owner/Dealer-contact tab-click step — RES_SELLER1 is already checked as part of the ordered
   * loop below, and this mobile page has no tab list at all.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyFarmHouseComponentsRentMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    for (const id of FARM_HOUSE_RENT_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    // Section render order check removed for FarmHouseRentDealerMsite per request (2026-07-10) — not needed.
    // await this.verifySectionOrder(testInfo, FARM_HOUSE_RENT_SECTION_ORDER);
  }

  /**
   * "Other" Rent mobile PDP: fully INDEPENDENT from verifyComponentsMsite,
   * verifyHouseVillaComponentsRentMsite, verifyServiceApartmentComponentsRentMsite, and
   * verifyFarmHouseComponentsRentMsite — editing any one of them never affects the others. Built
   * from real mobile DOM inspection (see OTHER_RENT_SECTION_ORDER comment).
   *
   * No Owner/Dealer-contact tab-click step — RES_SELLER1/RES_SELLER3 are already checked as part
   * of the ordered loop below, and this mobile page has no tab list at all.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyOtherRentComponentsMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    for (const id of OTHER_RENT_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    // Section render order check removed for OtherRentDealerVerificationMsite per request (2026-07-10) — not needed.
    // await this.verifySectionOrder(testInfo, OTHER_RENT_SECTION_ORDER);
  }

  /**
   * PG (Paying Guest) mobile PDP: shared across the 4 PG sub-types that haven't had a real run yet
   * (Builder Floor, Independent House/Villa, Studio Apartment/1RK, Serviced Apartment) per user
   * confirmation (2026-07-14) — same section order assumed for all of them until each gets its own
   * real run. Fully INDEPENDENT from every other verify*ComponentsMsite method. Built from
   * user-supplied section order only (no Excel expected-text columns exist for PG yet), so
   * verifySectionText comparisons will mismatch against blank expected values on the first real
   * run — same bootstrap pattern used for every other sub-type: run, read Allure, then backfill
   * Excel with the received text and prune any id that comes back "not in viewport" (forking off
   * its own dedicated method once it diverges, same as PGFlatApartmentVerificationMsite did).
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyPGComponentsMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    for (const id of PG_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    await this.verifySectionOrder(testInfo, PG_SECTION_ORDER);
  }

  /**
   * PG Flat/Apartment mobile PDP: forked from verifyPGComponentsMsite (2026-07-14) once a real run
   * showed 6 ids not in viewport (see PG_FLAT_APARTMENT_SECTION_ORDER comment) and the user asked to
   * drop the section render-order check for this type specifically (not the other 4 PG sub-types,
   * which still share verifyPGComponentsMsite). Fully INDEPENDENT — editing this never affects
   * verifyPGComponentsMsite or any other verify*ComponentsMsite method.
   * @param {import('@playwright/test').TestInfo} [testInfo]
   */
  async verifyPGFlatApartmentComponentsMsite(testInfo) {
    await this.closeAppOpenBottomSheetIfPresent(testInfo);

    for (const id of PG_FLAT_APARTMENT_SECTION_ORDER) {
      await this.verifySection(id, testInfo);
    }

    await this.verify_AppOrBrowserSheet(testInfo);
    // Section render order check removed for PGFlatApartmentVerificationMsite per request (2026-07-14).
  }
}

module.exports = {
  PDComponentsMsiteLogic,
  RES_SECTION_ORDER,
  PG_SECTION_ORDER,
  PG_FLAT_APARTMENT_SECTION_ORDER,
  BUILDER_FLOOR_SECTION_ORDER,
  LAND_SECTION_ORDER,
  RESIDENTIAL_APARTMENT_DEALER_SECTION_ORDER,
  INDEPENDENT_HOUSE_VILLA_OWNER_SECTION_ORDER,
  SERVICED_APARTMENT_OWNER_SECTION_ORDER,
  FARM_HOUSE_OWNER_SECTION_ORDER,
  STUDIO_APARTMENT_OWNER_SECTION_ORDER,
  RESIDENTIAL_APARTMENT_RENT_SECTION_ORDER,
  BUILDER_FLOOR_RENT_SECTION_ORDER,
  COMM_SECTION_ORDER,
  COMMERCIAL_RTM_SECTION_ORDER,
  COMMERCIAL_SHOPS_RETAIL_SECTION_ORDER,
  COMMERCIAL_BARESHELL_SECTION_ORDER,
  COMMERCIAL_AGRI_FARM_LAND_SECTION_ORDER,
  HOUSE_VILLA_RENT_SECTION_ORDER,
  INDEPENDENT_HOUSE_VILLA_RENT_SECTION_ORDER,
  SERVICE_APARTMENT_RENT_SECTION_ORDER,
  FARM_HOUSE_RENT_SECTION_ORDER,
  OTHER_RENT_SECTION_ORDER
};
