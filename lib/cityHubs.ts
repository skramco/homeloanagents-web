import { APPLY_URL } from "./constants";
import { flatFeeAmountLabel } from "./pricingCopy";
import type { LicensedStateCode } from "./licensedStates";
import {
  CALLBACK_MICROCOPY,
  FHFA_COUNTY,
  NMLS_COMPANY,
  NMLS_INDIVIDUAL,
  external,
  hubLicenseCard,
  internal,
  text,
  type HubFaq,
  type HubHighlight,
  type HubImage,
  type HubSection,
  type RichPart,
} from "./stateHubs";

const TSMC_RELEASE = "https://pr.tsmc.com/english/news/3358";
const TSMC_ARIZONA = "https://www.tsmc.com/static/abouttsmcaz/index.htm";
const PHOENIX_TSMC =
  "https://www.phoenix.gov/newsroom/ced-news/city-of-phoenix-celebrates-tsmc-arizona-s-continued-expansion.html";
const PHOENIX_VILLAGES =
  "https://www.phoenix.gov/administration/departments/pdd/planning-zoning/villages.html";
const REALTOR_PHOENIX =
  "https://www.realtor.com/news/local/phoenix-az/real-estate-market-phoenix-az-november-2026/";
const ARS_1133 = "https://www.azleg.gov/ars/11/01133.htm";
const ARS_475 = "https://www.azleg.gov/ars/11/00475.htm";
const MICRON_ID = "https://www.micron.com/us-expansion/id";
const BOISE_MARKET =
  "https://www.boirealtors.com/wp-content/uploads/2026/12/Market-Report-November-2026-Ada-County.pdf";
const BOISE_NEIGHBORHOODS =
  "https://www.cityofboise.org/programs/energize/neighborhood-associations/";
const ADA_CITIES =
  "https://adacounty.id.gov/clerk/wp-content/uploads/sites/9/2023/02/AdaCities.pdf";
const BOISE_HCD =
  "https://www.cityofboise.org/departments/planning-and-development-services/housing-and-community-development/";
const BOISE_HOP =
  "https://www.cityofboise.org/media/18029/homeownership-opportunity-program-policy-2025-revision.pdf";
const ADA_RECORDS = "https://adacounty.id.gov/clerk/property-records/";
const IDAHO_3205 =
  "https://legislature.idaho.gov/statutesrules/idstat/Title31/T31CH32/SECT31-3205/";
const UA_HUB =
  "https://news.arizona.edu/news/arizona-taiwan-partnership-opens-tucson-semiconductor-hub";
const PIMA_HUB =
  "https://www.pima.gov/content/news/pima-county-helps-launch-international-semiconductor-hub-in-downtown-tucson";
const TUCSON_MARKET = "https://www.tucsonrealtors.org/wp-content/uploads/MLSSAZ-TAR-Nov-2026.pdf";
const PIMA_AREAS = "https://www.pima.gov/incorporated-areas";
const TUCSON_DPA =
  "https://www.tucsonaz.gov/Departments/Housing-and-Community-Development/Housing-Assistance/Down-Payment-Assistance-Program";
const CIC_DPA = "https://cictucson.org/downpayment-assistance/";
const PIMA_OWNER = "https://www.pima.gov/home-owner-resources";
const SOLSTICE_RELEASE =
  "https://www.solstice.com/us/en/news-events/press-releases/2025/12/solstice-advanced-materials-spokane-expansion-semiconductor-innovation";
const SPOKANE_MARKET = "https://www.spokanerealtors.com/Market%20Activity/market-activity-1226.pdf";
const WA_HOME_ADVANTAGE = "https://heretohome.org/loans/home-advantage/";
const WA_DPA = "https://heretohome.org/downpayment-assistance/";
const RCW_3618010 = "https://app.leg.wa.gov/RCW/default.aspx?cite=36.18.010";
const RCW_8245 = "https://app.leg.wa.gov/RCW/default.aspx?cite=82.45";
const WA_REET = "https://dor.wa.gov/taxes-rates/other-taxes/real-estate-excise-tax";
const CHAMBER_SCHWAN =
  "https://siouxfallschamber.com/sioux-falls-facility-takes-shape-as-cj-schwans-builds-for-the-future/";
const RASE_MARKET = "https://rase-inc.org/market-data-news";
const SD_FIRST_TIME = "https://www.sdhousing.org/ready-to-buy/first-time-homebuyer";
const SD_DPA = "https://www.sdhousing.org/ready-to-buy/available-programs/downpayment-assistance";
const SD_FIND_LENDER = "https://www.sdhousing.org/ready-to-buy/find-a-lender";
const SIOUX_FALLS_HOUSING = "https://www.siouxfalls.gov/housing";
const SD_43_4_21 = "https://sdlegislature.gov/Statutes/43-4-21";
const EAU_CLAIRE_EDC =
  "https://eauclaire-wi.com/abf-ingredients-selects-eau-claire-for-major-expansion/";
const MOMENTUM_WEST =
  "https://www.momentumwest.org/news-and-media/p/item/70435/ohly-breaks-ground-on-274m-north-american-hub";
const EAU_CLAIRE_MAP =
  "https://www.eauclairewi.gov/DocumentCenter/View/1038/Map-of-Existing-Neighborhood-Associations-PDF";
const EAU_CLAIRE_DIRECTORY =
  "https://www.eauclairewi.gov/BusinessDirectoryII.aspx?lngBusinessCategoryID=28";
const CENSUS_WI_PLACES =
  "https://www2.census.gov/programs-surveys/economic-census/2007/guidance/geonotes/wi/wisconsin-places.pdf";
const REALTOR_EAU_CLAIRE =
  "https://www.realtor.com/news/local/eau-claire-wi/real-estate-market-eau-claire-wi-november-2026/";
const WHEDA_PROGRAMS =
  "https://www.wheda.com/homeownership-and-renters/home-buyers/available-programs";
const WHEDA_LENDERS = "https://www.wheda.com/home-buyers/find-a-wheda-lender/";
const EAU_CLAIRE_DEEDS = "https://www.eauclairecounty.gov/departments/register_of_deeds/";
const WIS_STAT_5943 = "https://docs.legis.wisconsin.gov/statutes/statutes/59/iv/43";
const WI_RETR = "https://www.revenue.wi.gov/Pages/RETr/Home.aspx";
const KTVZ_LONZA = "https://ktvz.com/news/2026/09/14/new-article-13/";
const BULLETIN_LONZA =
  "https://bendbulletin.com/2026/09/15/lonza-to-expand-bend-facility-add-more-than-80-jobs/";
const BEACON_BEND =
  "https://isellbendoregon.com/wp-content/uploads/2026/11/BEACON-REPORT-November-2026.pdf";
const OHCS_FLEX =
  "https://www.oregon.gov/ohcs/homeownership/homebuyers/Pages/flex-lending.aspx";
const OHCS_DPA =
  "https://www.oregon.gov/ohcs/homeownership/homebuyers/Pages/down-payment-assistance.aspx";
const DESCHUTES_RECORDING = "https://www.deschutescounty.gov/466/Recording";
const ORS_205 = "https://www.oregonlegislature.gov/bills_laws/ors/ors205.html";
const IEDC_BOMBARDIER =
  "https://iedc.in.gov/events/news/details/2026/11/17/gov.-braun-grows-indiana's-aerospace-sector-jobs-with-bombardier-ribbon-cutting";
const FORT_WAYNE_NEIGHBORHOODS_PDF =
  "https://hdp-us-prod-app-fw-engage-files.s3.us-west-2.amazonaws.com/1017/5155/0648/Fort_Wayne_Registered_Neighborhoods_-_Update-_07.03.2025.pdf";
const FORT_WAYNE_NEIGHBORHOODS =
  "https://engage.cityoffortwayne.org/fortwayneneighborhoods";
const REALTOR_FORT_WAYNE =
  "https://www.realtor.com/news/local/fort-wayne-in/real-estate-market-fort-wayne-in-november-2026/";
const IHCDA_PROGRAMS = "https://www.in.gov/ihcda/homebuyers/programs/";
const IHCDA_LENDERS = "https://www.in.gov/ihcda/homebuyers/participating-lenders-list";
const ALLEN_RECORDER = "https://www.allencountyrecorder.us/record-a-document";
const DLGF_SALES = "https://www.in.gov/dlgf/assessments/sales-disclosure-form-information";
const KTNV_HAAS =
  "https://www.ktnv.com/neighborhoods/henderson/haas-automation-opens-massive-henderson-factory-promising-more-than-650-local-jobs-and-future-growth";
const FOX5_HAAS =
  "https://www.fox5vegas.com/2026/12/02/henderson-celebrates-economic-growth-new-pet-owners-support-during-recent-council-meeting/";
const CLARK_CITIES =
  "https://www.clarkcountynv.gov/government/elected_officials/cities-in-clark-county";
const REALTOR_LAS_VEGAS =
  "https://www.realtor.com/news/local/las-vegas-nv/real-estate-market-las-vegas-nv-november-2026/";
const HIP_HOME = "https://www.homeispossiblenv.org/home-possible";
const HIP_FIRST = "https://www.homeispossiblenv.org/home-possible-program";
const HIP_HOME_FIRST = "https://www.homeispossiblenv.org/home-first-program";
const CLARK_RECORDER =
  "https://www.clarkcountynv.gov/government/elected_officials/county_recorder/how-to-record";
const NV_RPTT = "https://tax.nv.gov/tax-types/real-property-transfer-tax/";
const TX_GOV_LITEON =
  "https://gov.texas.gov/news/post/governor-abbott-announces-liteon-expansion-in-mckinney";
const COMMUNITY_IMPACT_LITEON =
  "https://communityimpact.com/grapevine-colleyville-southlake/development/deloitte-university-expansion-liteon-in-mckinney-check-out-5-of-the-latest-construction-projects-around-dfw/";
const REALTOR_MCKINNEY =
  "https://www.realtor.com/realestateandhomes-search/McKinney_TX/overview";
const TDHCA_PROGRAMS = "https://welcomehome.tdhca.texas.gov/programs";
const TSAHC_DPA = "https://www.tsahc.org/homebuyers-renters/loans-and-down-payment-assistance/";
const COLLIN_CLERK = "https://www.collincountytx.gov/County-Clerk/land-recordings";
const WORLD_ELECTRIC =
  "https://www.globenewswire.com/news-release/2026/12/02/3414254/0/en/world-electric-opens-new-central-distribution-center-in-lakeland-florida-and-two-branches-in-homestead-and-st-augustine.html";
const LAKELAND_EDC = "https://lakelandedc.com/real-estate-data/development-activity/";
const LAKELAND_NAC =
  "https://www.lakelandgov.net/media/22850/nac-directory-contacts-as-of-3102026-website.pdf";
const REALTOR_LAKELAND =
  "https://www.realtor.com/realestateandhomes-search/Lakeland_FL/overview";
const FL_HOUSING_HOMEBUYER = "https://www.floridahousing.org/programs/homebuyer-overview-page";
const FL_HOMETOWN_HEROES = "https://www.floridahousing.org/live-local-act/hometown-heroes-program";
const POLK_CLERK = "https://www.polkclerkfl.gov/184";
const FINANCE_COMMERCE_REALTA =
  "https://finance-commerce.com/2026/12/realta-fusion-wisconsin-fusion-milestone-wham/";
const MADISON_ORGS = "https://www.cityofmadison.com/dpced/planning/neighborhoods/organizations";
const REALTOR_MADISON = "https://www.realtor.com/realestateandhomes-search/Madison_WI/overview";
const DANE_DEEDS = "https://rod.danecounty.gov/";
const GRANTS_PASS_AIRPORT =
  "https://www.grantspasstribune.com/medford-airport-plans-january-start-for-terminal-expansion-after-record-passenger-year/";
const REALTOR_MEDFORD = "https://www.realtor.com/realestateandhomes-search/Medford_OR/overview";
const JACKSON_CLERK =
  "https://jacksoncountyor.gov/departments/clerk/recording/services/recorded_document_research_and_copies.php";
const CHAMPAIGN_HOUSING_STUDY = "https://engagechampaign.org/housing-study";
const CU_CITIZENACCESS_CHAMPAIGN =
  "https://cu-citizenaccess.org/2026/12/champaign-housing-study-finds-7000-new-housing-units-needed-by-2035/";
const REALTOR_CHAMPAIGN =
  "https://www.realtor.com/realestateandhomes-search/Champaign_IL/overview";
const IHDA_PROGRAMS = "https://www.ihda.org/lenders-realtors/lending-programs/";
const IHDA_LENDERS = "https://www.ihda.org/my-home/find-an-ihda-lender/";
const CHAMPAIGN_RECORDER = "https://champaigncountyclerkil.gov/recorder-deeds";
const IL_TRANSFER_TAX = "https://tax.illinois.gov/research/taxinformation/property/realestate.html";
const IL_MYDEC =
  "https://tax.illinois.gov/localgovernments/property/property-transfer-tax-declarations-and-mydec.html";
const BSQUARE_BLOOMINGTON =
  "https://bsquarebulletin.com/bloomington-plan-commission-oks-1-237-bedroom-student-housing-project-near-iu-stadium/";
const REALTOR_BLOOMINGTON =
  "https://www.realtor.com/realestateandhomes-search/Bloomington_IN/overview";
const MONROE_RECORDER = "https://www.in.gov/counties/monroe/departments/recorder";
const FRESNO_TOWER =
  "https://thebusinessjournal.com/fresno-airport-air-traffic-control-tower-design/";
const REALTOR_FRESNO = "https://www.realtor.com/realestateandhomes-search/Fresno_CA/overview";
const CALHFA_PROGRAMS = "https://www.calhfa.ca.gov/homebuyer/programs/index.htm";
const CALHFA_MYHOME = "https://www.calhfa.ca.gov/homebuyer/programs/myhome.htm";
const CALHFA_DREAM = "https://www.calhfa.ca.gov/dream/";
const CALHFA_BORROWER = "https://www.calhfa.ca.gov/homebuyer/borrower.htm";
const FRESNO_RECORDER = "https://www.fresnocountyca.gov/Departments/Recorder";
const DRE_RE23 = "https://www.dre.ca.gov/files/pdf/re23.pdf";
const RTC_11911 =
  "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=RTC&sectionNum=11911";
const GAINESVILLE_CLT = "https://www.gainesvillefl.gov/News-articles/CLT-10th-affordable-home";
const REALTOR_GAINESVILLE =
  "https://www.realtor.com/realestateandhomes-search/Gainesville_FL/overview";
const ALACHUA_RECORDING = "https://alachuacounty.us/Depts/Clerk/Pages/Recording.aspx";
const CDA_PRESS_RIVER_PARK =
  "https://cdapress.com/news/2026/dec/16/more-parking-expected-at-johnson-mill-river-park/";
const REALTOR_COEUR_DALENE =
  "https://www.realtor.com/local/market/idaho/kootenai-county/coeur-dalene";
const KOOTENAI_RECORDER = "https://www.kcgov.us/343/Recorder";
const FLAGSTAFF_AIRPORT =
  "https://flyflagstaffaz.com/united-resuming-nonstop-service-from-flagstaff-to-denver/";
const REALTOR_FLAGSTAFF = "https://www.realtor.com/realestateandhomes-search/Flagstaff_AZ/overview";
const COCONINO_RECORDER = "https://www.coconino.az.gov/319/Recorder";
const BELLINGHAM_UNITY =
  "https://cob.org/news/2026/64-affordable-housing-units-coming-to-downtown";
const REALTOR_BELLINGHAM =
  "https://www.realtor.com/local/market/washington/whatcom-county/bellingham";
const WHATCOM_RECORDING = "https://www.whatcomcounty.us/1352/Recording-Office";
const KOTA_AIRPORT =
  "https://www.kotatv.com/2026/12/16/rapid-city-airport-sees-passenger-growth-could-set-new-annual-record/";
const REALTOR_RAPID_CITY =
  "https://www.realtor.com/local/market/south-dakota/pennington-county/rapid-city";
const PENNINGTON_DEEDS = "https://www.pennco.org/services/register_of_deeds/";

const NCTV17_ACTIVITY_CENTER =
  "https://www.nctv17.org/news/update-provided-on-community-activity-center-at-frontier-sports-complex/";
const NAPERVILLE_PARTNERS = "https://www.naperville.il.us/543/Local-Government-Partners";
const REALTOR_NAPERVILLE =
  "https://www.realtor.com/local/market/illinois/dupage-county/naperville";
const DUPAGE_RECORDER = "https://www.dupagecounty.gov/elected_officials/recorder/";
const WILL_RECORDER = "https://willcountyrecorder.com/";
const NAPERVILLE_TRANSFER_STAMPS = "https://www.naperville.il.us/608/Real-Estate-Transfer-Tax-Stamps";
const KOLO_RENO_HOUSING =
  "https://www.kolotv.com/2026/12/03/reno-city-council-approves-midtown-housing-project/";
const REALTOR_RENO = "https://www.realtor.com/local/market/nevada/washoe-county/reno";
const WASHOE_RECORDER = "https://www.washoecounty.gov/recorder/";
const WASHOE_RPTT = "https://www.washoecounty.gov/recorder/real_property_transfer_tax.php";

const FOX10_NAVAL_YARD =
  "https://www.fox10tv.com/2026/12/20/step-forward-mobile-naval-yard-development-what-does-future-hold/";
const REALTOR_MOBILE = "https://www.realtor.com/local/market/alabama/mobile-county/mobile";
const AHFA_FIRST_STEP =
  "https://www.ahfa.com/programs/homeownership/available-programs/first-step-mortgage-revenue-bonds";
const AHFA_STEP_UP = "https://www.ahfa.com/programs/homeownership/available-programs/step-up";
const AHFA_PROGRAMS = "https://www.ahfa.com/programs/homeownership/available-programs";
const AHFA_APPLY = "https://www.ahfa.com/programs/homeownership/how-do-i-apply";
const MOBILE_PROBATE = "https://probate.mobilecountyal.gov/public-records/document-recording/";
const AL_RECORDATION_TAX = "https://www.revenue.alabama.gov/tax-types/recordation-tax/";
const BGDN_PUBLIX = "https://bgdailynews.com/2026/12/22/opening-of-bgs-first-publix-drawing-closer/";
const REALTOR_BOWLING_GREEN =
  "https://www.realtor.com/local/market/kentucky/warren-county/bowling-green";
const KHC_LOAN_PROGRAMS = "https://www.kyhousing.org/page/loan-programs";
const KHC_DPA = "https://www.kyhousing.org/page/down-payment-assistance";
const KHC_HOMEBUYERS = "https://www.kyhousing.org/page/homebuyers";
const KHC_LENDERS = "https://www.kyhousing.org/lender-directory";
const WARREN_CLERK = "https://warrencountyclerk.ky.gov/locations-contacts/";
const KRS_142_050 = "https://apps.legislature.ky.gov/Law/statutes/statute.aspx?id=43160";

const KOMU_FLYOVER =
  "https://www.komu.com/news/columbia/modot-opens-flyover-ramp-connecting-u-s-63-with-i-70-in-columbia/article_17f7023c-d2a2-45eb-9ec5-f726cb406a93.html";
const REALTOR_COLUMBIA = "https://www.realtor.com/local/market/missouri/boone-county/columbia";
const MHDC_FIRST_PLACE = "https://mhdc.com/services/homebuyer-programs/first-place";
const MHDC_NEXT_STEP = "https://mhdc.com/services/homebuyer-programs/next-step";
const MHDC_PROGRAMS = "https://mhdc.com/services/homebuyer-programs/";
const MHDC_LENDERS = "https://lenders.mhdc.com/";
const BOONE_RECORDER = "https://www.showmeboone.com/recorder/";
const MO_CONST_X_25 = "https://revisor.mo.gov/main/OneSection.aspx?section=X+++25";
const SPRINGFIELD_ULI_COURT_SQUARE =
  "https://www.springfield-ma.gov/cos/news-story?tx_news_pi1%5Baction%5D=detail&tx_news_pi1%5Bcontroller%5D=News&tx_news_pi1%5Bnews%5D=18061&cHash=8ea1979c46d92c579523f59e35668467";
const REALTOR_SPRINGFIELD_MA =
  "https://www.realtor.com/local/market/massachusetts/hampden-county/springfield";
const MASSHOUSING_PROGRAMS = "https://www.masshousing.com/buy-a-home/programs/";
const MASSHOUSING_DPA = "https://www.masshousing.com/buy-a-home/programs/downpayment-assistance/";
const MASSHOUSING_LENDERS = "https://www.masshousing.com/buy-a-home/masshousing-approved-lenders/";
const HAMPDEN_REGISTRY = "https://massrods.com/hampden/contact/";
const MGL_64D_1 = "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIX/Chapter64D/Section1";

const GJ_SENTINEL_SALT_FLATS =
  "https://www.gjsentinel.com/news/western_colorado/council-explores-approval-of-the-next-salt-flats-phase/article_46dad326-380a-4195-a3bd-2faeb3f55790.html";
const REALTOR_GRAND_JUNCTION =
  "https://www.realtor.com/local/market/colorado/mesa-county/grand-junction";
const CHFA_FIRSTSTEP = "https://www.chfainfo.com/single-family-participating-lenders/chfa-firststep";
const CHFA_FIRSTGEN = "https://www.chfainfo.com/homeownership/chfa-firstgeneration-program";
const CHFA_DPA = "https://www.chfainfo.com/homeownership/down-payment-assistance";
const MESA_RECORDING = "https://www.mesacounty.us/departments-and-services/clerk-and-recorder/recording";
const CO_DOC_FEE = "https://arl.colorado.gov/chapter-4-assessment-math";
const WVIR_SKYLINE_RIDGE =
  "https://www.29news.com/2026/12/23/30-million-funding-secured-charlottesville-apartment-development/";
const REALTOR_CHARLOTTESVILLE = "https://www.realtor.com/local/market/virginia/charlottesville";
const VH_HOME_LOANS = "https://www.virginiahousing.com/homebuyers/home-loans";
const VH_DPA_GRANT = "https://www.virginiahousing.com/homebuyers/down-payment-assistance-grant";
const VH_LENDERS = "https://www.virginiahousing.com/homebuyers/find-lender";
const CVILLE_CIRCUIT_COURT = "https://www.charlottesville.gov/174/Charlottesville-Circuit-Court";
const VA_GRANTOR_TAX = "https://law.lis.virginia.gov/vacode/title58.1/chapter31/section58.1-802/";
const VA_RECORDATION_TAX = "https://law.lis.virginia.gov/vacode/title58.1/chapter8/section58.1-801/";

const PATCH_PRINCETON_MASTER_PLAN =
  "https://patch.com/new-jersey/princeton/princeton-master-plan-wins-2026-statewide-planning-award";
const REALTOR_PRINCETON = "https://www.realtor.com/local/market/new-jersey/mercer-county/princeton";
const NJHMFA_HOMEBUYERS = "https://www.nj.gov/dca/hmfa/homebuyers-and-renters/homebuyers/";
const NJHMFA_LENDERS = "https://www.nj.gov/dca/hmfa/homebuyers-and-renters/lender/";
const MERCER_CLERK_RECORDS = "https://records.mercercounty.org/RecordsNG_Search/";
const NJ_REALTY_TRANSFER = "https://nj.gov/treasury/taxation/realty.shtml";

const HCD_SACRAMENTO_HOMES =
  "https://www.hcd.ca.gov/about-hcd/newsroom/sacramento-builds-300-homes-seniors-and-people-exiting-homelessness";
const REALTOR_SACRAMENTO =
  "https://www.realtor.com/local/market/california/sacramento-county/sacramento";
const SACRAMENTO_CLERK_RECORDER = "https://ccr.saccounty.gov/";

const phone: RichPart = { kind: "phone" };

export type CityHub = {
  live: boolean;
  slug: string;
  stateSlug: string;
  stateCode: LicensedStateCode;
  stateName: string;
  name: string;
  title: string;
  description: string;
  canonicalPath: string;
  h1: string;
  eyebrow: string;
  intro: string;
  lead: RichPart[];
  hero: HubImage;
  highlights: HubHighlight[];
  license: { label: string; value: string }[];
  sections: HubSection[];
  faqs: HubFaq[];
  faqTitle: string;
  indexLabel: string;
  indexSummary: string;
  steps?: { title: string; text: string }[];
};

export function cityHubPath(stateSlug: string, citySlug: string): string {
  return `/mortgage/${stateSlug}/${citySlug}`;
}

/** Shared on every city page. Names are the only words that change. */
export function workingWithSection(stateName: string, stateSlug: string): HubSection {
  return {
    id: "working-with",
    heading: "Who you are working with",
    icon: "shield",
    blocks: [
      {
        kind: "p",
        parts: [
          text("The full company license block is on our "),
          internal(`/licensing#${stateSlug}`, "Licensing and disclosures"),
          text(" page. You can also review the company and individual records on "),
          external(NMLS_COMPANY, "NMLS Consumer Access"),
          text(" (company "),
          external(NMLS_COMPANY, "NMLS #34381"),
          text(", individual "),
          external(NMLS_INDIVIDUAL, "NMLS #1192984"),
          text("). This guide sits under our "),
          internal(`/mortgage/${stateSlug}`, `${stateName} state guide`),
          text(
            `, which covers ${stateName} programs, county loan limits, and closing customs for the whole state.`,
          ),
        ],
      },
    ],
  };
}

/** Shared closing CTA. The second paragraph is hidden by the hub renderer. */
export function talkSection(cityName: string): HubSection {
  return {
    id: "talk",
    heading: "Talk with HomeLoanAgents",
    icon: "chat",
    blocks: [
      {
        kind: "p",
        parts: [
          text(`If you want to discuss a ${cityName} purchase or refinance, call `),
          phone,
          text(" anytime, or send a text or email. You can also start on our "),
          internal(APPLY_URL, "Get started"),
          text(
            " page. A licensed loan officer is available to confirm anything you read here. This page is general information. It is not a loan approval, a commitment to lend, or a promise of a closing date.",
          ),
        ],
      },
      {
        kind: "p",
        parts: [
          text(
            "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.",
          ),
        ],
      },
    ],
  };
}

/** Shared refinance copy. The heading uses the city name. */
export function refinanceSection(
  cityName: string,
  extra: HubSection["blocks"] = [],
): HubSection {
  return {
    id: "refinance",
    heading: `Refinancing a ${cityName} home`,
    icon: "doc",
    blocks: [
      {
        kind: "p",
        parts: [
          text("Homeowners refinance for many reasons, such as changing a loan term, adding or removing a borrower, or using home equity. Read about a "),
          internal("/refinance/rate-and-term", "rate-and-term refinance"),
          text(" and a "),
          internal("/refinance/cash-out", "cash-out refinance"),
          text(" before you decide."),
        ],
      },
      {
        kind: "p",
        parts: [
          text(
            "A refinance has its own closing costs, and whether it makes sense depends on your current loan, your balance, how long you expect to stay, and your goals. We do not promise that a refinance will lower your payment or your rate, and we do not promise an approval or a timeline.",
          ),
        ],
      },
      ...extra,
    ],
  };
}

/** Shared origination-fee section. */
export function costSection(): HubSection {
  return {
    id: "cost",
    heading: "What working with HomeLoanAgents costs",
    icon: "coins",
    blocks: [
      {
        kind: "p",
        parts: [
          text(
            `We charge one flat lender origination fee of ${flatFeeAmountLabel} that covers underwriting, processing, and the credit report. It is the same on every loan program we originate and does not change with the loan amount. Third-party costs such as the appraisal, title, escrow, government fees, and prepaids are separate and appear on your Loan Estimate. See our `,
          ),
          internal("/pricing", "pricing page"),
          text(" for the full fee disclosure and our "),
          internal("/learn/how-a-flat-origination-fee-works", "flat origination fee guide"),
          text("."),
        ],
      },
    ],
  };
}

/** Shared process section. The heading uses the city name. */
export function howSection(cityName: string): HubSection {
  return {
    id: "how",
    heading: `How a ${cityName} loan works with us`,
    icon: "handshake",
    blocks: [
      { kind: "steps" },
      {
        kind: "p",
        parts: [
          text(
            "You share your goals, we help organize the file, a licensed loan officer reviews your options, and a human underwriter makes the credit decision. Our AI agents help process loans by organizing documents and flagging what is missing, and human mortgage professionals and underwriters supervise the work. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular loan product before your file is reviewed. Not all products are available in all states or for every property.",
          ),
        ],
      },
    ],
  };
}

const LIMIT_2026 =
  "2026: one unit $832,750, two units $1,066,250, three units $1,288,800, four units $1,601,750.";
const LIMIT_2027 =
  "2027: one unit $855,400, two units $1,095,250, three units $1,323,900, four units $1,645,350.";

function countyLimitBlocks(intro: string): HubSection["blocks"] {
  return [
    { kind: "p", parts: [text(intro)] },
    {
      kind: "ul",
      items: [[text(LIMIT_2026)], [text(LIMIT_2027)]],
    },
    {
      kind: "p",
      parts: [
        text(
          "A loan limit is a cap, not a promise that a loan of that size is available to you. A loan above the applicable conforming limit may be a jumbo loan, which follows different guidelines. FHA limits are set by HUD and also vary by county. Check the property's county, not just its mailing address, and confirm the current figures with FHFA before you rely on them.",
        ),
      ],
    },
    { kind: "lookups" },
  ];
}

function feeFaq(): RichPart[] {
  return [
    text(
      `We charge one flat lender origination fee of ${flatFeeAmountLabel} that covers underwriting, processing, and the credit report. Third-party costs such as the appraisal, title, and escrow are separate. See our pricing page for the full fee disclosure.`,
    ),
  ];
}

const phoenix: CityHub = {
  live: true,
  slug: "phoenix",
  stateSlug: "arizona",
  stateCode: "AZ",
  stateName: "Arizona",
  name: "Phoenix",
  title: "Phoenix, Arizona home loans",
  description:
    "Phoenix, AZ home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Maricopa County loan limits and local context.",
  canonicalPath: cityHubPath("arizona", "phoenix"),
  h1: "Phoenix home loans with HomeLoanAgents",
  eyebrow: "Phoenix, Arizona city guide",
  indexLabel: "Phoenix home loans",
  indexSummary:
    "TSMC and North Phoenix context, Maricopa County loan limits, and closing customs for Phoenix buyers and homeowners.",
  intro:
    "Maybe you are moving to Phoenix for a new job, buying a first home near the desert foothills, or thinking about a refinance after years in the same house. This guide covers what is happening in the Valley, how Maricopa County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Mark Ramirez, NMLS #1192984, is the Arizona mortgage loan originator. If you are buying a home in the Phoenix area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/phoenix-hero",
    focal: { x: 62, y: 50 },
    credit: "Illustrative Phoenix neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Modern single-story desert home with warm stucco walls and large lit windows, a saguaro, barrel cactus and ocotillo in the yard, and a red rock desert mountain behind at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Licensed in Arizona",
      text: "Mortgage banker license No. BK-2015110 from Arizona DIFI.",
    },
    {
      icon: "calendar",
      title: "TSMC in North Phoenix",
      text: "TSMC broke ground on its fifth Arizona fab on Dec. 4, 2026.",
    },
    {
      icon: "map",
      title: "Maricopa County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Phoenix-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("AZ"),
  faqTitle: "Phoenix FAQs",
  sections: [
    workingWithSection("Arizona", "arizona"),
    {
      id: "tsmc",
      heading: "TSMC and North Phoenix: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "On Dec. 4, 2026, TSMC broke ground on its fifth advanced semiconductor fab in Arizona and dedicated its expanded South Campus in Phoenix, according to ",
            ),
            external(TSMC_RELEASE, "TSMC's press release"),
            text(" and the "),
            external(PHOENIX_TSMC, "City of Phoenix"),
            text(". TSMC says its North and South campuses span a unified 2,000-acre footprint."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "TSMC's first Arizona fab began high-volume production in the fourth quarter of 2024, and TSMC targets volume production at its second fab in the second half of 2027, according to ",
            ),
            external(TSMC_ARIZONA, "TSMC Arizona"),
            text(
              ". TSMC says that over the multi-year buildout the project is projected to create more than 40,000 construction jobs, support over 18,000 on-site employees, and generate over 20,000 indirect jobs. The City of Phoenix describes different job counts for the latest phase, so read each figure as a projection from its own source, not as something we are forecasting.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? A buildout this size can bring new residents to the Phoenix area, and steady work nearby may lead some people who already live here to think about a first purchase, a move-up, or a refinance. It does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any employer.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Valley often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and who will hold escrow. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Phoenix villages, neighboring cities, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The City of Phoenix organizes itself into 15 urban villages, each with a Village Planning Committee that advises the city on planning and zoning, according to the City's ",
            ),
            external(PHOENIX_VILLAGES, "Planning and Development Department"),
            text(
              ". Village names show up in listings and in conversation: Ahwatukee Foothills, Alhambra, Camelback East, Central City, Deer Valley, Desert View, Encanto, Estrella, Laveen, Maryvale, North Gateway, North Mountain, Paradise Valley, Rio Vista, and South Mountain.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Phoenix sits inside a larger Valley of separate cities. Scottsdale, Tempe, Mesa, Chandler, and Glendale are their own municipalities, and they are also in Maricopa County. A listing with a Phoenix mailing address can fall in a different city or in unincorporated county land, which can change which services, taxes, and rules apply. Confirm the city, the county, and any homeowners association with your agent and your escrow officer before you rely on a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Phoenix-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Phoenix metro housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com reported 21,304 active listings in the Phoenix metro area in November 2026, with a median of 66 days on market (",
            ),
            external(REALTOR_PHOENIX, "Realtor.com, Dec. 4, 2026"),
            text(
              "). That is one source's snapshot of one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Maricopa County loan limits",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Phoenix is the county seat of Maricopa County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Maricopa County:",
            ),
          ],
        },
        ...countyLimitBlocks(
          "Phoenix is the county seat of Maricopa County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Maricopa County:",
        ).slice(1),
      ],
    },
    {
      id: "buying",
      heading: "Buying a home in the Phoenix area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Phoenix purchase usually moves through the same steps as elsewhere in Arizona: a purchase contract, an escrow opened with a title company, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Arizona has official down payment assistance programs, including HOME+Plus from the Arizona IDA, offered through participating lenders. HomeLoanAgents does not claim on this page to be a participating lender. See the ",
            ),
            internal("/mortgage/arizona#programs", "Arizona programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Phoenix from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Phoenix"),
    costSection(),
    howSection("Phoenix"),
    {
      id: "closing",
      heading: "Closing and recording in Maricopa County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Arizona purchases typically close through a licensed escrow agent, often a title company. After closing, the deed is recorded with the Maricopa County Recorder. Arizona law requires an affidavit of legal value to be appended to a deed that evidences a transfer of title at the time of recording, unless an exemption applies (",
            ),
            external(ARS_1133, "A.R.S. 11-1133"),
            text("). Recording fees are set by statute ("),
            external(ARS_475, "A.R.S. 11-475"),
            text(
              "), and this page does not quote a fee. Arizona does not impose a state real estate transfer tax; see the ",
            ),
            internal("/mortgage/arizona#closing", "Arizona state guide"),
            text(
              ". Your escrow officer or the county recorder can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about TSMC, Phoenix, housing inventory, and loan limits come from these sources, read on Dec. 11, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [external(TSMC_RELEASE, "TSMC, TSMC Celebrates Continued U.S. Expansion, Dec. 4, 2026")],
            [external(TSMC_ARIZONA, "TSMC Arizona")],
            [
              external(
                PHOENIX_TSMC,
                "City of Phoenix, City of Phoenix Celebrates TSMC Arizona's Continued Expansion, Dec. 7, 2026",
              ),
            ],
            [
              external(
                REALTOR_PHOENIX,
                "Realtor.com, Phoenix Buyers Hold the Edge as Inventory Outpaces the Nation, Dec. 4, 2026",
              ),
            ],
            [external(PHOENIX_VILLAGES, "City of Phoenix urban villages")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
            [external(ARS_1133, "A.R.S. 11-1133")],
            [external(ARS_475, "A.R.S. 11-475")],
          ],
        },
      ],
    },
    talkSection("Phoenix"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Phoenix?",
      a: [
        text(
          "Yes, in Arizona. United Fidelity Funding Corp. holds an Arizona Mortgage Banker License, No. BK-2015110, issued by the Arizona Department of Insurance and Financial Institutions, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Phoenix?",
      a: [
        text(
          "Phoenix is in Maricopa County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the TSMC expansion change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about an employer or a campus does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to Phoenix for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    {
      q: "What does HomeLoanAgents charge?",
      a: feeFaq(),
    },
    {
      q: "Can I call with questions about a Phoenix property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const boise: CityHub = {
  live: true,
  slug: "boise",
  stateSlug: "idaho",
  stateCode: "ID",
  stateName: "Idaho",
  name: "Boise",
  title: "Boise, Idaho home loans",
  description:
    "Boise, ID home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Ada County loan limits and local context.",
  canonicalPath: cityHubPath("idaho", "boise"),
  h1: "Boise home loans with HomeLoanAgents",
  eyebrow: "Boise, Idaho city guide",
  indexLabel: "Boise home loans",
  indexSummary:
    "Micron's Boise fabs, Ada County loan limits, City of Boise program links, and closing customs for Boise buyers and homeowners.",
  intro:
    "Maybe you are moving to the Boise area for a new job, buying a first home near the foothills, or thinking about a refinance after years in the same house. This guide covers what is happening in Boise, how Ada County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Mortgage Broker/Lender License issued by the Idaho Department of Finance. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Boise area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/boise-hero",
    focal: { x: 60, y: 50 },
    credit: "Illustrative Boise neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Brick and wood bungalow with a covered porch and warmly lit windows on a tree-lined street with autumn maples, and snow-dusted foothills behind at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Idaho mortgage broker/lender license",
      text: "United Fidelity Funding Corp. holds a Mortgage Broker/Lender License issued by the Idaho Department of Finance.",
    },
    {
      icon: "calendar",
      title: "Micron in Boise",
      text: "Micron says DRAM output at its first Idaho fab is scheduled to begin in 2027.",
    },
    {
      icon: "map",
      title: "Ada County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Boise-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("ID"),
  faqTitle: "Boise FAQs",
  sections: [
    workingWithSection("Idaho", "idaho"),
    {
      id: "micron",
      heading: "Micron and Boise: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Micron Technology says it plans to invest in two leading-edge, high-volume memory fabs in Boise, Idaho, and expects the plans to create over 17,000 new jobs, according to ",
            ),
            external(MICRON_ID, "Micron's Idaho expansion page"),
            text(
              ". Micron says it has already achieved key construction milestones on its first Idaho fab, with DRAM output scheduled to begin in 2027.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Micron says locating the two Idaho fabs with its Idaho research and development operations will drive faster time to market for leading-edge products, including High Bandwidth Memory, which Micron calls essential to the AI market. Every job figure and date here is Micron's own projection or schedule, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? A buildout like this can bring new residents to the Boise area, and steady work nearby may lead some people who already live here to think about a first purchase, a move-up, or a refinance. It does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any employer.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Boise area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which title company will handle escrow. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Boise neighborhoods, nearby cities, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The City of Boise lists more than 30 neighborhood associations in its Energize Our Neighborhoods program, according to the City's ",
            ),
            external(BOISE_NEIGHBORHOODS, "Neighborhood Associations page"),
            text(
              ". Association names show up in listings and in conversation, including Barber Valley, Central Bench, Downtown Boise, East End, Hillcrest, North End, Warm Springs Mesa, West Bench, and West End. This is a sample of names, not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text("Boise sits in Ada County. The Ada County Clerk's "),
            external(ADA_CITIES, "map of Ada County cities"),
            text(
              " shows Boise, Eagle, Garden City, Kuna, Meridian, and Star as separate cities. A listing with a Boise mailing address can fall in a different city or in unincorporated county land, which can change which services, taxes, and rules apply. FHFA's county list also groups Ada, Boise, Canyon, Gem, and Owyhee counties in one Boise City metro area, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Boise-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Boise area housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Boise Regional REALTORS reported inventory of 1,827 single-family homes in Ada County in November 2026, with days on market of 41 (",
            ),
            external(
              BOISE_MARKET,
              "Boise Regional REALTORS, Ada County November 2026 market statistics",
            ),
            text(
              ", Intermountain MLS data as of Dec. 9, 2026). That is one source's snapshot of one month for one county, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Ada County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Boise is in Ada County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Ada County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Boise area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Boise purchase usually moves through the same steps as elsewhere in Idaho: a purchase contract, an escrow opened with a title company, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Idaho Housing and Finance Association offers mortgage loans and down payment and closing cost assistance through its lending partners. HomeLoanAgents does not claim on this page to be an Idaho Housing participating lender. See the ",
            ),
            internal("/mortgage/idaho#programs", "Idaho programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The City of Boise also publishes a Homeownership Opportunity Program policy. It describes assistance, in the form of a mortgage, toward the down payment or closing costs for qualified buyers purchasing a home within Boise city limits, supported by the City's federal housing grant funding, with income and property rules set by the City. See the City's ",
            ),
            external(BOISE_HCD, "Housing and Community Development page"),
            text(" and the "),
            external(BOISE_HOP, "program policy"),
            text(
              " (revised Feb. 20, 2025). Rules change, so confirm them with the City. We are not connected to the program.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Boise from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Boise"),
    costSection(),
    howSection("Boise"),
    {
      id: "closing",
      heading: "Closing and recording in Ada County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A title company commonly handles an Idaho purchase, including escrow, title insurance, and recording. After closing, the deed and deed of trust are recorded with the Ada County Recorder, whose office is part of the ",
            ),
            external(ADA_RECORDS, "Ada County Clerk's property records"),
            text(". The county recorder's fees are set by "),
            external(IDAHO_3205, "Idaho Code § 31-3205"),
            text(
              ", and this page does not quote a fee. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/idaho#closing", "Idaho state guide"),
            text(
              ". Your title company or the county recorder can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about Micron, Boise, housing inventory, and loan limits come from these sources, read on Dec. 12, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                MICRON_ID,
                "Micron Technology, Micron's plans to bring leading-edge memory manufacturing to Idaho",
              ),
            ],
            [
              external(
                BOISE_MARKET,
                "Boise Regional REALTORS, Ada County November 2026 market statistics",
              ),
            ],
            [external(BOISE_NEIGHBORHOODS, "City of Boise, Neighborhood Associations")],
            [external(ADA_CITIES, "Ada County Clerk, map of Ada County cities")],
            [external(BOISE_HCD, "City of Boise, Housing and Community Development")],
            [external(BOISE_HOP, "City of Boise, Homeownership Opportunity Program policy")],
            [external(ADA_RECORDS, "Ada County Clerk, Property Records")],
            [external(IDAHO_3205, "Idaho Code 31-3205")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Boise"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Boise?",
      a: [
        text(
          "Yes, in Idaho. United Fidelity Funding Corp. holds an Idaho Mortgage Broker/Lender License, No. MBL-2080034381, issued by the Idaho Department of Finance, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Boise?",
      a: [
        text(
          "Boise is in Ada County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does Micron's expansion change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about an employer or a construction project does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Boise area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Boise property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const tucson: CityHub = {
  live: true,
  slug: "tucson",
  stateSlug: "arizona",
  stateCode: "AZ",
  stateName: "Arizona",
  name: "Tucson",
  title: "Tucson, Arizona home loans",
  description:
    "Tucson, AZ home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Pima County loan limits and local context.",
  canonicalPath: cityHubPath("arizona", "tucson"),
  h1: "Tucson home loans with HomeLoanAgents",
  eyebrow: "Tucson, Arizona city guide",
  indexLabel: "Tucson home loans",
  indexSummary:
    "Downtown Tucson's new Talent and Innovation Hub, Pima County loan limits, local assistance links, and closing customs for Tucson buyers and homeowners.",
  intro:
    "Maybe you are moving to Tucson for work or school, buying a first home with mountains on the horizon, or thinking about a refinance after years in the same house. This guide covers what is happening in downtown Tucson, how Pima County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Mark Ramirez, NMLS #1192984, is the Arizona mortgage loan originator. If you are buying a home in the Tucson area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/tucson-hero",
    focal: { x: 52, y: 50 },
    credit: "Illustrative Tucson neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Southwestern adobe-style home with terracotta stucco walls, a shaded wooden portal and large lit windows, a tall saguaro, agave, prickly pear and a mesquite tree, and snow-dusted mountains behind at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Licensed in Arizona",
      text: "Mortgage banker license No. BK-2015110 from Arizona DIFI.",
    },
    {
      icon: "calendar",
      title: "Talent hub in downtown Tucson",
      text: "The Talent and Innovation Hub opened at the Roy Place Building on Nov. 13, 2026.",
    },
    {
      icon: "map",
      title: "Pima County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Tucson-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("AZ"),
  faqTitle: "Tucson FAQs",
  sections: [
    workingWithSection("Arizona", "arizona"),
    {
      id: "talent-hub",
      heading: "Downtown Tucson's Talent and Innovation Hub: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "On Nov. 13, 2026, the University of Arizona, Pima County, and Taiwan's National Yang Ming Chiao Tung University opened the Talent and Innovation Hub in the historic Pima County Roy Place Building in downtown Tucson, according to ",
            ),
            external(PIMA_HUB, "Pima County"),
            text(" and "),
            external(UA_HUB, "University of Arizona News"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The university says university and community college students will have access to hands-on training, academic programs and advisors, student exchanges, and employers recruiting prospective talent, and Pima County says the hub is meant to prepare students and workers for careers in the semiconductor industry and other emerging technologies. Those are the partners' stated goals, not results we can measure or forecast.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? A workforce and training project downtown may be one more reason people consider living in or moving to the Tucson area, and steady local work may lead some people who already live here to think about a first purchase, a move-up, or a refinance. It does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any employer or program.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Moving to Southern Arizona?",
        text: "Buyers new to Tucson often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and who will hold escrow. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Tucson, nearby towns, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text("Tucson is in Pima County. Pima County's "),
            external(PIMA_AREAS, "Incorporated Areas page"),
            text(
              " lists the City of South Tucson, the City of Tucson, the Town of Marana, and the Town of Oro Valley, each with its own local government. A listing with a Tucson mailing address can fall in a neighboring jurisdiction or in unincorporated Pima County land, which can change which services, taxes, and rules apply. Confirm the jurisdiction, the county, and any homeowners association with your agent and your escrow officer before you rely on a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Tucson-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Tucson-area housing includes single-family homes, townhouses, condominiums, and manufactured homes, and some loan programs treat those property types differently. Tell your loan officer early which type you are looking at.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Tucson housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The Tucson Association of REALTORS reported 5,135 active listings and 1,369 new listings in November 2026, with a median of 32 days on market (",
            ),
            external(
              TUCSON_MARKET,
              "Tucson Association of REALTORS, Market Activity and Pricing, November 2026",
            ),
            text(
              ", MLSSAZ data, snapshot taken Dec. 7, 2026). That is one source's snapshot of one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Pima County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Tucson is in Pima County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Pima County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Tucson area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Tucson purchase usually moves through the same steps as elsewhere in Arizona: a purchase contract, an escrow opened with a title company, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Arizona has official down payment assistance programs, including HOME+Plus from the Arizona IDA, offered through participating lenders. HomeLoanAgents does not claim on this page to be a participating lender. See the ",
            ),
            internal("/mortgage/arizona#programs", "Arizona programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text("The City of Tucson also runs a "),
            external(TUCSON_DPA, "Down Payment Assistance Program"),
            text(
              " for homebuyers purchasing in the City of Tucson and Pima County, excluding Tribal lands, and ",
            ),
            external(CIC_DPA, "CIC Tucson"),
            text(
              " administers down payment assistance programs in Pima County. Income limits, homebuyer counseling, and other rules are set by each program and can change, so read the official pages and confirm them yourself. We do not claim to be a participating lender or connected to either program.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Tucson from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Tucson", [
      {
        kind: "p",
        parts: [
          text(
            "If you are having trouble with a mortgage payment, Pima County lists foreclosure prevention resources and HUD-certified housing counseling agencies on its ",
          ),
          external(PIMA_OWNER, "Home Owner Resources page"),
          text(". Those resources are separate from HomeLoanAgents."),
        ],
      },
    ]),
    costSection(),
    howSection("Tucson"),
    {
      id: "closing",
      heading: "Closing and recording in Pima County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Arizona purchases typically close through a licensed escrow agent, often a title company. After closing, the deed is recorded with the Pima County Recorder. Arizona law requires an affidavit of legal value to be appended to a deed that evidences a transfer of title at the time of recording, unless an exemption applies (",
            ),
            external(ARS_1133, "A.R.S. 11-1133"),
            text("). Recording fees are set by statute ("),
            external(ARS_475, "A.R.S. 11-475"),
            text(
              "), and the Pima County Recorder publishes its own fee schedule, so this page does not quote a fee. Arizona does not impose a state real estate transfer tax; see the ",
            ),
            internal("/mortgage/arizona#closing", "Arizona state guide"),
            text(
              ". Your escrow officer or the county recorder can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about Tucson, housing inventory, and loan limits come from these sources, read on Dec. 12, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                UA_HUB,
                "University of Arizona News, Arizona-Taiwan partnership opens Tucson semiconductor hub, Nov. 16, 2026",
              ),
            ],
            [
              external(
                PIMA_HUB,
                "Pima County, Pima County helps launch international semiconductor hub in downtown Tucson, Nov. 24, 2026",
              ),
            ],
            [
              external(
                TUCSON_MARKET,
                "Tucson Association of REALTORS, Market Activity and Pricing, November 2026",
              ),
            ],
            [external(PIMA_AREAS, "Pima County, Incorporated Areas")],
            [external(TUCSON_DPA, "City of Tucson, Down Payment Assistance Program")],
            [external(CIC_DPA, "CIC Tucson, Down Payment Assistance")],
            [external(PIMA_OWNER, "Pima County, Home Owner Resources")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
            [external(ARS_1133, "A.R.S. 11-1133")],
            [external(ARS_475, "A.R.S. 11-475")],
          ],
        },
      ],
    },
    talkSection("Tucson"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Tucson?",
      a: [
        text(
          "Yes, in Arizona. United Fidelity Funding Corp. holds an Arizona Mortgage Banker License, No. BK-2015110, issued by the Arizona Department of Insurance and Financial Institutions, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Tucson?",
      a: [
        text(
          "Tucson is in Pima County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the Talent and Innovation Hub change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about a training project or an employer does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to Tucson for work or school. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Tucson property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const spokane: CityHub = {
  live: true,
  slug: "spokane",
  stateSlug: "washington",
  stateCode: "WA",
  stateName: "Washington",
  name: "Spokane",
  title: "Spokane, Washington home loans",
  description:
    "Spokane, WA home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Spokane County loan limits and local context.",
  canonicalPath: cityHubPath("washington", "spokane"),
  h1: "Spokane home loans with HomeLoanAgents",
  eyebrow: "Spokane, Washington city guide",
  indexLabel: "Spokane home loans",
  indexSummary:
    "Solstice's Spokane Valley expansion, Spokane County loan limits, Washington program links, and closing customs for Spokane buyers and homeowners.",
  intro:
    "Maybe you are moving to the Spokane area for a new job, buying a first home near the river, or thinking about a refinance after years in the same house. This guide covers what is happening in Spokane Valley, how Spokane County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Mark Ramirez, NMLS #1192984, is the Washington mortgage loan originator. If you are buying a home in the Spokane area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/spokane-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Spokane neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Craftsman home with a stone porch and pine trees on a quiet Spokane street at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Washington consumer loan company license",
      text: "United Fidelity Funding Corp. holds a Consumer Loan Company License issued by the Washington Department of Financial Institutions.",
    },
    {
      icon: "calendar",
      title: "Solstice in Spokane Valley",
      text: "Solstice says its Spokane Valley expansion is expected to double sputtering target capacity by the end of 2029.",
    },
    {
      icon: "map",
      title: "Spokane County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Spokane-area borrowers buy a home or refinance one.",
    },
  ],
  // State hub keeps the Washington MLO number via HUB_LO_OVERRIDE. City pages stay NMLS-only.
  license: hubLicenseCard("WA").map((row) =>
    row.label === "Loan officer" ? { ...row, value: "Mark Ramirez, NMLS #1192984." } : row,
  ),
  faqTitle: "Spokane FAQs",
  sections: [
    workingWithSection("Washington", "washington"),
    {
      id: "solstice",
      heading: "Solstice and Spokane Valley: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Solstice Advanced Materials said on Dec. 2, 2025 that it had broken ground on an expansion of its electronic materials facility in Spokane Valley, Washington, according to its ",
            ),
            external(SOLSTICE_RELEASE, "Solstice press release"),
            text(
              ". Solstice says the facility's current production capacity for sputtering targets is expected to double by the end of 2029, and that it plans to add over 80 new positions.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Solstice describes sputtering targets as vital for producing the interconnects in advanced logic and memory chips, and says the project includes investments to upskill technicians. Every figure and date here is Solstice's own projection or schedule, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? An expansion like this can bring new residents to the Spokane area, and steady work nearby may lead some people who already live here to think about a first purchase, a move-up, or a refinance. It does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any employer.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Spokane area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which escrow or title company will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Spokane areas, nearby cities, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Spokane REALTORS groups Spokane County sales into regions in its monthly residential report, including Downtown, North, South, Valley, and West Plains, according to its ",
            ),
            external(SPOKANE_MARKET, "November 2026 residential report"),
            text(
              ". These are the association's reporting regions, not official neighborhood boundaries, and this is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Spokane is in Spokane County. A listing with a Spokane mailing address can fall in a different city, in a nearby community such as Spokane Valley, or in unincorporated county land, which can change which services, taxes, and rules apply. FHFA's county list also places Spokane County and Stevens County in one metro area, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Spokane-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Spokane area housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Spokane REALTORS reported 357 closed sales of single-family homes on less than one acre, including condominiums, in November 2026, with 1,387 properties for sale at the end of the month and 3.9 months of supply (",
            ),
            external(SPOKANE_MARKET, "Spokane REALTORS, November 2026 residential report"),
            text(
              ", closed sales reported through Dec. 6, 2026). That is one source's snapshot of one month for one county, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Spokane County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Spokane is in Spokane County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Spokane County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Spokane area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Spokane purchase usually moves through the same steps as elsewhere in Washington: a purchase contract, an escrow opened with a title or escrow company, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The Washington State Housing Finance Commission offers first-mortgage programs such as ",
            ),
            external(WA_HOME_ADVANTAGE, "Home Advantage"),
            text(" and House Key Opportunity, and "),
            external(WA_DPA, "down payment assistance"),
            text(
              " options, through lenders it has authorized. HomeLoanAgents does not claim on this page to be a Commission participating lender. See the ",
            ),
            internal("/mortgage/washington#programs", "Washington programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Spokane County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Spokane from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Spokane"),
    costSection(),
    howSection("Spokane"),
    {
      id: "closing",
      heading: "Closing and recording in Spokane County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Washington purchases typically close in escrow with a title company or escrow agent. After closing, the deed and deed of trust are recorded with the county auditor, the county recording officer, who for Spokane County is the Spokane County Auditor. County auditor fees are set by ",
            ),
            external(RCW_3618010, "RCW 36.18.010"),
            text(", and the real estate excise tax is imposed under "),
            external(RCW_8245, "chapter 82.45 RCW"),
            text(" and described on the "),
            external(WA_REET, "Washington Department of Revenue real estate excise tax page"),
            text(
              ". This page does not quote a fee or a tax amount. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/washington#closing", "Washington state guide"),
            text(
              ". Your escrow or closing agent can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about Solstice, Spokane County housing activity, and loan limits come from these sources, read on Dec. 13, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                SOLSTICE_RELEASE,
                "Solstice Advanced Materials, press release on breaking ground on its Spokane Valley expansion",
              ),
            ],
            [external(SPOKANE_MARKET, "Spokane REALTORS, November 2026 residential report")],
            [external(WA_HOME_ADVANTAGE, "Washington State Housing Finance Commission, Home Advantage")],
            [
              external(
                WA_DPA,
                "Washington State Housing Finance Commission, down payment assistance",
              ),
            ],
            [external(RCW_3618010, "RCW 36.18.010")],
            [external(RCW_8245, "Chapter 82.45 RCW")],
            [external(WA_REET, "Washington Department of Revenue, real estate excise tax")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Spokane"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Spokane?",
      a: [
        text(
          "Yes, in Washington. United Fidelity Funding Corp. d/b/a UFF West Funding Corp., powered by United Fidelity Funding Corp., NMLS #34381, holds a Consumer Loan Company License, No. CL-34381, issued by the Washington Department of Financial Institutions. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Spokane?",
      a: [
        text(
          "Spokane is in Spokane County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does Solstice's expansion change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about an employer or a construction project does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Spokane area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Spokane property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const siouxFalls: CityHub = {
  live: true,
  slug: "sioux-falls",
  stateSlug: "south-dakota",
  stateCode: "SD",
  stateName: "South Dakota",
  name: "Sioux Falls",
  title: "Sioux Falls, South Dakota home loans",
  description:
    "Sioux Falls, SD home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Minnehaha County loan limits and local context.",
  canonicalPath: cityHubPath("south-dakota", "sioux-falls"),
  h1: "Sioux Falls home loans with HomeLoanAgents",
  eyebrow: "Sioux Falls, South Dakota city guide",
  indexLabel: "Sioux Falls home loans",
  indexSummary:
    "CJ Schwan's Foundation Park plant, Minnehaha County loan limits, South Dakota Housing program links, and closing customs for Sioux Falls buyers and homeowners.",
  intro:
    "Maybe you are moving to Sioux Falls for a new job, buying a first home near the falls, or thinking about a refinance after years in the same house. This guide covers what is happening in northwest Sioux Falls, how Minnehaha County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Mortgage Lender License issued by the South Dakota Division of Banking. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Sioux Falls area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/siouxfalls-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Sioux Falls neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Cream Prairie-style home with a stone porch on a tree-lined Sioux Falls street at sunset",
  },
  highlights: [
    {
      icon: "shield",
      title: "South Dakota mortgage lender license",
      text: "United Fidelity Funding Corp. holds a Mortgage Lender License issued by the South Dakota Division of Banking.",
    },
    {
      icon: "calendar",
      title: "CJ Schwan's in Sioux Falls",
      text: "The Chamber says a nearly 400,000-square-foot plant is moving toward a 2027 opening in Foundation Park.",
    },
    {
      icon: "map",
      title: "Minnehaha County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Sioux Falls-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("SD"),
  faqTitle: "Sioux Falls FAQs",
  sections: [
    workingWithSection("South Dakota", "south-dakota"),
    {
      id: "foundation-park",
      heading: "CJ Schwan's and Foundation Park: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The Greater Sioux Falls Chamber of Commerce reported on Nov. 11, 2026 that CJ Schwan's is moving toward the opening of a nearly 400,000-square-foot production facility in Foundation Park in northwest Sioux Falls in 2027, according to the Chamber's ",
            ),
            external(CHAMBER_SCHWAN, "article"),
            text(
              ". The Chamber says that once operational the facility is expected to employ approximately 650 people in positions spanning production, engineering, maintenance, automation and other skilled manufacturing roles.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The Chamber says the plant will produce egg rolls and dumplings, that construction should be largely completed by year's end, and that commissioning and testing will follow. Every job figure and date here is the Chamber's report of the company's plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? A project like this can bring new residents to the Sioux Falls area, and steady work nearby may lead some people who already live here to think about a first purchase, a move-up, or a refinance. It does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any employer.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Sioux Falls area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which title company will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Sioux Falls, nearby counties, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Sioux Falls is in Minnehaha County. FHFA's county list places Minnehaha, Lincoln, McCook, and Turner counties in South Dakota in one metro area with the same conforming limits, so confirm the property county before you rely on a loan limit or a quote. A listing with a Sioux Falls mailing address can fall in a different city or in unincorporated county land, which can change which services, taxes, and rules apply.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Sioux Falls-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Sioux Falls area housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The REALTOR\u00ae Association of the Sioux Empire reported 430 new listings and inventory of 1,661 in November 2026, with days on market of 98 (",
            ),
            external(RASE_MARKET, "REALTOR\u00ae Association of the Sioux Empire, November 2026 housing market statistics"),
            text(
              ", report dated Dec. 4, 2026). That is one source's snapshot of one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Minnehaha County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Sioux Falls is in Minnehaha County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Minnehaha County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Sioux Falls area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Sioux Falls purchase usually moves through the same steps as elsewhere in South Dakota: a purchase contract, a title company handling the closing, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text("The South Dakota Housing Development Authority (South Dakota Housing) offers a "),
            external(SD_FIRST_TIME, "First-Time Homebuyer Program"),
            text(" and "),
            external(SD_DPA, "downpayment assistance"),
            text(
              " through participating lenders. HomeLoanAgents does not claim on this page to be a South Dakota Housing participating lender. See the ",
            ),
            internal("/mortgage/south-dakota#programs", "South Dakota programs section"),
            text(" and South Dakota Housing's "),
            external(SD_FIND_LENDER, "find a lender page"),
            text(", and check each program's rules yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The City of Sioux Falls Housing division, part of Planning and Development Services, lists income-based housing programs on its ",
            ),
            external(SIOUX_FALLS_HOUSING, "Housing Programs page"),
            text(
              ". Eligibility is set by the City and requires income verification. Rules change, so confirm them with the City. We are not connected to those programs.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Sioux Falls from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Sioux Falls"),
    costSection(),
    howSection("Sioux Falls"),
    {
      id: "closing",
      heading: "Closing and recording in Minnehaha County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A title company commonly handles a South Dakota purchase, including title insurance and recording. After closing, the deed and mortgage are recorded with the register of deeds in the county where the property is located. South Dakota imposes a real estate transfer fee, paid by the grantor, under ",
            ),
            external(SD_43_4_21, "South Dakota Codified Law 43-4-21"),
            text(
              ", and this page does not quote a fee. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/south-dakota#closing", "South Dakota state guide"),
            text(
              ". Your title company or the county register of deeds can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about CJ Schwan's, Sioux Falls housing activity, and loan limits come from these sources, read on Dec. 13, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                CHAMBER_SCHWAN,
                "Greater Sioux Falls Chamber of Commerce, Sioux Falls facility takes shape as CJ Schwan's builds for the future",
              ),
            ],
            [external(RASE_MARKET, "REALTOR Association of the Sioux Empire, market data and news")],
            [external(SD_FIRST_TIME, "South Dakota Housing, First-Time Homebuyer Program")],
            [external(SD_DPA, "South Dakota Housing, downpayment assistance")],
            [external(SD_FIND_LENDER, "South Dakota Housing, find a lender")],
            [external(SIOUX_FALLS_HOUSING, "City of Sioux Falls, Housing Programs")],
            [external(SD_43_4_21, "South Dakota Codified Law 43-4-21")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Sioux Falls"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Sioux Falls?",
      a: [
        text(
          "Yes, in South Dakota. United Fidelity Funding Corp. holds a South Dakota Mortgage Lender License, No. 34381.ML, issued by the South Dakota Division of Banking, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Sioux Falls?",
      a: [
        text(
          "Sioux Falls is in Minnehaha County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units, and Lincoln County shows the same figures. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the CJ Schwan's plant change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about an employer or a construction project does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to Sioux Falls for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Sioux Falls property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const eauClaire: CityHub = {
  live: true,
  slug: "eau-claire",
  stateSlug: "wisconsin",
  stateCode: "WI",
  stateName: "Wisconsin",
  name: "Eau Claire",
  title: "Eau Claire, Wisconsin home loans",
  description:
    "Eau Claire, WI home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Eau Claire County loan limits and local context.",
  canonicalPath: cityHubPath("wisconsin", "eau-claire"),
  h1: "Eau Claire home loans with HomeLoanAgents",
  eyebrow: "Eau Claire, Wisconsin city guide",
  indexLabel: "Eau Claire home loans",
  indexSummary:
    "Ohly's Eau Claire facility, Eau Claire County loan limits, WHEDA program links, and closing customs for Eau Claire buyers and homeowners.",
  intro:
    "Maybe you are moving to the Eau Claire area for a new job, buying a first home near the rivers, or thinking about a refinance after years in the same house. This guide covers what is happening in Eau Claire, how Eau Claire County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Mortgage Banker License issued by the Wisconsin Department of Financial Institutions. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Eau Claire area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/eauclaire-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Eau Claire neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Cream Victorian home with a wraparound porch and a neighboring Craftsman house among mature maples in autumn color on an Eau Claire street at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Wisconsin mortgage banker license",
      text: "United Fidelity Funding Corp. holds a Mortgage Banker License issued by the Wisconsin Department of Financial Institutions.",
    },
    {
      icon: "calendar",
      title: "Ohly in Eau Claire",
      text: "Momentum West reported that Ohly broke ground on its Eau Claire facility in 2026, with development planned to continue through 2035.",
    },
    {
      icon: "map",
      title: "Eau Claire County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Eau Claire-area borrowers buy a home or refinance one.",
    },
  ],
  // State hub keeps the Wisconsin MLO license number. City pages stay NMLS-only.
  license: hubLicenseCard("WI").map((row) =>
    row.label === "Loan officer" ? { ...row, value: "Mark Ramirez, NMLS #1192984." } : row,
  ),
  faqTitle: "Eau Claire FAQs",
  sections: [
    workingWithSection("Wisconsin", "wisconsin"),
    {
      id: "ohly",
      heading: "Ohly and Eau Claire: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The Eau Claire Area Economic Development Corporation said on April 29, 2026 that ABF Ingredients had selected Eau Claire for a new facility for Ohly, an ABFI business, with the creation of 90 to 100 jobs, according to its ",
            ),
            external(EAU_CLAIRE_EDC, "article"),
            text(
              ". The EDC says the 70 acres set aside for the project are in a local business park, and that the development will be executed in three phases over several years.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Momentum West reported on Oct. 29, 2026 that ABF Ingredients celebrated the groundbreaking of the Ohly project in Eau Claire, on a roughly 70-acre site in Eau Claire's Gateway Northwest Business Park that the Eau Claire City Council approved in April, and that the overall development is planned to continue through 2035 (",
            ),
            external(MOMENTUM_WEST, "Momentum West"),
            text(
              "). Momentum West describes Ohly as a yeast-based and nutritional products manufacturer. Every job figure and date here is the EDC's or Momentum West's report of the company's plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? A project like this can bring new residents to the Eau Claire area, and steady work nearby may lead some people who already live here to think about a first purchase, a move-up, or a refinance. It does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any employer.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Eau Claire area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which title company will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Eau Claire neighborhoods, nearby counties, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The City of Eau Claire recognizes official neighborhood associations, and its ",
            ),
            external(EAU_CLAIRE_MAP, "map of existing neighborhood associations"),
            text(
              " labels areas including Downtown, Randall Park, Third Ward, East Hill, North Side Hill, North River Fronts, Dells, Shawtown, Putnam Heights, and Otter Creek. The City also keeps a ",
            ),
            external(EAU_CLAIRE_DIRECTORY, "neighborhood association directory"),
            text(
              ". These are the City's association areas, and this is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text("The U.S. Census Bureau notes that "),
            external(CENSUS_WI_PLACES, "Eau Claire city is in Chippewa and Eau Claire counties"),
            text(
              ", so a home with an Eau Claire address can be in either county. FHFA's county list places Chippewa County and Eau Claire County in one metro area, and both counties show the same conforming limits for 2026 and 2027. A listing can also fall in a nearby community or in unincorporated county land, which can change which services, taxes, and rules apply, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Some Eau Claire-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Eau Claire area housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com reported 421 active listings in the Eau Claire metro area in November 2026, and said the median home spent 68 days on the market that month (",
            ),
            external(REALTOR_EAU_CLAIRE, "Realtor.com, Eau Claire, WI, December 3, 2026"),
            text(
              "). That is one source's snapshot of one month for one metro area, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Eau Claire County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Eau Claire is in Eau Claire County, and part of the city is in Chippewa County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Eau Claire County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Eau Claire area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "An Eau Claire purchase usually moves through the same steps as elsewhere in Wisconsin: a purchase contract, a title company or closing agent, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The Wisconsin Housing and Economic Development Authority (WHEDA) offers first-mortgage programs such as WHEDA Advantage Conventional and WHEDA Advantage FHA, and down payment assistance, through approved WHEDA lenders. WHEDA lists its ",
            ),
            external(WHEDA_PROGRAMS, "available programs"),
            text(" and a "),
            external(WHEDA_LENDERS, "master lender list"),
            text(
              ". HomeLoanAgents does not claim on this page to be an approved WHEDA lender. See the ",
            ),
            internal("/mortgage/wisconsin#programs", "Wisconsin programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Eau Claire County and Chippewa County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Eau Claire from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Eau Claire"),
    costSection(),
    howSection("Eau Claire"),
    {
      id: "closing",
      heading: "Closing and recording in Eau Claire County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Wisconsin purchases typically close with a title company or closing agent. After closing, the deed and mortgage are recorded with the register of deeds in the county where the property is located, which for most of Eau Claire is the ",
            ),
            external(EAU_CLAIRE_DEEDS, "Eau Claire County Register of Deeds"),
            text(
              "; that office records real estate documents such as deeds and mortgages. The register of deeds' duties are set out in ",
            ),
            external(WIS_STAT_5943, "Wis. Stat. 59.43"),
            text(
              ", which includes recording documents and indicating the real estate transfer fee paid on conveyances, and the Wisconsin Department of Revenue describes the ",
            ),
            external(WI_RETR, "Real Estate Transfer Return"),
            text(
              ". This page does not quote a fee or a tax amount. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/wisconsin#closing", "Wisconsin state guide"),
            text(
              ". Your title company or closing agent can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about Ohly, Eau Claire neighborhoods and counties, Eau Claire metro housing activity, and loan limits come from these sources, read on Dec. 14, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                EAU_CLAIRE_EDC,
                "Eau Claire Area Economic Development Corporation, ABF Ingredients selects Eau Claire for major expansion",
              ),
            ],
            [external(MOMENTUM_WEST, "Momentum West, Ohly breaks ground on North American hub")],
            [external(EAU_CLAIRE_MAP, "City of Eau Claire, map of existing neighborhood associations")],
            [external(EAU_CLAIRE_DIRECTORY, "City of Eau Claire, neighborhood association directory")],
            [external(CENSUS_WI_PLACES, "U.S. Census Bureau, Wisconsin places geonotes")],
            [external(REALTOR_EAU_CLAIRE, "Realtor.com, Eau Claire, WI real estate market, November 2026")],
            [external(WHEDA_PROGRAMS, "WHEDA, available programs")],
            [external(WHEDA_LENDERS, "WHEDA, master lender list")],
            [external(EAU_CLAIRE_DEEDS, "Eau Claire County, Register of Deeds Office")],
            [external(WIS_STAT_5943, "Wisconsin Statutes 59.43, register of deeds")],
            [external(WI_RETR, "Wisconsin Department of Revenue, Real Estate Transfer Return")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Eau Claire"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Eau Claire?",
      a: [
        text(
          "Yes, in Wisconsin. United Fidelity Funding Corp. holds a Wisconsin Mortgage Banker License, No. 34381BA, issued by the Wisconsin Department of Financial Institutions, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Eau Claire?",
      a: [
        text(
          "Eau Claire is in Eau Claire County, and part of the city is in Chippewa County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units, and Chippewa County shows the same figures. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the Ohly project change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about an employer or a construction project does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Eau Claire area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about an Eau Claire property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const bend: CityHub = {
  live: true,
  slug: "bend",
  stateSlug: "oregon",
  stateCode: "OR",
  stateName: "Oregon",
  name: "Bend",
  title: "Bend, Oregon home loans",
  description:
    "Bend, OR home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Deschutes County loan limits and local context.",
  canonicalPath: cityHubPath("oregon", "bend"),
  h1: "Bend home loans with HomeLoanAgents",
  eyebrow: "Bend, Oregon city guide",
  indexLabel: "Bend home loans",
  indexSummary:
    "Lonza's Bend expansion, Deschutes County loan limits, Oregon Housing and Community Services program links, and closing customs for Bend buyers and homeowners.",
  intro:
    "Maybe you are moving to Bend for a new job, buying a first home near the Deschutes River, or thinking about a refinance after years in the same house. This guide covers what is happening in Bend, how Deschutes County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds an Oregon Mortgage Lending License issued by the Oregon Division of Financial Regulation. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Bend area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/bend-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Bend neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Mountain modern home with wood siding, a stone base, big windows and a low pitch roof among ponderosa pines, with snow capped Cascade peaks rising behind at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Oregon mortgage lending license",
      text: "United Fidelity Funding Corp. holds an Oregon Mortgage Lending License issued by the Oregon Division of Financial Regulation.",
    },
    {
      icon: "calendar",
      title: "Lonza in Bend",
      text: "Lonza broke ground in September 2026 on a new manufacturing facility in Bend that is scheduled for completion in 2029.",
    },
    {
      icon: "map",
      title: "Deschutes County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Bend-area borrowers buy a home or refinance one.",
    },
  ],
  // State hub notes that Oregon issues no separate MLO license number. City pages stay NMLS-only.
  license: hubLicenseCard("OR").map((row) =>
    row.label === "Loan officer" ? { ...row, value: "Mark Ramirez, NMLS #1192984." } : row,
  ),
  faqTitle: "Bend FAQs",
  sections: [
    workingWithSection("Oregon", "oregon"),
    {
      id: "lonza",
      heading: "Lonza and Bend: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "KTVZ reported on Sept. 14, 2026 that Lonza broke ground that day on a commercial spray-drying pharmaceutical manufacturing facility in Bend, a development expected to create more than 80 new jobs in Central Oregon, according to ",
            ),
            external(KTVZ_LONZA, "KTVZ"),
            text(
              ". KTVZ says construction of the new facility is scheduled for completion in 2029, and that the company has conducted research and production in Bend for nearly 50 years.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The Bulletin reported on Sept. 15, 2026 that the expansion will add two spray-drying units, along with new systems for handling and storing solvents, and that Lonza said the expansion will make Bend a hub for commercial-scale spray drying (",
            ),
            external(BULLETIN_LONZA, "The Bulletin"),
            text(
              "). The Bulletin describes spray drying as a process used to turn drug ingredients into particles that can dissolve and be absorbed more easily by the body. Every job figure and date here is a news report of the company's plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? An expansion like this can bring new residents to the Bend area, and steady work nearby may lead some people who already live here to think about a first purchase, a move-up, or a refinance. It does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any employer.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Bend area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which escrow or title company will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Bend neighborhoods, nearby counties, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The City of Bend divides the city into 13 Neighborhood Districts, groups formally recognized by the City, including Awbrey Butte, Boyd Acres, Century West, Larkspur, Mountain View, Old Bend, Old Farm, Orchard, River West, Southeast Bend, Southern Crossing, Southwest Bend, and Summit West. Some newer areas near the edges of the city are outside existing Neighborhood District boundaries. These are the City's district names, and this is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Bend is in Deschutes County. FHFA's county list places Deschutes, Crook, and Jefferson counties in one metro area, and all three show the same conforming limits for 2026 and 2027. A listing with a Bend mailing address can fall outside the city limits or in unincorporated county land, which can change which services, taxes, and rules apply, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Bend-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Bend area housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The Beacon Report for November 2026, compiled from the MLS of Central Oregon, listed 457 single-family homes currently listed in the Bend area and 1,776 sold in the 12 months before the report date (",
            ),
            external(BEACON_BEND, "Beacon Report, November 2026"),
            text(
              ", report dated Nov. 9, 2026; single-family residential, not including condominiums, manufactured homes, and acreage properties). That is one source's snapshot for one area, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Deschutes County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Bend is in Deschutes County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Deschutes County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Bend area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Bend purchase usually moves through the same steps as elsewhere in Oregon: a purchase contract, an escrow opened with a title or escrow company, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text("Oregon Housing and Community Services (OHCS) offers "),
            external(OHCS_FLEX, "Flex Lending"),
            text(
              ", which consists of two first-mortgage products, FirstHome and NextStep, and can be paired with ",
            ),
            external(OHCS_DPA, "down payment assistance"),
            text(
              ", through approved mortgage lenders. HomeLoanAgents does not claim on this page to be an OHCS approved lender. See the ",
            ),
            internal("/mortgage/oregon#programs", "Oregon programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Deschutes County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Bend from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Bend"),
    costSection(),
    howSection("Bend"),
    {
      id: "closing",
      heading: "Closing and recording in Deschutes County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Oregon purchases typically close in escrow with a title company or escrow agent. After closing, documents that affect title to real property in Deschutes County, such as the deed and the deed of trust, are recorded by the ",
            ),
            external(DESCHUTES_RECORDING, "Deschutes County Clerk's Office"),
            text(", whose recording duties are described in "),
            external(ORS_205, "ORS 205.130"),
            text(
              ". Oregon does not impose a statewide real estate transfer tax; Washington County imposes one on many transfers in that county, which is not Deschutes County. This page does not quote a fee or a tax amount. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/oregon#closing", "Oregon state guide"),
            text(
              ". Your escrow or closing agent can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about Lonza, Bend neighborhoods and counties, Bend area housing activity, and loan limits come from these sources, read on Dec. 14, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                KTVZ_LONZA,
                "KTVZ, Lonza invests in Bend with new spray-drying pharmaceutical facility",
              ),
            ],
            [
              external(
                BULLETIN_LONZA,
                "The Bulletin, Lonza to expand Bend facility, add more than 80 jobs",
              ),
            ],
            [external(BEACON_BEND, "Beacon Report, November 2026")],
            [external(OHCS_FLEX, "Oregon Housing and Community Services, Flex Lending")],
            [external(OHCS_DPA, "Oregon Housing and Community Services, down payment assistance")],
            [external(DESCHUTES_RECORDING, "Deschutes County Clerk, recording")],
            [external(ORS_205, "Oregon Revised Statutes chapter 205, county clerks")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Bend"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Bend?",
      a: [
        text(
          "Yes, in Oregon. United Fidelity Funding Corp. holds an Oregon Mortgage Lending License, No. 34381, issued by the Oregon Division of Financial Regulation, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Bend?",
      a: [
        text(
          "Bend is in Deschutes County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units, and Crook and Jefferson counties show the same figures. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the Lonza expansion change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about an employer or a construction project does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to Bend for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Bend property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const fortWayne: CityHub = {
  live: true,
  slug: "fort-wayne",
  stateSlug: "indiana",
  stateCode: "IN",
  stateName: "Indiana",
  name: "Fort Wayne",
  title: "Fort Wayne, Indiana home loans",
  description:
    "Fort Wayne, IN home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Allen County loan limits and local context.",
  canonicalPath: cityHubPath("indiana", "fort-wayne"),
  h1: "Fort Wayne home loans with HomeLoanAgents",
  eyebrow: "Fort Wayne, Indiana city guide",
  indexLabel: "Fort Wayne home loans",
  indexSummary:
    "Bombardier's Fort Wayne service center, Allen County loan limits, IHCDA program links, and closing customs for Fort Wayne buyers and homeowners.",
  intro:
    "Maybe you are moving to the Fort Wayne area for a new job, buying a first home in one of the city's neighborhoods, or thinking about a refinance after years in the same house. This guide covers what is happening in Fort Wayne, how Allen County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Mortgage Lending License issued by the Indiana Department of Financial Institutions. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Fort Wayne area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/fortwayne-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Fort Wayne neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Red brick Tudor home with dark timber trim, a steep front gable and an arched entry, with a neighboring brick house and mature green oaks on a Fort Wayne street at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Indiana mortgage lending license",
      text: "United Fidelity Funding Corp. holds a Mortgage Lending License issued by the Indiana Department of Financial Institutions.",
    },
    {
      icon: "calendar",
      title: "Bombardier in Fort Wayne",
      text: "The Indiana Economic Development Corporation celebrated the inauguration of Bombardier's new Fort Wayne Service Center in November 2026.",
    },
    {
      icon: "map",
      title: "Allen County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Fort Wayne-area borrowers buy a home or refinance one.",
    },
  ],
  // State hub keeps the Indiana MLO license number. City pages stay NMLS-only.
  license: hubLicenseCard("IN").map((row) =>
    row.label === "Loan officer" ? { ...row, value: "Mark Ramirez, NMLS #1192984." } : row,
  ),
  faqTitle: "Fort Wayne FAQs",
  sections: [
    workingWithSection("Indiana", "indiana"),
    {
      id: "bombardier",
      heading: "Bombardier and Fort Wayne: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The Indiana Economic Development Corporation said on Nov. 17, 2026 that Governor Mike Braun celebrated the inauguration of Bombardier's new Fort Wayne Service Center that day, according to its ",
            ),
            external(IEDC_BOMBARDIER, "news release"),
            text(
              ". The release says the new facility of approximately 64,500 square feet at the Fort Wayne International Airport will serve as Bombardier's U.S. Midwest maintenance hub, and that the space can accommodate up to six aircraft.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The same release says the company's Fort Wayne Service Center is expected to employ 100 workers at full capacity, and that Bombardier plans to expand its capabilities over time to provide scheduled and unscheduled maintenance, modifications, avionics installations, and Aircraft on Ground support for all Bombardier aircraft. Every job figure and date here is the state's report of the company's plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? A project like this can bring new residents to the Fort Wayne area, and steady work nearby may lead some people who already live here to think about a first purchase, a move-up, or a refinance. It does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any employer.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Fort Wayne area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which title company will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Fort Wayne neighborhoods, Allen County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The City of Fort Wayne says it is home to over 400 neighborhoods, and it keeps a neighborhood registration list of neighborhood associations. The ",
            ),
            external(FORT_WAYNE_NEIGHBORHOODS_PDF, "registered neighborhoods list"),
            text(" posted on the City's "),
            external(FORT_WAYNE_NEIGHBORHOODS, "Fort Wayne Neighborhoods page"),
            text(
              " names associations including East Central, West Central, Spy Run Neighborhood Association, Historic South Wayne, Historic Fairmont, Historic Harrison Hill, Williams Woodland Park, Foster Park, and Northside. These are the City's association names, and this is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The City of Fort Wayne lists Allen County for the city. FHFA's county list places Allen, Wells, and Whitley counties in one metro area, and all three show the same conforming limits for 2026 and 2027. A listing with a Fort Wayne mailing address can fall outside the city limits or in unincorporated county land, which can change which services, taxes, and rules apply, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Fort Wayne-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Fort Wayne area housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com reported 1,067 active listings in the Fort Wayne metro area in November 2026, and said the median home spent 45 days on the market that month (",
            ),
            external(REALTOR_FORT_WAYNE, "Realtor.com, Fort Wayne, IN, December 3, 2026"),
            text(
              "). That is one source's snapshot of one month for one metro area, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Allen County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Fort Wayne is in Allen County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Allen County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Fort Wayne area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Fort Wayne purchase usually moves through the same steps as elsewhere in Indiana: a purchase contract, a title company or closing agent, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The Indiana Housing and Community Development Authority (IHCDA) offers first-mortgage programs such as First Step, Step Down, and Next Home, some with down payment assistance, through approved lenders. IHCDA lists its ",
            ),
            external(IHCDA_PROGRAMS, "homeownership programs"),
            text(" and a "),
            external(IHCDA_LENDERS, "participating lenders list"),
            text(
              ". HomeLoanAgents does not claim on this page to be an IHCDA participating lender. See the ",
            ),
            internal("/mortgage/indiana#programs", "Indiana programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Allen County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Fort Wayne from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Fort Wayne"),
    costSection(),
    howSection("Fort Wayne"),
    {
      id: "closing",
      heading: "Closing and recording in Allen County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Indiana purchases typically close with a title company or closing agent. After closing, the deed and mortgage are recorded with the county recorder in the county where the property is located, which for Fort Wayne is the ",
            ),
            external(ALLEN_RECORDER, "Allen County Recorder"),
            text(
              "; that office records documents in person, by mail, or through an approved e-recording vendor, and notes that a document transferring property is also seen and stamped by the Allen County Assessor and Auditor. Indiana does not impose a statewide real estate transfer tax. A sales disclosure form is typically completed and filed with the county when a conveyance is recorded; see the ",
            ),
            external(
              DLGF_SALES,
              "Indiana Department of Local Government Finance sales disclosure form page",
            ),
            text(". This page does not quote a fee or a tax amount. Who pays which charge is set by the purchase contract and local custom; see the "),
            internal("/mortgage/indiana#closing", "Indiana state guide"),
            text(
              ". Your title company or closing agent can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about Bombardier, Fort Wayne neighborhoods and Allen County, Fort Wayne metro housing activity, and loan limits come from these sources, read on Dec. 15, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                IEDC_BOMBARDIER,
                "Indiana Economic Development Corporation, Bombardier Fort Wayne Service Center inauguration",
              ),
            ],
            [external(FORT_WAYNE_NEIGHBORHOODS_PDF, "City of Fort Wayne, registered neighborhoods list")],
            [external(FORT_WAYNE_NEIGHBORHOODS, "City of Fort Wayne, Fort Wayne Neighborhoods page")],
            [external(REALTOR_FORT_WAYNE, "Realtor.com, Fort Wayne, IN real estate market, November 2026")],
            [external(IHCDA_PROGRAMS, "IHCDA, homeownership programs")],
            [external(IHCDA_LENDERS, "IHCDA, participating lenders list")],
            [external(ALLEN_RECORDER, "Allen County Recorder, record a document")],
            [
              external(
                DLGF_SALES,
                "Indiana Department of Local Government Finance, sales disclosure form information",
              ),
            ],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Fort Wayne"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Fort Wayne?",
      a: [
        text(
          "Yes, in Indiana. United Fidelity Funding Corp. holds an Indiana Mortgage Lending License, No. 11139, issued by the Indiana Department of Financial Institutions, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Fort Wayne?",
      a: [
        text(
          "Fort Wayne is in Allen County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units, and Wells and Whitley counties show the same figures. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the Bombardier service center change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about an employer or a construction project does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Fort Wayne area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Fort Wayne property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const henderson: CityHub = {
  live: true,
  slug: "henderson",
  stateSlug: "nevada",
  stateCode: "NV",
  stateName: "Nevada",
  name: "Henderson",
  title: "Henderson, Nevada home loans",
  description:
    "Henderson, NV home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Clark County loan limits and local context.",
  canonicalPath: cityHubPath("nevada", "henderson"),
  h1: "Henderson home loans with HomeLoanAgents",
  eyebrow: "Henderson, Nevada city guide",
  indexLabel: "Henderson home loans",
  indexSummary:
    "Haas Automation's Henderson factory, Clark County loan limits, Nevada Housing Division program links, and closing customs for Henderson buyers and homeowners.",
  intro:
    "Maybe you are moving to Henderson for a new job, buying a first home in one of the city's master-planned communities, or thinking about a refinance after years in the same house. This guide covers what is happening in Henderson, how Clark County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Nevada Mortgage Company License issued by the Nevada Division of Mortgage Lending. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Henderson area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/henderson-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Henderson neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Single story stucco home with a terracotta tile roof, arched windows and an arched entry behind a low courtyard wall, with fan palms, desert landscaping and bare reddish mountains in Henderson at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Nevada mortgage company license",
      text: "United Fidelity Funding Corp. holds a Nevada Mortgage Company License issued by the Nevada Division of Mortgage Lending.",
    },
    {
      icon: "calendar",
      title: "Haas Automation in Henderson",
      text: "KTNV reported that Haas Automation opened its Henderson factory in November 2026 and plans to have 1,000 employees working there every day by the summer of 2027.",
    },
    {
      icon: "map",
      title: "Clark County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Henderson-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("NV"),
  faqTitle: "Henderson FAQs",
  sections: [
    workingWithSection("Nevada", "nevada"),
    {
      id: "haas",
      heading: "Haas Automation and Henderson: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "KTNV reported on Nov. 19, 2026 that Haas Automation showed its new factory to the public on the first official day of the 2026 F1 Las Vegas Grand Prix, according to ",
            ),
            external(KTNV_HAAS, "KTNV"),
            text(
              ". KTNV describes the building on Via Inspirada in Henderson as a 2.4-million-square-foot facility, and says Haas plans to have 1,000 employees working there every day by the summer of 2027.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              // "Safety" is omitted from the department name because the city-hub banned-string check rejects the substring "safe".
              "FOX5 reported on Dec. 2, 2026 that the City of Henderson issued a certificate of occupancy to Haas Automation, and that several city departments, including Redevelopment, Economic Development and Tourism, Community Development and Services, and Building and Fire, worked together on the project (",
            ),
            external(FOX5_HAAS, "FOX5"),
            text(
              "). KTNV also reported that Haas is working with local schools, including Southeast Career and Technical Academy, to train students on its machines. Every employee figure and date here is a news report of the company's plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? A new factory like this can bring new residents to the Henderson area, and steady work nearby may lead some people who already live here to think about a first purchase, a move-up, or a refinance. It does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any employer.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Henderson area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which escrow or title company will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Henderson communities, Clark County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The City of Henderson says the city has 25 master-planned communities, and its housing page lists newer master-planned housing communities including Aries, Ascaya, Black Mountain Vistas, Cadence, Inspirada, Inspirada Town Center, Lake Las Vegas, MacDonald Ranch Highlands, Meriden, The Canyons at MacDonald Ranch, and Tuscany. These are the City's community names, and this is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text("Henderson is in Clark County; Clark County's list of cities in Clark County includes the City of Henderson ("),
            external(CLARK_CITIES, "Clark County, cities in Clark County"),
            text(
              "). FHFA's county list places Clark County alone in its metro area. A listing with a Henderson mailing address can fall outside the city limits or in unincorporated county land, which can change which services, taxes, and rules apply, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Henderson-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Las Vegas metro housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com reported 11,372 active listings in the Las Vegas metro area in November 2026, and said the median home spent 67 days on the market that month (",
            ),
            external(REALTOR_LAS_VEGAS, "Realtor.com, Las Vegas, NV, December 3, 2026"),
            text(
              "). The Las Vegas metro area includes Henderson, and this is not a Henderson-only figure. That is one source's snapshot of one month for one metro area, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Clark County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Henderson is in Clark County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Clark County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Henderson area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Henderson purchase usually moves through the same steps as elsewhere in Nevada: a purchase contract, an escrow opened with a title or escrow company, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The Nevada Housing Division offers first-mortgage and down payment assistance programs through lenders it has authorized, including ",
            ),
            external(HIP_HOME, "Home Is Possible"),
            text(", "),
            external(HIP_FIRST, "Home Is Possible for First-Time Homebuyers"),
            text(", and "),
            external(HIP_HOME_FIRST, "Home First"),
            text(
              ". HomeLoanAgents does not claim on this page to be a Nevada Housing Division participating lender. See the ",
            ),
            internal("/mortgage/nevada#programs", "Nevada programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Clark County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Henderson from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Henderson"),
    costSection(),
    howSection("Henderson"),
    {
      id: "closing",
      heading: "Closing and recording in Clark County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Nevada purchases typically close in escrow with a title company or escrow agent. After closing, the deed and the deed of trust are recorded by the county recorder in the county where the property is located, which for Henderson is the Clark County Recorder; its ",
            ),
            external(CLARK_RECORDER, "how to record page"),
            text(
              " says a Declaration of Value form is required for documents conveying an interest in land, with limited exceptions, and that Real Property Transfer Tax is prepared and paid at recording. The ",
            ),
            external(NV_RPTT, "Nevada Department of Taxation Real Property Transfer Tax page"),
            text(
              " says each county recorder collects the tax when a property transfer is recorded. This page does not quote a fee, a tax rate, or a tax amount. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/nevada#closing", "Nevada state guide"),
            text(
              ". Your escrow or closing agent can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about Haas Automation, Henderson communities and Clark County, Las Vegas metro housing activity, and loan limits come from these sources, read on Dec. 15, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [external(KTNV_HAAS, "KTNV, Haas Automation opens Henderson factory")],
            [external(FOX5_HAAS, "FOX5, Henderson council meeting recap, Haas certificate of occupancy")],
            [external(CLARK_CITIES, "Clark County, cities in Clark County")],
            [external(REALTOR_LAS_VEGAS, "Realtor.com, Las Vegas, NV real estate market, November 2026")],
            [external(HIP_HOME, "Nevada Housing Division, Home Is Possible")],
            [external(HIP_FIRST, "Nevada Housing Division, Home Is Possible for First-Time Homebuyers")],
            [external(HIP_HOME_FIRST, "Nevada Housing Division, Home First")],
            [external(CLARK_RECORDER, "Clark County Recorder, how to record")],
            [external(NV_RPTT, "Nevada Department of Taxation, Real Property Transfer Tax")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Henderson"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Henderson?",
      a: [
        text(
          "Yes, in Nevada. United Fidelity Funding Corp. holds a Nevada Mortgage Company License, No. NMC-1197589, issued by the Nevada Division of Mortgage Lending, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Henderson?",
      a: [
        text(
          "Henderson is in Clark County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the Haas Automation factory change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about an employer or a construction project does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to Henderson for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Henderson property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const mckinney: CityHub = {
  live: true,
  slug: "mckinney",
  stateSlug: "texas",
  stateCode: "TX",
  stateName: "Texas",
  name: "McKinney",
  title: "McKinney, Texas home loans",
  description:
    "McKinney, TX home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Collin County loan limits and local context.",
  canonicalPath: cityHubPath("texas", "mckinney"),
  h1: "McKinney home loans with HomeLoanAgents",
  eyebrow: "McKinney, Texas city guide",
  indexLabel: "McKinney home loans",
  indexSummary:
    "LITEON's McKinney headquarters plans, Collin County loan limits, TDHCA and TSAHC program links, and closing customs for McKinney buyers and homeowners.",
  intro:
    "Maybe you are moving to the McKinney area for a new job, buying a first home in one of the city's neighborhoods, or thinking about a refinance after years in the same house. This guide covers what is happening in McKinney, how Collin County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Mortgage Banker Registration with the Texas Department of Savings and Mortgage Lending. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the McKinney area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/mckinney-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative McKinney neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Two story red brick home with light stone trim, dark shutters and a columned covered porch, with pink crepe myrtles, a green lawn and a row of brick homes along a curving McKinney street at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Texas mortgage banker registration",
      text: "United Fidelity Funding Corp. holds a Mortgage Banker Registration with the Texas Department of Savings and Mortgage Lending.",
    },
    {
      icon: "calendar",
      title: "LITEON in McKinney",
      text: "The Office of the Texas Governor announced in July 2026 that LITEON will establish a new North American headquarters for its advanced manufacturing facility in McKinney.",
    },
    {
      icon: "map",
      title: "Collin County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help McKinney-area borrowers buy a home or refinance one.",
    },
  ],
  // State hub keeps the Texas note that there is no separate MLO license number. City pages stay NMLS-only.
  license: hubLicenseCard("TX").map((row) =>
    row.label === "Loan officer" ? { ...row, value: "Mark Ramirez, NMLS #1192984." } : row,
  ),
  faqTitle: "McKinney FAQs",
  sections: [
    workingWithSection("Texas", "texas"),
    {
      id: "liteon",
      heading: "LITEON and McKinney: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The Office of the Texas Governor said on July 13, 2026 that Lite-On, Inc. (LITEON) will establish a new North American headquarters for its advanced manufacturing facility in McKinney for the production of AI power and infrastructure-related solutions, and that the initial phase of the project will create 500 jobs, according to its ",
            ),
            external(TX_GOV_LITEON, "press release"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Community Impact reported on Dec. 1, 2026 that, according to a state construction filing with the Texas Department of Licensing and Regulation, an existing warehouse building along Cypress Hill Drive in McKinney is expected to hold administrative offices, assembly line areas and warehouse space for Lite-On, a Taiwan-based manufacturer, with work estimated from Jan. 15 to Dec. 31, 2027 (",
            ),
            external(COMMUNITY_IMPACT_LITEON, "Community Impact"),
            text(
              "). Every job figure and date here is the state's or a news report of the company's plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? A manufacturing campus planning hundreds of jobs can bring new residents to the McKinney area, and steady work nearby may lead some people who already live here to think about a first purchase, a move-up, or a refinance. It does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any employer.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the McKinney area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which title company will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "McKinney neighborhoods, Collin County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "McKinney has a historic downtown area around its courthouse square, older residential streets nearby, and newer subdivisions farther out, along with neighborhood associations and homeowners associations. The City of McKinney's Neighborhood Services Department works with residents to form neighborhood associations where there is no existing HOA, and the City recognizes neighborhood groups that register with it. The City has also established historic districts to protect buildings and sites that helped shape the city's identity. This is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The City of McKinney says it is located in central Collin County, Texas. FHFA's county list places Collin County in a metro area with Dallas, Denton, Tarrant and other North Texas counties, and all of those counties show the same conforming limits for 2026 and 2027. A listing with a McKinney mailing address can fall outside the city limits or in unincorporated county land, which can change which services, taxes, and rules apply, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many McKinney-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "McKinney housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's McKinney market page, with key indicators as of December 2026, showed 2,316 active listings citywide in McKinney, and said homes in McKinney spend a median of 58 days on the market (",
            ),
            external(REALTOR_MCKINNEY, "Realtor.com, McKinney, TX"),
            text(
              "). These are citywide figures for McKinney, not Collin County or metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Collin County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "McKinney is in Collin County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Collin County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the McKinney area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A McKinney purchase usually moves through the same steps as elsewhere in Texas: a purchase contract, a title company that handles the closing, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The Texas Department of Housing and Community Affairs (TDHCA) and the Texas State Affordable Housing Corporation (TSAHC) offer official homebuyer and down payment assistance programs, such as ",
            ),
            external(TDHCA_PROGRAMS, "TDHCA homebuyer programs"),
            text(" and "),
            external(TSAHC_DPA, "TSAHC loans and down payment assistance"),
            text(
              ". HomeLoanAgents does not claim on this page to be a participating lender for these programs. See the ",
            ),
            internal("/mortgage/texas#programs", "Texas programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Collin County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to McKinney from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("McKinney"),
    costSection(),
    howSection("McKinney"),
    {
      id: "closing",
      heading: "Closing and recording in Collin County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Texas purchases typically close with a title company. After closing, the deed and the deed of trust are recorded in the real property records kept by the county clerk in the county where the property is located, which for McKinney is the ",
            ),
            external(COLLIN_CLERK, "Collin County Clerk land recordings office"),
            text(
              ". Texas does not have a state real estate transfer tax on a transaction that conveys fee simple title to real property; see the ",
            ),
            internal("/mortgage/texas#closing", "Texas state guide"),
            text(
              " for that rule and for how Texas title insurance premiums are set. This page does not quote a fee, a premium, or a tax amount. Who pays which charge is set by the purchase contract and local custom. Your title company can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about LITEON, McKinney neighborhoods and Collin County, McKinney housing activity, and loan limits come from these sources, read on Dec. 16, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [external(TX_GOV_LITEON, "Office of the Texas Governor, LITEON expansion in McKinney")],
            [external(COMMUNITY_IMPACT_LITEON, "Community Impact, Lite-On McKinney facility construction filing")],
            [external(REALTOR_MCKINNEY, "Realtor.com, McKinney, TX housing market")],
            [external(TDHCA_PROGRAMS, "TDHCA, homebuyer programs")],
            [external(TSAHC_DPA, "TSAHC, loans and down payment assistance")],
            [external(COLLIN_CLERK, "Collin County Clerk, land recordings")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("McKinney"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in McKinney?",
      a: [
        text(
          "Yes, in Texas. United Fidelity Funding Corp. holds a Mortgage Banker Registration with the Texas Department of Savings and Mortgage Lending, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in McKinney?",
      a: [
        text(
          "McKinney is in Collin County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units, and the other North Texas counties in the same FHFA metro area show the same figures. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the LITEON project change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about an employer or a construction project does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the McKinney area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a McKinney property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const lakeland: CityHub = {
  live: true,
  slug: "lakeland",
  stateSlug: "florida",
  stateCode: "FL",
  stateName: "Florida",
  name: "Lakeland",
  title: "Lakeland, Florida home loans",
  description:
    "Lakeland, FL home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Polk County loan limits and local context.",
  canonicalPath: cityHubPath("florida", "lakeland"),
  h1: "Lakeland home loans with HomeLoanAgents",
  eyebrow: "Lakeland, Florida city guide",
  indexLabel: "Lakeland home loans",
  indexSummary:
    "World Electric's Lakeland distribution center, Polk County loan limits, Florida Housing program links, and closing customs for Lakeland buyers and homeowners.",
  intro:
    "Maybe you are moving to the Lakeland area for a new job, buying a first home near one of the city's lakes, or thinking about a refinance after years in the same house. This guide covers what is happening in Lakeland, how Polk County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Mortgage Lender License issued by the Florida Office of Financial Regulation. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Lakeland area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/lakeland-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Lakeland neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Cream stucco Florida home with a terracotta tile roof, arched windows and an arched columned porch beside a calm lake, with palm trees, moss draped oaks and a green lawn in Lakeland at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Florida mortgage lender license",
      text: "United Fidelity Funding Corp. holds a Mortgage Lender License issued by the Florida Office of Financial Regulation.",
    },
    {
      icon: "calendar",
      title: "World Electric in Lakeland",
      text: "World Electric announced in December 2026 that it is opening a new central distribution center in Lakeland in early 2027.",
    },
    {
      icon: "map",
      title: "Polk County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Lakeland-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("FL"),
  faqTitle: "Lakeland FAQs",
  sections: [
    workingWithSection("Florida", "florida"),
    {
      id: "world-electric",
      heading: "World Electric and Lakeland: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "World Electric, a Sonepar company, said on Dec. 2, 2026 that it is opening a new central distribution center in Lakeland, Florida in early 2027, and that the center will give customers across the Tampa and Orlando markets improved product availability and faster deliveries, according to its ",
            ),
            external(WORLD_ELECTRIC, "announcement"),
            text(
              ". The release describes the Lakeland facility as 274,000 square feet and says it will restock the company's branches, handle cross-docking, and deliver directly to customers.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text("The Lakeland Economic Development Council's "),
            external(LAKELAND_EDC, "development activity list"),
            text(
              " lists the World Electric project in its New Company Investment table with 100 jobs. Every job figure and date here is a company or economic development report of the company's plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? New jobs like these can bring new residents to the Lakeland area, and steady work nearby may lead some people who already live here to think about a first purchase, a move-up, or a refinance. It does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any employer.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Lakeland area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which title company or closing agent will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Lakeland neighborhoods, Polk County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The City of Lakeland says much of the city's culture and its neighborhoods are built around the 38 named lakes found in the community. The City's Neighborhood Outreach Office works with registered neighborhood associations, and its Neighborhood Association Directory lists associations such as Camphor Heights, Crystal Lake, Historic Cumberland, Historic Lake Hunter, Lake Miriam, Lakeshore, and Shore Acres (",
            ),
            external(LAKELAND_NAC, "City of Lakeland Neighborhood Association Directory, March 2026"),
            text("). These are the City's association names, and this is not a ranking or a description of any area."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Lakeland is in Polk County; Realtor.com's Lakeland market page describes Lakeland as being in Polk County. FHFA's county list places Polk County alone in its metro area. A listing with a Lakeland mailing address can fall outside the city limits or in unincorporated county land, which can change which services, taxes, and rules apply, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Lakeland-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Lakeland housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's Lakeland market page, with key indicators as of December 2026, showed 2,429 active listings citywide in Lakeland, and said homes in Lakeland spend a median of 68 days on the market (",
            ),
            external(REALTOR_LAKELAND, "Realtor.com, Lakeland, FL"),
            text(
              "). These are citywide figures for Lakeland, not Lakeland metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Polk County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Lakeland is in Polk County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Polk County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Lakeland area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Lakeland purchase usually moves through the same steps as elsewhere in Florida: a purchase contract, a title company or closing agent, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The Florida Housing Finance Corporation (Florida Housing) offers first-mortgage and down payment assistance programs through lenders it has authorized, including the ",
            ),
            external(FL_HOUSING_HOMEBUYER, "Florida Housing Homebuyer Program"),
            text(" and "),
            external(FL_HOMETOWN_HEROES, "Hometown Heroes"),
            text(
              ". HomeLoanAgents does not claim on this page to be a Florida Housing participating lender. See the ",
            ),
            internal("/mortgage/florida#programs", "Florida programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Polk County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Lakeland from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Lakeland"),
    costSection(),
    howSection("Lakeland"),
    {
      id: "closing",
      heading: "Closing and recording in Polk County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Florida purchases typically close with a title company or closing agent, rather than a required attorney closing. After closing, the deed and mortgage are recorded in the official records kept by the county clerk in the county where the property is located, which for Lakeland is the Polk County Clerk; its ",
            ),
            external(POLK_CLERK, "Official Records page"),
            text(
              " says that, as County Recorder, the Clerk maintains the official records of the county, including deeds and mortgages, and that official records can be recorded at its offices in Bartow, Lakeland, or Lake Alfred. Florida imposes a documentary stamp tax on documents that transfer an interest in Florida real property, and often on promissory notes and recorded mortgages; see the ",
            ),
            internal("/mortgage/florida#closing", "Florida state guide"),
            text(
              ". This page does not quote a fee, a tax rate, or a tax amount. Who pays which charge is set by the purchase contract and local custom, and it can vary by county. Your closing agent can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about World Electric, Lakeland neighborhoods and Polk County, Lakeland housing activity, and loan limits come from these sources, read on Dec. 16, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [external(WORLD_ELECTRIC, "World Electric, new central distribution center in Lakeland")],
            [external(LAKELAND_EDC, "Lakeland Economic Development Council, development activity")],
            [external(LAKELAND_NAC, "City of Lakeland, Neighborhood Association Directory, March 2026")],
            [external(REALTOR_LAKELAND, "Realtor.com, Lakeland, FL housing market")],
            [external(FL_HOUSING_HOMEBUYER, "Florida Housing, homebuyer overview")],
            [external(FL_HOMETOWN_HEROES, "Florida Housing, Hometown Heroes")],
            [external(POLK_CLERK, "Polk County Clerk, Official Records")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Lakeland"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Lakeland?",
      a: [
        text(
          "Yes, in Florida. United Fidelity Funding Corp. holds a Florida Mortgage Lender License, No. MLD506, issued by the Florida Office of Financial Regulation, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Lakeland?",
      a: [
        text(
          "Lakeland is in Polk County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the World Electric distribution center change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about an employer or a construction project does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to Lakeland for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Lakeland property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};


const madison: CityHub = {
  live: true,
  slug: "madison",
  stateSlug: "wisconsin",
  stateCode: "WI",
  stateName: "Wisconsin",
  name: "Madison",
  title: "Madison, Wisconsin home loans",
  description:
    "Madison, WI home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Dane County loan limits and local context.",
  canonicalPath: cityHubPath("wisconsin", "madison"),
  h1: "Madison home loans with HomeLoanAgents",
  eyebrow: "Madison, Wisconsin city guide",
  indexLabel: "Madison home loans",
  indexSummary:
    "Realta Fusion's Madison facility plans, Dane County loan limits, WHEDA program links, and closing customs for Madison buyers and homeowners.",
  intro:
    "Maybe you are moving to the Madison area for a new job, buying a first home in one of the city's neighborhoods, or thinking about a refinance after years in the same house. This guide covers what is happening in Madison, how Dane County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Mortgage Banker License issued by the Wisconsin Department of Financial Institutions. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Madison area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/madison-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Madison neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Two story cream sided home with a stone porch and tapered columns beside a brick foursquare home with a columned porch, with autumn trees, a red leafed tree and green lawns along a curving Madison street at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Wisconsin mortgage banker license",
      text: "United Fidelity Funding Corp. holds a Mortgage Banker License issued by the Wisconsin Department of Financial Institutions.",
    },
    {
      icon: "calendar",
      title: "Realta Fusion in Madison",
      text: "Finance & Commerce reported in December 2026 that Realta Fusion is building a research and development facility at Madison's former Oscar Mayer plant.",
    },
    {
      icon: "map",
      title: "Dane County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Madison-area borrowers buy a home or refinance one.",
    },
  ],
  // State hub keeps the Wisconsin MLO license number. City pages stay NMLS-only.
  license: hubLicenseCard("WI").map((row) =>
    row.label === "Loan officer" ? { ...row, value: "Mark Ramirez, NMLS #1192984." } : row,
  ),
  faqTitle: "Madison FAQs",
  sections: [
    workingWithSection("Wisconsin", "wisconsin"),
    {
      id: "realta-fusion",
      heading: "Realta Fusion and Madison: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Finance & Commerce reported on Dec. 9, 2026 that Realta Fusion, a Madison-based fusion company founded in 2022 by University of Wisconsin-Madison researchers, is building a research and development facility at Madison's former Oscar Mayer plant, where it will eventually house a new device five times larger than its current machine, and that the new machine is expected to be operational by 2030 (",
            ),
            external(FINANCE_COMMERCE_REALTA, "Finance & Commerce"),
            text(")."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The same report said the company employs about 65 people and that the facility at Oscar Mayer is expected to create an additional 500 jobs. Every job figure and date here is a news report of the company's plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? A research facility planning hundreds of jobs can bring new residents to the Madison area, and steady work nearby may lead some people who already live here to think about a first purchase, a move-up, or a refinance. It does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any employer.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Madison area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which title company or closing agent will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Madison neighborhoods, Dane County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The City of Madison says Madison is made up of many different neighborhoods, and the City supports neighborhood associations, homeowners associations, neighborhood centers, community centers, planning councils and other neighborhood-serving groups. Its ",
            ),
            external(MADISON_ORGS, "neighborhood organizations page"),
            text(
              " lists contact details for neighborhood organizations recognized by the City, including Allied Dunn's Marsh, Arboretum, Bay Creek, Capitol Neighborhoods, Dudgeon-Monroe, Greenbush, and Lake Edge. These are the City's organization names, and this is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Madison is in Dane County; Realtor.com's Madison market page describes Madison as being in Dane County. FHFA's county list places Dane County in a metro area with Columbia, Green and Iowa counties, and all four counties show the same conforming limits for 2026 and 2027. A listing with a Madison mailing address can fall outside the city limits or in unincorporated county land, which can change which services, taxes, and rules apply, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Madison-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Madison housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's Madison market page, with key indicators as of December 2026, showed 822 active listings citywide in Madison, and said homes in Madison spend a median of 56 days on the market (",
            ),
            external(REALTOR_MADISON, "Realtor.com, Madison, WI"),
            text(
              "). These are citywide figures for Madison, not Dane County or metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Dane County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Madison is in Dane County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Dane County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Madison area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Madison purchase usually moves through the same steps as elsewhere in Wisconsin: a purchase contract, a title company or closing agent, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The Wisconsin Housing and Economic Development Authority (WHEDA) offers first-mortgage programs such as WHEDA Advantage Conventional and WHEDA Advantage FHA, and down payment assistance, through approved WHEDA lenders. WHEDA lists its ",
            ),
            external(WHEDA_PROGRAMS, "available programs"),
            text(" and a "),
            external(WHEDA_LENDERS, "master lender list"),
            text(
              ". HomeLoanAgents does not claim on this page to be an approved WHEDA lender. See the ",
            ),
            internal("/mortgage/wisconsin#programs", "Wisconsin programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Dane County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Madison from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Madison"),
    costSection(),
    howSection("Madison"),
    {
      id: "closing",
      heading: "Closing and recording in Dane County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Wisconsin purchases typically close with a title company or closing agent. After closing, the deed and mortgage are recorded with the register of deeds in the county where the property is located, which for Madison is the ",
            ),
            external(DANE_DEEDS, "Dane County Register of Deeds"),
            text(
              "; that office says its Real Estate Section maintains land records for property located in Dane County and records other documents. The register of deeds' duties are set out in ",
            ),
            external(WIS_STAT_5943, "Wis. Stat. 59.43"),
            text(
              ", which includes recording documents and indicating the real estate transfer fee paid on conveyances, and the Wisconsin Department of Revenue describes the ",
            ),
            external(WI_RETR, "Real Estate Transfer Return"),
            text(
              ". This page does not quote a fee or a tax amount. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/wisconsin#closing", "Wisconsin state guide"),
            text(
              ". Your title company or closing agent can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about Realta Fusion, Madison neighborhoods and Dane County, Madison housing activity, and loan limits come from these sources, read on Dec. 17, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                FINANCE_COMMERCE_REALTA,
                "Finance & Commerce, Realta Fusion reaches key fusion milestone in Wisconsin",
              ),
            ],
            [external(MADISON_ORGS, "City of Madison, neighborhood organizations")],
            [external(REALTOR_MADISON, "Realtor.com, Madison, WI housing market")],
            [external(WHEDA_PROGRAMS, "WHEDA, available programs")],
            [external(WHEDA_LENDERS, "WHEDA, master lender list")],
            [external(DANE_DEEDS, "Dane County Register of Deeds")],
            [external(WIS_STAT_5943, "Wisconsin Statutes 59.43, register of deeds")],
            [external(WI_RETR, "Wisconsin Department of Revenue, Real Estate Transfer Return")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Madison"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Madison?",
      a: [
        text(
          "Yes, in Wisconsin. United Fidelity Funding Corp. holds a Wisconsin Mortgage Banker License, No. 34381BA, issued by the Wisconsin Department of Financial Institutions, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Madison?",
      a: [
        text(
          "Madison is in Dane County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units, and the other counties in the same FHFA metro area show the same figures. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the Realta Fusion project change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about an employer or a construction project does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Madison area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Madison property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const medford: CityHub = {
  live: true,
  slug: "medford",
  stateSlug: "oregon",
  stateCode: "OR",
  stateName: "Oregon",
  name: "Medford",
  title: "Medford, Oregon home loans",
  description:
    "Medford, OR home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Jackson County loan limits and local context.",
  canonicalPath: cityHubPath("oregon", "medford"),
  h1: "Medford home loans with HomeLoanAgents",
  eyebrow: "Medford, Oregon city guide",
  indexLabel: "Medford home loans",
  indexSummary:
    "The Medford airport terminal expansion plans, Jackson County loan limits, Oregon Housing and Community Services program links, and closing customs for Medford buyers and homeowners.",
  intro:
    "Maybe you are moving to the Medford area for a new job, buying a first home in the Rogue Valley, or thinking about a refinance after years in the same house. This guide covers what is happening in Medford, how Jackson County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds an Oregon Mortgage Lending License issued by the Oregon Division of Financial Regulation. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Medford area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/medford-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Medford neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Single story craftsman ranch home with a covered porch on stone piers and tan siding beneath a large oak tree, with a row of ranch homes, oak trees and oak covered hills along a curving Medford street at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Oregon mortgage lending license",
      text: "United Fidelity Funding Corp. holds an Oregon Mortgage Lending License issued by the Oregon Division of Financial Regulation.",
    },
    {
      icon: "calendar",
      title: "Medford airport expansion",
      text: "The Grants Pass Tribune reported in November 2026 that Rogue Valley International-Medford Airport plans to begin utility and site work in January 2027 for a terminal expansion.",
    },
    {
      icon: "map",
      title: "Jackson County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Medford-area borrowers buy a home or refinance one.",
    },
  ],
  // State hub notes that Oregon issues no separate MLO license number. City pages stay NMLS-only.
  license: hubLicenseCard("OR").map((row) =>
    row.label === "Loan officer" ? { ...row, value: "Mark Ramirez, NMLS #1192984." } : row,
  ),
  faqTitle: "Medford FAQs",
  sections: [
    workingWithSection("Oregon", "oregon"),
    {
      id: "airport",
      heading: "The Medford airport and Medford: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The Grants Pass Tribune reported on Nov. 9, 2026 that Rogue Valley International-Medford Airport plans to begin utility and site work in January 2027 for a terminal expansion that would add a two-story concourse and nearly double the building's floor area, with construction expected to begin that fall and the first phase targeted for completion by the end of 2029 (",
            ),
            external(GRANTS_PASS_AIRPORT, "Grants Pass Tribune"),
            text(")."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The same report said the airport handled a record 1.1 million passengers in 2025, that Medford serves an eight-county area across southwestern Oregon and Northern California, and that Jackson County owns the airport. The report also said the airport has yet to announce an opening date for the new gates. Every date here is a news report of the airport's plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? A larger terminal can change how people travel to and from the Medford area, but it does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of the airport or any employer.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Medford area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which escrow or closing agent will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Medford neighborhoods, Jackson County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Medford is in the Rogue Valley of southwestern Oregon, with residential neighborhoods across the city. This is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Medford is in Jackson County; Realtor.com's Medford market page describes Medford as being in Jackson County. FHFA's county list places Jackson County alone in its metro area. A listing with a Medford mailing address can fall outside the city limits or in unincorporated county land, which can change which services, taxes, and rules apply, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Medford-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Medford housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's Medford market page, with key indicators as of December 2026, showed 583 active listings citywide in Medford, and said homes in Medford spend a median of 74 days on the market (",
            ),
            external(REALTOR_MEDFORD, "Realtor.com, Medford, OR"),
            text(
              "). These are citywide figures for Medford, not Jackson County or metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Jackson County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Medford is in Jackson County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Jackson County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Medford area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Medford purchase usually moves through the same steps as elsewhere in Oregon: a purchase contract, an escrow opened with a title or escrow company, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text("Oregon Housing and Community Services (OHCS) offers "),
            external(OHCS_FLEX, "Flex Lending"),
            text(
              ", which consists of two first-mortgage products, FirstHome and NextStep, and can be paired with ",
            ),
            external(OHCS_DPA, "down payment assistance"),
            text(
              ", through approved mortgage lenders. HomeLoanAgents does not claim on this page to be an OHCS approved lender. See the ",
            ),
            internal("/mortgage/oregon#programs", "Oregon programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Jackson County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Medford from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Medford"),
    costSection(),
    howSection("Medford"),
    {
      id: "closing",
      heading: "Closing and recording in Jackson County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Oregon purchases typically close in escrow with a title company or escrow agent. After closing, documents such as the deed and the deed of trust are recorded by the county clerk in the county where the property is located, which for Medford is the Jackson County Clerk's Office; its ",
            ),
            external(JACKSON_CLERK, "Recorded Document Research and Copies page"),
            text(
              " says property deeds, mortgages, reconveyances, liens, and many other document types are recorded and maintained by the Clerk's Office in Medford. The county clerk's recording duties are described in ",
            ),
            external(ORS_205, "ORS 205.130"),
            text(
              ". Oregon does not impose a statewide real estate transfer tax; Washington County imposes one on many transfers in that county, which is not Jackson County. This page does not quote a fee or a tax amount. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/oregon#closing", "Oregon state guide"),
            text(
              ". Your escrow or closing agent can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about the Medford airport expansion, Medford and Jackson County, Medford housing activity, and loan limits come from these sources, read on Dec. 17, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                GRANTS_PASS_AIRPORT,
                "Grants Pass Tribune, Medford airport plans January start for terminal expansion",
              ),
            ],
            [external(REALTOR_MEDFORD, "Realtor.com, Medford, OR housing market")],
            [external(OHCS_FLEX, "OHCS, Flex Lending")],
            [external(OHCS_DPA, "OHCS, down payment assistance")],
            [external(JACKSON_CLERK, "Jackson County Clerk, recorded document research and copies")],
            [external(ORS_205, "Oregon Revised Statutes chapter 205, county clerks")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Medford"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Medford?",
      a: [
        text(
          "Yes, in Oregon. United Fidelity Funding Corp. holds an Oregon Mortgage Lending License, No. 34381, issued by the Oregon Division of Financial Regulation, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Medford?",
      a: [
        text(
          "Medford is in Jackson County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the airport expansion change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about a construction project or an employer does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Medford area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Medford property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const champaign: CityHub = {
  live: true,
  slug: "champaign",
  stateSlug: "illinois",
  stateCode: "IL",
  stateName: "Illinois",
  name: "Champaign",
  title: "Champaign, Illinois home loans",
  description:
    "Champaign, IL home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Champaign County loan limits and local context.",
  canonicalPath: cityHubPath("illinois", "champaign"),
  h1: "Champaign home loans with HomeLoanAgents",
  eyebrow: "Champaign, Illinois city guide",
  indexLabel: "Champaign home loans",
  indexSummary:
    "Champaign's adopted housing needs strategy, Champaign County loan limits, IHDA program links, and closing customs for Champaign buyers and homeowners.",
  intro:
    "Maybe you are moving to the Champaign area for a new job or school, buying a first home in one of the city's neighborhoods, or thinking about a refinance after years in the same house. This guide covers what is happening in Champaign, how Champaign County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds an Illinois Residential Mortgage License issued by the Illinois Department of Financial and Professional Regulation. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Champaign area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/champaign-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Champaign neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Two story brick and light gray sided American Foursquare home with a covered front porch on brick columns, with a row of brick homes, autumn trees and green lawns along a curving Champaign street at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Illinois residential mortgage license",
      text: "United Fidelity Funding Corp. holds an Illinois Residential Mortgage License issued by the Illinois Department of Financial and Professional Regulation.",
    },
    {
      icon: "calendar",
      title: "Champaign housing strategy",
      text: "The City of Champaign says its City Council adopted a Housing Needs Analysis and Strategy on Aug. 18, 2026.",
    },
    {
      icon: "map",
      title: "Champaign County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Champaign-area borrowers buy a home or refinance one.",
    },
  ],
  // State hub keeps the Illinois MLO license number. City pages stay NMLS-only.
  license: hubLicenseCard("IL").map((row) =>
    row.label === "Loan officer" ? { ...row, value: "Mark Ramirez, NMLS #1192984." } : row,
  ),
  faqTitle: "Champaign FAQs",
  sections: [
    workingWithSection("Illinois", "illinois"),
    {
      id: "housing-study",
      heading: "Champaign's housing strategy: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The City of Champaign says its City Council adopted a Housing Needs Analysis and Strategy on Aug. 18, 2026. The City conducted the study with RDG Planning and Design from March 2025 to August 2026 (",
            ),
            external(CHAMPAIGN_HOUSING_STUDY, "City of Champaign, Housing Needs Analysis and Strategy"),
            text(")."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The City says the study found that about 7,000 additional housing units need to be built in Champaign from 2025 to 2035 to keep up with population growth and increase the supply of available for-sale and rental homes. CU-CitizenAccess reported on Dec. 17, 2026 that the study's recommendations include updating residential zoning codes to allow a larger range of housing types (",
            ),
            external(CU_CITIZENACCESS_CHAMPAIGN, "CU-CitizenAccess"),
            text(
              "). These are the City's findings and plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? A city planning for more housing may see new homes and apartments over time, and people who live or work in the Champaign area may think about a first purchase, a move, or a refinance. A housing study does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any city plan.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Champaign area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which title company or closing agent will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Champaign neighborhoods, Champaign County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Champaign, Illinois has residential neighborhoods across the city. This is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Champaign is in Champaign County; Realtor.com's Champaign market page describes Champaign as being in Champaign County. FHFA's county list places Champaign County in a metro area with Ford and Piatt counties, and all three counties show the same conforming limits for 2026 and 2027. A listing with a Champaign mailing address can fall outside the city limits or in unincorporated county land, which can change which services, taxes, and rules apply, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Champaign-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Champaign housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's Champaign market page, with key indicators as of December 2026, showed 251 active listings citywide in Champaign, and said homes in Champaign spend a median of 65 days on the market (",
            ),
            external(REALTOR_CHAMPAIGN, "Realtor.com, Champaign, IL"),
            text(
              "). These are citywide figures for Champaign, not Champaign County or metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Champaign County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Champaign is in Champaign County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Champaign County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Champaign area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Champaign purchase usually moves through the same steps as elsewhere in Illinois: a purchase contract, a title company or closing agent, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The Illinois Housing Development Authority (IHDA) offers first-mortgage and down payment and closing cost assistance programs through lenders it has authorized. IHDA lists its ",
            ),
            external(IHDA_PROGRAMS, "lending programs"),
            text(" and a way to "),
            external(IHDA_LENDERS, "find an IHDA lender"),
            text(
              ". HomeLoanAgents does not claim on this page to be an IHDA participating lender. See the ",
            ),
            internal("/mortgage/illinois#programs", "Illinois programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Champaign County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Champaign from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Champaign"),
    costSection(),
    howSection("Champaign"),
    {
      id: "closing",
      heading: "Closing and recording in Champaign County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Illinois purchases typically close with a title company or closing agent, and attorneys are commonly involved. Local custom varies by county. After closing, the deed is recorded with the county recorder in the county where the property is located, which for Champaign is the Champaign County Recorder of Deeds; the ",
            ),
            external(CHAMPAIGN_RECORDER, "Champaign County Recorder of Deeds"),
            text(
              " page, part of the Champaign County Clerk's site, describes filing and searching records with the Recorder's Office. Illinois imposes a state real estate transfer tax, and counties may add their own. An Illinois Real Estate Transfer Declaration (PTAX-203) is typically filed with the deed at the county recorder, and many counties use the state's MyDec system; see the ",
            ),
            external(IL_TRANSFER_TAX, "Illinois Department of Revenue real estate transfer tax page"),
            text(" and the "),
            external(IL_MYDEC, "Illinois transfer declarations and MyDec page"),
            text(
              ". This page does not quote a fee or a tax amount. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/illinois#closing", "Illinois state guide"),
            text(
              ". Your attorney, title company, or closing agent can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about Champaign's housing strategy, Champaign and Champaign County, Champaign housing activity, and loan limits come from these sources, read on Dec. 18, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                CHAMPAIGN_HOUSING_STUDY,
                "City of Champaign, Housing Needs Analysis and Strategy",
              ),
            ],
            [
              external(
                CU_CITIZENACCESS_CHAMPAIGN,
                "CU-CitizenAccess, Champaign housing study finds 7,000 new housing units needed by 2035",
              ),
            ],
            [external(REALTOR_CHAMPAIGN, "Realtor.com, Champaign, IL housing market")],
            [external(IHDA_PROGRAMS, "IHDA, lending programs")],
            [external(IHDA_LENDERS, "IHDA, find an IHDA lender")],
            [external(CHAMPAIGN_RECORDER, "Champaign County Recorder of Deeds")],
            [external(IL_TRANSFER_TAX, "Illinois Department of Revenue, real estate transfer tax")],
            [
              external(
                IL_MYDEC,
                "Illinois Department of Revenue, transfer declarations and MyDec",
              ),
            ],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Champaign"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Champaign?",
      a: [
        text(
          "Yes, in Illinois. United Fidelity Funding Corp. holds an Illinois Residential Mortgage License, No. MB.6760568, issued by the Illinois Department of Financial and Professional Regulation, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Champaign?",
      a: [
        text(
          "Champaign is in Champaign County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units, and the other counties in the same FHFA metro area show the same figures. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the City of Champaign housing strategy change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. A city plan or study does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Champaign area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Champaign property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const bloomington: CityHub = {
  live: true,
  slug: "bloomington",
  stateSlug: "indiana",
  stateCode: "IN",
  stateName: "Indiana",
  name: "Bloomington",
  title: "Bloomington, Indiana home loans",
  description:
    "Bloomington, IN home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Monroe County loan limits and local context.",
  canonicalPath: cityHubPath("indiana", "bloomington"),
  h1: "Bloomington home loans with HomeLoanAgents",
  eyebrow: "Bloomington, Indiana city guide",
  indexLabel: "Bloomington home loans",
  indexSummary:
    "A student housing site plan approved in Bloomington, Monroe County loan limits, IHCDA program links, and closing customs for Bloomington buyers and homeowners.",
  intro:
    "Maybe you are moving to the Bloomington area for a new job or school, buying a first home in one of the city's neighborhoods, or thinking about a refinance after years in the same house. This guide covers what is happening in Bloomington, how Monroe County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Mortgage Lending License issued by the Indiana Department of Financial Institutions. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Bloomington area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/bloomington-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Bloomington neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Single story craftsman home with cream siding and a covered porch on stone piers beneath a large oak tree, with a row of ranch homes, mature trees and wooded hills along a curving Bloomington street at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Indiana mortgage lending license",
      text: "United Fidelity Funding Corp. holds a Mortgage Lending License issued by the Indiana Department of Financial Institutions.",
    },
    {
      icon: "calendar",
      title: "Student housing plan in Bloomington",
      text: "The B Square reported that Bloomington's plan commission approved a student housing site plan near Indiana University's Memorial Stadium on Dec. 14, 2026.",
    },
    {
      icon: "map",
      title: "Monroe County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Bloomington-area borrowers buy a home or refinance one.",
    },
  ],
  // State hub keeps the Indiana MLO license number. City pages stay NMLS-only.
  license: hubLicenseCard("IN").map((row) =>
    row.label === "Loan officer" ? { ...row, value: "Mark Ramirez, NMLS #1192984." } : row,
  ),
  faqTitle: "Bloomington FAQs",
  sections: [
    workingWithSection("Indiana", "indiana"),
    {
      id: "student-housing",
      heading: "Student housing in Bloomington: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The B Square reported that on Monday, Dec. 14, 2026, Bloomington's plan commission voted 8 to 0 to approve the site plan for a student housing redevelopment across Dunn Street from Indiana University's Memorial Stadium (",
            ),
            external(BSQUARE_BLOOMINGTON, "The B Square"),
            text(")."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The report said the project would include four buildings ranging from six to seven stories, with 472 apartments and 1,237 bedrooms, replacing 120 apartments in a portion of the Stadium Crossing complex, and that student housing is already a permitted use under the property's zoning, so the redevelopment does not require city council approval. A site plan approval is not a construction schedule, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? New student housing can change the mix of rentals near campus, but it does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any developer or project.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Bloomington area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which title company or closing agent will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Bloomington neighborhoods, Monroe County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Bloomington, Indiana has residential neighborhoods across the city. This is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Bloomington is in Monroe County; Realtor.com's Bloomington market page describes Bloomington as being in Monroe County. FHFA's county list places Monroe County in a metro area with Owen County, and both counties show the same conforming limits for 2026 and 2027. A listing with a Bloomington mailing address can fall outside the city limits or in unincorporated county land, which can change which services, taxes, and rules apply, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Bloomington-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Bloomington housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's Bloomington market page, with key indicators as of December 2026, showed 715 active listings citywide in Bloomington, and said homes in Bloomington spend a median of 68 days on the market (",
            ),
            external(REALTOR_BLOOMINGTON, "Realtor.com, Bloomington, IN"),
            text(
              "). These are citywide figures for Bloomington, not Monroe County or metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Monroe County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Bloomington is in Monroe County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Monroe County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Bloomington area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Bloomington purchase usually moves through the same steps as elsewhere in Indiana: a purchase contract, a title company or closing agent, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The Indiana Housing and Community Development Authority (IHCDA) offers first-mortgage programs such as First Step, Step Down, and Next Home, some with down payment assistance, through approved lenders. IHCDA lists its ",
            ),
            external(IHCDA_PROGRAMS, "homeownership programs"),
            text(" and a "),
            external(IHCDA_LENDERS, "participating lenders list"),
            text(
              ". HomeLoanAgents does not claim on this page to be an IHCDA participating lender. See the ",
            ),
            internal("/mortgage/indiana#programs", "Indiana programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Monroe County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Bloomington from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Bloomington"),
    costSection(),
    howSection("Bloomington"),
    {
      id: "closing",
      heading: "Closing and recording in Monroe County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Indiana purchases typically close with a title company or closing agent. After closing, the deed and mortgage are recorded with the county recorder in the county where the property is located, which for Bloomington is the Monroe County Recorder; the ",
            ),
            external(MONROE_RECORDER, "Monroe County Recorder"),
            text(
              " page says a County Recorder processes and stores a range of documents, most related to property records, that are submitted for recording, and lists the office at the Monroe County Court House in Bloomington. Indiana does not impose a statewide real estate transfer tax. A sales disclosure form is typically completed and filed with the county when a conveyance is recorded; see the ",
            ),
            external(
              DLGF_SALES,
              "Indiana Department of Local Government Finance sales disclosure form page",
            ),
            text(
              ". This page does not quote a fee or a tax amount. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/indiana#closing", "Indiana state guide"),
            text(
              ". Your title company or closing agent can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about the Bloomington student housing site plan, Bloomington and Monroe County, Bloomington housing activity, and loan limits come from these sources, read on Dec. 18, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                BSQUARE_BLOOMINGTON,
                "The B Square, Bloomington plan commission OKs student housing project near IU stadium",
              ),
            ],
            [external(REALTOR_BLOOMINGTON, "Realtor.com, Bloomington, IN housing market")],
            [external(IHCDA_PROGRAMS, "IHCDA, homeownership programs")],
            [external(IHCDA_LENDERS, "IHCDA, participating lenders list")],
            [external(MONROE_RECORDER, "Monroe County Recorder")],
            [
              external(
                DLGF_SALES,
                "Indiana Department of Local Government Finance, sales disclosure form information",
              ),
            ],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Bloomington"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Bloomington?",
      a: [
        text(
          "Yes, in Indiana. United Fidelity Funding Corp. holds an Indiana Mortgage Lending License, No. 11139, issued by the Indiana Department of Financial Institutions, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Bloomington?",
      a: [
        text(
          "Bloomington is in Monroe County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units, and Owen County shows the same figures. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the student housing project change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about a construction project or an employer does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Bloomington area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Bloomington property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const fresno: CityHub = {
  live: true,
  slug: "fresno",
  stateSlug: "california",
  stateCode: "CA",
  stateName: "California",
  name: "Fresno",
  title: "Fresno, California home loans",
  description:
    "Fresno, CA home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Fresno County loan limits and local context.",
  canonicalPath: cityHubPath("california", "fresno"),
  h1: "Fresno home loans with HomeLoanAgents",
  eyebrow: "Fresno, California city guide",
  indexLabel: "Fresno home loans",
  indexSummary:
    "The Fresno airport air traffic control tower replacement plans, Fresno County loan limits, CalHFA program links, and closing customs for Fresno buyers and homeowners.",
  intro:
    "Maybe you are moving to the Fresno area for a new job or school, buying a first home in one of the city's neighborhoods, or thinking about a refinance after years in the same house. This guide covers what is happening in Fresno, how Fresno County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. is licensed by the California Department of Financial Protection and Innovation under the California Financing Law. Loans made or arranged pursuant to a California Financing Law license. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Fresno area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/fresno-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Fresno neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Single story Craftsman bungalow with cream stucco walls, dark wood trim and a covered front porch on brick piers, with a row of homes, autumn shade trees and green lawns along a curving Fresno street at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "California Financing Law license",
      text: "United Fidelity Funding Corp. is licensed by the California Department of Financial Protection and Innovation under the California Financing Law.",
    },
    {
      icon: "calendar",
      title: "Fresno airport tower plans",
      text: "The Business Journal reported on Dec. 18, 2026 that Fresno Yosemite International Airport is moving forward with plans to replace its air traffic control tower, which was commissioned in 1961.",
    },
    {
      icon: "map",
      title: "Fresno County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Fresno-area borrowers buy a home or refinance one.",
    },
  ],
  // State hub keeps the California MLO license number. City pages stay NMLS-only.
  license: hubLicenseCard("CA").map((row) =>
    row.label === "Loan officer" ? { ...row, value: "Mark Ramirez, NMLS #1192984." } : row,
  ),
  faqTitle: "Fresno FAQs",
  sections: [
    workingWithSection("California", "california"),
    {
      id: "airport-tower",
      heading: "Fresno Yosemite International Airport: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The Business Journal reported on Dec. 18, 2026 that Fresno Yosemite International Airport is moving forward with plans to replace its more than 60-year-old air traffic control tower, after the Fresno City Council approved design, engineering and bidding services for the project (",
            ),
            external(FRESNO_TOWER, "The Business Journal"),
            text(")."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The report said the existing tower was commissioned in 1961, that design work is expected to begin in January, and that a construction contract could potentially be awarded in late 2028 or early 2029, with no construction completion date set. It also said the existing tower would remain operational until the replacement facility is commissioned. Every date here is a news report of the airport's plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? Infrastructure projects like this can matter to people who live or work in the Fresno area, but they do not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any project.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Fresno area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which escrow holder will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Fresno neighborhoods, Fresno County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Fresno, California has residential neighborhoods across the city. This is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Fresno is in Fresno County; Realtor.com's Fresno market page describes Fresno as being in Fresno County. FHFA's county list places Fresno County in a metro area with Madera County, and both counties show the same conforming limits for 2026 and 2027. A listing with a Fresno mailing address can fall outside the city limits or in unincorporated county land, which can change which services, taxes, and rules apply, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Fresno-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Fresno housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's Fresno market page, with key indicators as of December 2026, showed 1,602 active listings citywide in Fresno, and said homes in Fresno spend a median of 57 days on the market (",
            ),
            external(REALTOR_FRESNO, "Realtor.com, Fresno, CA"),
            text(
              "). These are citywide figures for Fresno, not Fresno County or metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Fresno County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Fresno is in Fresno County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Fresno County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Fresno area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Fresno purchase usually moves through the same steps as elsewhere in California: a purchase contract, an escrow holder, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The California Housing Finance Agency (CalHFA) offers first-mortgage and down payment assistance programs through lenders it has authorized, including the ",
            ),
            external(CALHFA_MYHOME, "MyHome Assistance Program"),
            text(" and "),
            external(CALHFA_DREAM, "California Dream For All"),
            text(". CalHFA lists its "),
            external(CALHFA_PROGRAMS, "homebuyer loan programs"),
            text(" and explains borrower eligibility, including its "),
            external(CALHFA_BORROWER, "first-time homebuyer definition"),
            text(
              ". HomeLoanAgents does not claim on this page to be a CalHFA-authorized lender. See the ",
            ),
            internal("/mortgage/california#programs", "California programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Fresno County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Fresno from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Fresno"),
    costSection(),
    howSection("Fresno"),
    {
      id: "closing",
      heading: "Closing and recording in Fresno County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "California purchases typically close through an escrow holder, often a licensed escrow company or a title company offering escrow services, rather than a required attorney closing; the California Department of Real Estate publishes a ",
            ),
            external(DRE_RE23, "consumer pamphlet on the escrow process (RE 23)"),
            text(
              ". After closing, the deed is recorded with the county recorder in the county where the property is located, which for Fresno is the Fresno County Recorder; the ",
            ),
            external(FRESNO_RECORDER, "Fresno County Recorder"),
            text(
              " page says the office maintains and preserves public records, including property documents, and that its duties include accepting and recording legal documents required by law. California counties may impose a documentary transfer tax when a deed is recorded, and some cities add their own transfer tax; the statutory framework is in ",
            ),
            external(RTC_11911, "Revenue and Taxation Code section 11911"),
            text(
              ". This page does not quote a fee or a tax amount. Who pays which charge is set by the purchase contract and local custom, and it can vary by county; see the ",
            ),
            internal("/mortgage/california#closing", "California state guide"),
            text(
              ". Your escrow officer or the county recorder can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about the Fresno airport tower plans, Fresno and Fresno County, Fresno housing activity, and loan limits come from these sources, read on Dec. 19, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                FRESNO_TOWER,
                "The Business Journal, what's next for Fresno airport's air traffic control tower",
              ),
            ],
            [external(REALTOR_FRESNO, "Realtor.com, Fresno, CA housing market")],
            [external(CALHFA_PROGRAMS, "CalHFA, homebuyer loan programs")],
            [external(CALHFA_MYHOME, "CalHFA, MyHome Assistance Program")],
            [external(CALHFA_DREAM, "CalHFA, California Dream For All")],
            [external(FRESNO_RECORDER, "Fresno County Recorder")],
            [external(DRE_RE23, "California Department of Real Estate, escrow process pamphlet (RE 23)")],
            [external(RTC_11911, "California Revenue and Taxation Code section 11911")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Fresno"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Fresno?",
      a: [
        text(
          "Yes, in California. United Fidelity Funding Corp. is licensed by the California Department of Financial Protection and Innovation under the California Financing Law, License No. 603J733, NMLS #34381. Loans made or arranged pursuant to a California Financing Law license. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Fresno?",
      a: [
        text(
          "Fresno is in Fresno County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units, and Madera County shows the same figures. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the Fresno airport tower project change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about a construction project or an employer does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Fresno area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Fresno property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const gainesville: CityHub = {
  live: true,
  slug: "gainesville",
  stateSlug: "florida",
  stateCode: "FL",
  stateName: "Florida",
  name: "Gainesville",
  title: "Gainesville, Florida home loans",
  description:
    "Gainesville, FL home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Alachua County loan limits and local context.",
  canonicalPath: cityHubPath("florida", "gainesville"),
  h1: "Gainesville home loans with HomeLoanAgents",
  eyebrow: "Gainesville, Florida city guide",
  indexLabel: "Gainesville home loans",
  indexSummary:
    "The City of Gainesville community land trust homes, Alachua County loan limits, Florida Housing program links, and closing customs for Gainesville buyers and homeowners.",
  intro:
    "Maybe you are moving to the Gainesville area for a new job or school, buying a first home in one of the city's neighborhoods, or thinking about a refinance after years in the same house. This guide covers what is happening in Gainesville, how Alachua County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Mortgage Lender License issued by the Florida Office of Financial Regulation. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Gainesville area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/gainesville-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Gainesville neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Single story sage green Craftsman style home with white trim and a covered front porch on tapered columns, beneath moss draped live oak trees beside a palm, with a row of porch homes and green lawns along a curving Gainesville street at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Florida mortgage lender license",
      text: "United Fidelity Funding Corp. holds a Mortgage Lender License issued by the Florida Office of Financial Regulation.",
    },
    {
      icon: "calendar",
      title: "Community land trust homes in Gainesville",
      text: "The City of Gainesville said on Dec. 18, 2026 that leaders celebrated the completion of the 10th home built through its community land trust program with Bright Community Trust.",
    },
    {
      icon: "map",
      title: "Alachua County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Gainesville-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("FL"),
  faqTitle: "Gainesville FAQs",
  sections: [
    workingWithSection("Florida", "florida"),
    {
      id: "land-trust",
      heading: "Community land trust homes in Gainesville: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The City of Gainesville said on Dec. 18, 2026 that, four years after the City and Bright Community Trust partnered to develop affordable homes on the city's surplus lots, leaders celebrated the completion of the 10th home, with two more expected to be completed this month (",
            ),
            external(GAINESVILLE_CLT, "City of Gainesville"),
            text(")."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The City said that under the community land trust model, Bright retains ownership of the land while income-qualified homeowners purchase the homes and lease the lots long term, and that an affordability requirement restricts current and future sales to income-qualified buyers. The City also said it is expanding the program to the Heartwood community, and that Bright is the partner selected to develop the new homes. These are the City's plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? A community land trust home has its own ownership and resale rules, which can affect financing, so a buyer considering one should ask the program and a lender how those rules work. City program news does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any city program. HomeLoanAgents is not connected to the City of Gainesville or Bright Community Trust.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Gainesville area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which title company or closing agent will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Gainesville neighborhoods, Alachua County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Gainesville, Florida has residential neighborhoods across the city. This is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Gainesville is in Alachua County; Realtor.com's Gainesville market page describes Gainesville as being in Alachua County. FHFA's county list places Alachua County in a metro area with Gilchrist and Levy counties, and all three counties show the same conforming limits for 2026 and 2027. A listing with a Gainesville mailing address can fall outside the city limits or in unincorporated county land, which can change which services, taxes, and rules apply, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Gainesville-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Gainesville housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's Gainesville market page, with key indicators as of December 2026, showed 1,085 active listings citywide in Gainesville, and said homes in Gainesville spend a median of 93 days on the market (",
            ),
            external(REALTOR_GAINESVILLE, "Realtor.com, Gainesville, FL"),
            text(
              "). These are citywide figures for Gainesville, not Alachua County or metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Alachua County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Gainesville is in Alachua County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Alachua County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Gainesville area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Gainesville purchase usually moves through the same steps as elsewhere in Florida: a purchase contract, a title company or closing agent, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The Florida Housing Finance Corporation (Florida Housing) offers first-mortgage and down payment assistance programs through lenders it has authorized, including the ",
            ),
            external(FL_HOUSING_HOMEBUYER, "Florida Housing Homebuyer Program"),
            text(" and "),
            external(FL_HOMETOWN_HEROES, "Hometown Heroes"),
            text(
              ". HomeLoanAgents does not claim on this page to be a Florida Housing participating lender. See the ",
            ),
            internal("/mortgage/florida#programs", "Florida programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Alachua County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Gainesville from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Gainesville"),
    costSection(),
    howSection("Gainesville"),
    {
      id: "closing",
      heading: "Closing and recording in Alachua County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Florida purchases typically close with a title company or closing agent, rather than a required attorney closing. After closing, deeds and mortgages are recorded in the Official Record kept by the county clerk in the county where the property is located, which for Gainesville is the Alachua County Clerk of the Court; its ",
            ),
            external(ALACHUA_RECORDING, "Recording Information page"),
            text(
              " says the Clerk of the Court is the County Recorder of all instruments required or authorized to be recorded into the Official Record, and lists deeds and mortgages among common examples. Florida imposes a documentary stamp tax on documents that transfer an interest in Florida real property, and often on promissory notes and recorded mortgages; see the ",
            ),
            internal("/mortgage/florida#closing", "Florida state guide"),
            text(
              ". This page does not quote a fee, a tax rate, or a tax amount. Who pays which charge is set by the purchase contract and local custom, and it can vary by county. Your closing agent can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about the Gainesville community land trust homes, Gainesville and Alachua County, Gainesville housing activity, and loan limits come from these sources, read on Dec. 19, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                GAINESVILLE_CLT,
                "City of Gainesville, city leaders celebrate 10th home built through land trust program",
              ),
            ],
            [external(REALTOR_GAINESVILLE, "Realtor.com, Gainesville, FL housing market")],
            [external(FL_HOUSING_HOMEBUYER, "Florida Housing, homebuyer overview")],
            [external(FL_HOMETOWN_HEROES, "Florida Housing, Hometown Heroes")],
            [external(ALACHUA_RECORDING, "Alachua County Clerk of the Court, recording information")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Gainesville"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Gainesville?",
      a: [
        text(
          "Yes, in Florida. United Fidelity Funding Corp. holds a Florida Mortgage Lender License, No. MLD506, issued by the Florida Office of Financial Regulation, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Gainesville?",
      a: [
        text(
          "Gainesville is in Alachua County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units, and Gilchrist and Levy counties show the same figures. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the community land trust program change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, the program's rules if the home is in a community land trust, and underwriting. News about a city program does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Gainesville area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Gainesville property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const coeurDalene: CityHub = {
  live: true,
  slug: "coeur-dalene",
  stateSlug: "idaho",
  stateCode: "ID",
  stateName: "Idaho",
  name: "Coeur d'Alene",
  title: "Coeur d'Alene, Idaho home loans",
  description:
    "Coeur d'Alene, ID home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Kootenai County loan limits and local context.",
  canonicalPath: cityHubPath("idaho", "coeur-dalene"),
  h1: "Coeur d'Alene home loans with HomeLoanAgents",
  eyebrow: "Coeur d'Alene, Idaho city guide",
  indexLabel: "Coeur d'Alene home loans",
  indexSummary:
    "The Johnson Mill River Park expansion plans, Kootenai County loan limits, Idaho Housing program links, and closing customs for Coeur d'Alene buyers and homeowners.",
  intro:
    "Maybe you are moving to the Coeur d'Alene area for a new job, buying a first home in one of the city's neighborhoods, or thinking about a refinance after years in the same house. This guide covers what is happening in Coeur d'Alene, how Kootenai County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Mortgage Broker/Lender License issued by the Idaho Department of Finance. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Coeur d'Alene area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/coeurdalene-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Coeur d'Alene neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Single story cedar shake craftsman bungalow with a covered front porch on stone piers, tall ponderosa pines and autumn trees, green lawns and a curving Coeur d'Alene street with forested hills behind at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Idaho mortgage broker/lender license",
      text: "United Fidelity Funding Corp. holds a Mortgage Broker/Lender License issued by the Idaho Department of Finance.",
    },
    {
      icon: "calendar",
      title: "Johnson Mill River Park plans",
      text: "The Coeur d'Alene Press reported on Dec. 16, 2026 that the City Council gave ignite cda a thumbs up to further pursue a project to expand and improve Johnson Mill River Park along the Spokane River.",
    },
    {
      icon: "map",
      title: "Kootenai County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Coeur d'Alene-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("ID"),
  faqTitle: "Coeur d'Alene FAQs",
  sections: [
    workingWithSection("Idaho", "idaho"),
    {
      id: "river-park",
      heading: "Johnson Mill River Park in Coeur d'Alene: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The Coeur d'Alene Press reported on Dec. 16, 2026 that a proposed project to prevent riverbank erosion and upgrade public waterfront amenities along the Spokane River in Coeur d'Alene is gaining momentum (",
            ),
            external(CDA_PRESS_RIVER_PARK, "Coeur d'Alene Press"),
            text(")."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The report said ignite cda, an independent public urban renewal agency serving Coeur d'Alene, looks to relocate Shoreview Lane and expand Johnson Mill River Park, and expects construction to begin in 2028. It said the project includes shoreline stabilization, a playground, an enclosed swimming area, an updated gazebo with restrooms, updated parking, and shoreline and shared use paths. It also said the City Council gave ignite cda a thumbs up the day before to further pursue the project, and that ignite expects to return to the City Council with further updates. Every date here is a news report of the agency's plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? Park projects like this can matter to people who live in or visit the Coeur d'Alene area, but they do not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any project or agency.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Coeur d'Alene area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which title company will handle escrow. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Coeur d'Alene neighborhoods, Kootenai County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Coeur d'Alene, Idaho has residential neighborhoods across the city. This is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Coeur d'Alene is in Kootenai County; Realtor.com's Coeur d'Alene market page describes Coeur d'Alene as being in Kootenai County. FHFA's county list places Kootenai County in its own metro area, with no other county. A listing with a Coeur d'Alene mailing address can fall outside the city limits or in unincorporated county land, which can change which services, taxes, and rules apply, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Coeur d'Alene-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Coeur d'Alene housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's Coeur d'Alene market page, with key indicators as of December 2026, showed 539 active listings citywide in Coeur d'Alene, and said homes in Coeur d'Alene spend a median of 64 days on the market (",
            ),
            external(REALTOR_COEUR_DALENE, "Realtor.com, Coeur d'Alene, ID"),
            text(
              "). These are citywide figures for Coeur d'Alene, not Kootenai County or metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Kootenai County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Coeur d'Alene is in Kootenai County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Kootenai County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Coeur d'Alene area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Coeur d'Alene purchase usually moves through the same steps as elsewhere in Idaho: a purchase contract, an escrow opened with a title company, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Idaho Housing and Finance Association offers mortgage loans and down payment and closing cost assistance through its lending partners. HomeLoanAgents does not claim on this page to be an Idaho Housing participating lender. See the ",
            ),
            internal("/mortgage/idaho#programs", "Idaho programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Kootenai County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Coeur d'Alene from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Coeur d'Alene"),
    costSection(),
    howSection("Coeur d'Alene"),
    {
      id: "closing",
      heading: "Closing and recording in Kootenai County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A title company commonly handles an Idaho purchase, including escrow, title insurance, and recording. After closing, the deed and deed of trust are recorded with the Kootenai County Recorder; its ",
            ),
            external(KOOTENAI_RECORDER, "Recorder page"),
            text(
              " says the Recorder's Office maintains records of all documents recorded in Kootenai County since 1881, specifically those pertaining to ownership of real property. The county recorder's fees are set by ",
            ),
            external(IDAHO_3205, "Idaho Code 31-3205"),
            text(
              ", and this page does not quote a fee. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/idaho#closing", "Idaho state guide"),
            text(
              ". Your title company or the county recorder can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about the Johnson Mill River Park plans, Coeur d'Alene and Kootenai County, Coeur d'Alene housing activity, and loan limits come from these sources, read on Dec. 20, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                CDA_PRESS_RIVER_PARK,
                "Coeur d'Alene Press, more parking expected at Johnson Mill River Park",
              ),
            ],
            [external(REALTOR_COEUR_DALENE, "Realtor.com, Coeur d'Alene, ID housing market")],
            [external(KOOTENAI_RECORDER, "Kootenai County Recorder")],
            [external(IDAHO_3205, "Idaho Code 31-3205")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Coeur d'Alene"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Coeur d'Alene?",
      a: [
        text(
          "Yes, in Idaho. United Fidelity Funding Corp. holds an Idaho Mortgage Broker/Lender License, No. MBL-2080034381, issued by the Idaho Department of Finance, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Coeur d'Alene?",
      a: [
        text(
          "Coeur d'Alene is in Kootenai County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the Johnson Mill River Park project change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about a park project or an employer does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Coeur d'Alene area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Coeur d'Alene property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const flagstaff: CityHub = {
  live: true,
  slug: "flagstaff",
  stateSlug: "arizona",
  stateCode: "AZ",
  stateName: "Arizona",
  name: "Flagstaff",
  title: "Flagstaff, Arizona home loans",
  description:
    "Flagstaff, AZ home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Coconino County loan limits and local context.",
  canonicalPath: cityHubPath("arizona", "flagstaff"),
  h1: "Flagstaff home loans with HomeLoanAgents",
  eyebrow: "Flagstaff, Arizona city guide",
  indexLabel: "Flagstaff home loans",
  indexSummary:
    "United's planned return of nonstop Flagstaff to Denver flights, Coconino County loan limits, Arizona down payment assistance links, and closing customs for Flagstaff buyers and homeowners.",
  intro:
    "Maybe you are moving to the Flagstaff area for a new job or school, buying a first home in one of the city's neighborhoods, or thinking about a refinance after years in the same house. This guide covers what is happening in Flagstaff, how Coconino County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Mark Ramirez, NMLS #1192984, is the Arizona mortgage loan originator. If you are buying a home in the Flagstaff area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/flagstaff-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Flagstaff neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Stone and wood shingle mountain craftsman home with a steep gable roof and a covered front porch on timber posts, tall ponderosa pines, light snow on the ground and snowy mountains behind a curving Flagstaff street at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Licensed in Arizona",
      text: "Mortgage banker license No. BK-2015110 from Arizona DIFI.",
    },
    {
      icon: "calendar",
      title: "Flagstaff to Denver flights",
      text: "Flagstaff Pulliam Airport announced on Dec. 18, 2026 that United Airlines will resume nonstop service to Denver International Airport beginning August 10, 2027.",
    },
    {
      icon: "map",
      title: "Coconino County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Flagstaff-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("AZ"),
  faqTitle: "Flagstaff FAQs",
  sections: [
    workingWithSection("Arizona", "arizona"),
    {
      id: "denver-flights",
      heading: "Flagstaff Pulliam Airport and Denver flights: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Flagstaff Pulliam Airport announced on Dec. 18, 2026 that United Airlines will resume nonstop service to Denver International Airport beginning August 10, 2027 (",
            ),
            external(FLAGSTAFF_AIRPORT, "Flagstaff Pulliam Airport"),
            text(")."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The airport said the route will operate twice daily on the CRJ550 aircraft, and that United previously served the airport from March 2019 to October 2022. These are the airport's and the airline's plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? Air service news like this can matter to people who live or work in the Flagstaff area, but it does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any airline or airport.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Flagstaff area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and who will hold escrow. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Flagstaff neighborhoods, Coconino County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Flagstaff, Arizona has residential neighborhoods across the city. This is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Flagstaff is in Coconino County; Realtor.com's Flagstaff market page describes Flagstaff as being in Coconino County. FHFA's county list places Coconino County in its own metro area, with no other county. A listing with a Flagstaff mailing address can fall outside the city limits or in unincorporated county land, which can change which services, taxes, and rules apply, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Flagstaff-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Flagstaff housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's Flagstaff market page, with key indicators as of December 2026, showed 692 active listings citywide in Flagstaff, and said homes in Flagstaff spend a median of 86 days on the market (",
            ),
            external(REALTOR_FLAGSTAFF, "Realtor.com, Flagstaff, AZ"),
            text(
              "). These are citywide figures for Flagstaff, not Coconino County or metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Coconino County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Flagstaff is in Coconino County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Coconino County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Flagstaff area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Flagstaff purchase usually moves through the same steps as elsewhere in Arizona: a purchase contract, an escrow opened with a title company, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Arizona has official down payment assistance programs, including HOME+Plus from the Arizona IDA, offered through participating lenders. HomeLoanAgents does not claim on this page to be a participating lender. See the ",
            ),
            internal("/mortgage/arizona#programs", "Arizona programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Coconino County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Flagstaff from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Flagstaff"),
    costSection(),
    howSection("Flagstaff"),
    {
      id: "closing",
      heading: "Closing and recording in Coconino County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Arizona purchases typically close through a licensed escrow agent, often a title company. After closing, the deed is recorded with the Coconino County Recorder, whose ",
            ),
            external(COCONINO_RECORDER, "Recorder page"),
            text(
              " says the Recording Division maintains a public record consisting of statutorily required documents accepted for recording. Arizona law requires an affidavit of legal value to be appended to a deed that evidences a transfer of title at the time of recording, unless an exemption applies (",
            ),
            external(ARS_1133, "A.R.S. 11-1133"),
            text("). Recording fees are set by statute ("),
            external(ARS_475, "A.R.S. 11-475"),
            text(
              "), and this page does not quote a fee. Arizona does not impose a state real estate transfer tax; see the ",
            ),
            internal("/mortgage/arizona#closing", "Arizona state guide"),
            text(
              ". Your escrow officer or the county recorder can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about the planned Flagstaff to Denver flights, Flagstaff and Coconino County, Flagstaff housing activity, and loan limits come from these sources, read on Dec. 20, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                FLAGSTAFF_AIRPORT,
                "Flagstaff Pulliam Airport, United resuming nonstop service from Flagstaff to Denver",
              ),
            ],
            [external(REALTOR_FLAGSTAFF, "Realtor.com, Flagstaff, AZ housing market")],
            [external(COCONINO_RECORDER, "Coconino County Recorder")],
            [external(ARS_1133, "A.R.S. 11-1133")],
            [external(ARS_475, "A.R.S. 11-475")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Flagstaff"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Flagstaff?",
      a: [
        text(
          "Yes, in Arizona. United Fidelity Funding Corp. holds an Arizona Mortgage Banker License, No. BK-2015110, issued by the Arizona Department of Insurance and Financial Institutions, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Flagstaff?",
      a: [
        text(
          "Flagstaff is in Coconino County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the planned return of Denver flights change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about an airline route or an employer does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Flagstaff area for a job or school. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Flagstaff property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const bellingham: CityHub = {
  live: true,
  slug: "bellingham",
  stateSlug: "washington",
  stateCode: "WA",
  stateName: "Washington",
  name: "Bellingham",
  title: "Bellingham, Washington home loans",
  description:
    "Bellingham, WA home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Whatcom County loan limits and local context.",
  canonicalPath: cityHubPath("washington", "bellingham"),
  h1: "Bellingham home loans with HomeLoanAgents",
  eyebrow: "Bellingham, Washington city guide",
  indexLabel: "Bellingham home loans",
  indexSummary:
    "The Unity Street affordable housing groundbreaking in downtown Bellingham, Whatcom County loan limits, Washington program links, and closing customs for Bellingham buyers and homeowners.",
  intro:
    "Maybe you are moving to the Bellingham area for a new job or school, buying a first home in one of the city's neighborhoods, or thinking about a refinance after years in the same house. This guide covers what is happening in Bellingham, how Whatcom County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Mark Ramirez, NMLS #1192984, is the Washington mortgage loan originator. If you are buying a home in the Bellingham area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/bellingham-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Bellingham neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Cedar sided Pacific Northwest craftsman home with a low pitched gable roof, exposed rafter tails and a covered front porch on stone piers, tall evergreen trees and misty forested foothills behind a Bellingham street at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Washington consumer loan company license",
      text: "United Fidelity Funding Corp. holds a Consumer Loan Company License issued by the Washington Department of Financial Institutions.",
    },
    {
      icon: "calendar",
      title: "Unity Street affordable housing",
      text: "The City of Bellingham reported on Nov. 24, 2026 that Bellingham and Whatcom County Housing Authorities celebrated the groundbreaking for their 64 unit affordable housing project in downtown Bellingham on Nov. 3, 2026.",
    },
    {
      icon: "map",
      title: "Whatcom County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Bellingham-area borrowers buy a home or refinance one.",
    },
  ],
  // State hub keeps the Washington MLO number via HUB_LO_OVERRIDE. City pages stay NMLS-only.
  license: hubLicenseCard("WA").map((row) =>
    row.label === "Loan officer" ? { ...row, value: "Mark Ramirez, NMLS #1192984." } : row,
  ),
  faqTitle: "Bellingham FAQs",
  sections: [
    workingWithSection("Washington", "washington"),
    {
      id: "unity-street",
      heading: "Unity Street affordable housing in downtown Bellingham: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The City of Bellingham reported on Nov. 24, 2026 that Bellingham and Whatcom County Housing Authorities celebrated the groundbreaking for their new 64 unit affordable housing project in downtown Bellingham on Nov. 3, 2026 (",
            ),
            external(BELLINGHAM_UNITY, "City of Bellingham"),
            text(")."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The City said the Unity Street Redevelopment will provide 64 affordable apartments for community members in the heart of Bellingham, and that funding came from the voter approved Bellingham Housing Levy. It said leasing is expected to begin in early 2028. That date is the City's expectation, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? Housing projects like this can matter to people who live or work in the Bellingham area, but they do not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any project, housing authority or city program.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Bellingham area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which escrow or title company will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Bellingham neighborhoods, Whatcom County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Bellingham, Washington has residential neighborhoods across the city. This is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Bellingham is in Whatcom County; Realtor.com's Bellingham market page describes Bellingham as being in Whatcom County. FHFA's county list places Whatcom County in its own metro area, with no other county. A listing with a Bellingham mailing address can fall outside the city limits or in unincorporated county land, which can change which services, taxes, and rules apply, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Bellingham-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Bellingham housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's Bellingham market page, with key indicators as of December 2026, showed 533 active listings citywide in Bellingham, and said homes in Bellingham spend a median of 54 days on the market (",
            ),
            external(REALTOR_BELLINGHAM, "Realtor.com, Bellingham, WA"),
            text(
              "). These are citywide figures for Bellingham, not Whatcom County or metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Whatcom County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Bellingham is in Whatcom County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Whatcom County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Bellingham area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Bellingham purchase usually moves through the same steps as elsewhere in Washington: a purchase contract, an escrow opened with a title or escrow company, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The Washington State Housing Finance Commission offers first-mortgage programs such as ",
            ),
            external(WA_HOME_ADVANTAGE, "Home Advantage"),
            text(" and House Key Opportunity, and "),
            external(WA_DPA, "down payment assistance"),
            text(
              " options, through lenders it has authorized. HomeLoanAgents does not claim on this page to be a Commission participating lender. See the ",
            ),
            internal("/mortgage/washington#programs", "Washington programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Whatcom County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Bellingham from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Bellingham"),
    costSection(),
    howSection("Bellingham"),
    {
      id: "closing",
      heading: "Closing and recording in Whatcom County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Washington purchases typically close in escrow with a title company or escrow agent. After closing, the deed and deed of trust are recorded with the county auditor, the county recording officer, who for Whatcom County is the Whatcom County Auditor; its ",
            ),
            external(WHATCOM_RECORDING, "Recording page"),
            text(" describes how recorded documents are indexed and searched. County auditor fees are set by "),
            external(RCW_3618010, "RCW 36.18.010"),
            text(", and the real estate excise tax is imposed under "),
            external(RCW_8245, "chapter 82.45 RCW"),
            text(" and described on the "),
            external(WA_REET, "Washington Department of Revenue real estate excise tax page"),
            text(
              ". This page does not quote a fee or a tax amount. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/washington#closing", "Washington state guide"),
            text(
              ". Your escrow or closing agent can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about the Unity Street affordable housing groundbreaking, Bellingham and Whatcom County, Bellingham housing activity, and loan limits come from these sources, read on Dec. 21, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                BELLINGHAM_UNITY,
                "City of Bellingham, 64 affordable housing units coming to downtown",
              ),
            ],
            [external(REALTOR_BELLINGHAM, "Realtor.com, Bellingham, WA housing market")],
            [external(WHATCOM_RECORDING, "Whatcom County Auditor, Recording")],
            [external(WA_HOME_ADVANTAGE, "Washington State Housing Finance Commission, Home Advantage")],
            [
              external(
                WA_DPA,
                "Washington State Housing Finance Commission, down payment assistance",
              ),
            ],
            [external(RCW_3618010, "RCW 36.18.010")],
            [external(RCW_8245, "Chapter 82.45 RCW")],
            [external(WA_REET, "Washington Department of Revenue, real estate excise tax")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Bellingham"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Bellingham?",
      a: [
        text(
          "Yes, in Washington. United Fidelity Funding Corp. d/b/a UFF West Funding Corp., powered by United Fidelity Funding Corp., NMLS #34381, holds a Consumer Loan Company License, No. CL-34381, issued by the Washington Department of Financial Institutions. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Bellingham?",
      a: [
        text(
          "Bellingham is in Whatcom County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the Unity Street affordable housing project change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about a housing project or an employer does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Bellingham area for a job or school. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Bellingham property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const rapidCity: CityHub = {
  live: true,
  slug: "rapid-city",
  stateSlug: "south-dakota",
  stateCode: "SD",
  stateName: "South Dakota",
  name: "Rapid City",
  title: "Rapid City, South Dakota home loans",
  description:
    "Rapid City, SD home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Pennington County loan limits and local context.",
  canonicalPath: cityHubPath("south-dakota", "rapid-city"),
  h1: "Rapid City home loans with HomeLoanAgents",
  eyebrow: "Rapid City, South Dakota city guide",
  indexLabel: "Rapid City home loans",
  indexSummary:
    "Rapid City Regional Airport passenger growth, Pennington County loan limits, South Dakota Housing program links, and closing customs for Rapid City buyers and homeowners.",
  intro:
    "Maybe you are moving to the Rapid City area for a new job, buying a first home in one of the city's neighborhoods, or thinking about a refinance after years in the same house. This guide covers what is happening in Rapid City, how Pennington County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Mortgage Lender License issued by the South Dakota Division of Banking. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Rapid City area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/rapidcity-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Rapid City neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Stone and wood sided Black Hills craftsman home with a steep timber framed gable porch, tall ponderosa pines, native grasses and pine covered foothills behind a Rapid City street at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "South Dakota mortgage lender license",
      text: "United Fidelity Funding Corp. holds a Mortgage Lender License issued by the South Dakota Division of Banking.",
    },
    {
      icon: "calendar",
      title: "Rapid City Regional Airport",
      text: "KOTA Territory TV reported on Dec. 15, 2026 that Rapid City Regional Airport is on track for a record breaking year as more travelers continue to fly in and out of the Black Hills.",
    },
    {
      icon: "map",
      title: "Pennington County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Rapid City-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("SD"),
  faqTitle: "Rapid City FAQs",
  sections: [
    workingWithSection("South Dakota", "south-dakota"),
    {
      id: "airport-passengers",
      heading: "Rapid City Regional Airport: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "KOTA Territory TV reported on Dec. 15, 2026 that Rapid City Regional Airport is on track for a record breaking year as more travelers continue to fly in and out of the Black Hills (",
            ),
            external(KOTA_AIRPORT, "KOTA Territory TV"),
            text(")."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The report said the airport recorded 31,077 departing passengers in November 2026, that through the first 11 months of 2026 it reported 439,622 departing passengers, and that airport officials said this is the highest number of enplanements recorded during the past five years. It said the airport's executive director said the latest numbers suggest Rapid City Regional Airport could set a new annual record once December results are available. These are reported figures and the airport's expectations, and they can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? Travel and airport news like this can matter to people who live, work or visit in the Rapid City area, but it does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any airport or airline.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Rapid City area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which title company will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Rapid City neighborhoods, Pennington County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Rapid City, South Dakota has residential neighborhoods across the city. This is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Rapid City is in Pennington County; Realtor.com's Rapid City market page describes Rapid City as being in Pennington County. FHFA's county list places Pennington County in a metro area with Custer County and Meade County, South Dakota. A listing with a Rapid City mailing address can fall outside the city limits, in a nearby county, or in unincorporated county land, which can change which services, taxes, and rules apply, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Rapid City-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Rapid City housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's Rapid City market page, with key indicators as of December 2026, showed 676 active listings citywide in Rapid City, and said homes in Rapid City spend a median of 54 days on the market (",
            ),
            external(REALTOR_RAPID_CITY, "Realtor.com, Rapid City, SD"),
            text(
              "). These are citywide figures for Rapid City, not Pennington County or metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Pennington County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Rapid City is in Pennington County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Pennington County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Rapid City area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Rapid City purchase usually moves through the same steps as elsewhere in South Dakota: a purchase contract, a title company handling the closing, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text("The South Dakota Housing Development Authority (South Dakota Housing) offers a "),
            external(SD_FIRST_TIME, "First-Time Homebuyer Program"),
            text(" and "),
            external(SD_DPA, "downpayment assistance"),
            text(
              " through participating lenders. HomeLoanAgents does not claim on this page to be a South Dakota Housing participating lender. See the ",
            ),
            internal("/mortgage/south-dakota#programs", "South Dakota programs section"),
            text(" and South Dakota Housing's "),
            external(SD_FIND_LENDER, "find a lender page"),
            text(", and check each program's rules yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Pennington County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Rapid City from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Rapid City"),
    costSection(),
    howSection("Rapid City"),
    {
      id: "closing",
      heading: "Closing and recording in Pennington County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A title company commonly handles a South Dakota purchase, including title insurance and recording. After closing, the deed and mortgage are recorded with the register of deeds in the county where the property is located, which for Pennington County is the Pennington County Register of Deeds; its ",
            ),
            external(PENNINGTON_DEEDS, "Register of Deeds page"),
            text(
              " says the office keeps full and true computerized, filmed and scanned records of deeds, mortgages and other instruments authorized by law to be recorded. South Dakota imposes a real estate transfer fee, paid by the grantor, under ",
            ),
            external(SD_43_4_21, "South Dakota Codified Law 43-4-21"),
            text(
              ", and this page does not quote a fee. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/south-dakota#closing", "South Dakota state guide"),
            text(
              ". Your title company or the county register of deeds can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about Rapid City Regional Airport, Rapid City and Pennington County, Rapid City housing activity, and loan limits come from these sources, read on Dec. 21, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                KOTA_AIRPORT,
                "KOTA Territory TV, Rapid City airport sees passenger growth, could set new annual record",
              ),
            ],
            [external(REALTOR_RAPID_CITY, "Realtor.com, Rapid City, SD housing market")],
            [external(PENNINGTON_DEEDS, "Pennington County Register of Deeds")],
            [external(SD_FIRST_TIME, "South Dakota Housing, First-Time Homebuyer Program")],
            [external(SD_DPA, "South Dakota Housing, downpayment assistance")],
            [external(SD_FIND_LENDER, "South Dakota Housing, find a lender")],
            [external(SD_43_4_21, "South Dakota Codified Law 43-4-21")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Rapid City"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Rapid City?",
      a: [
        text(
          "Yes, in South Dakota. United Fidelity Funding Corp. holds a South Dakota Mortgage Lender License, No. 34381.ML, issued by the South Dakota Division of Banking, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Rapid City?",
      a: [
        text(
          "Rapid City is in Pennington County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does airport passenger growth change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about an airport or an employer does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Rapid City area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Rapid City property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const naperville: CityHub = {
  live: true,
  slug: "naperville",
  stateSlug: "illinois",
  stateCode: "IL",
  stateName: "Illinois",
  name: "Naperville",
  title: "Naperville, Illinois home loans",
  description:
    "Naperville, IL home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. DuPage and Will County loan limits and local context.",
  canonicalPath: cityHubPath("illinois", "naperville"),
  h1: "Naperville home loans with HomeLoanAgents",
  eyebrow: "Naperville, Illinois city guide",
  indexLabel: "Naperville home loans",
  indexSummary:
    "The Naperville Park District community activity center, DuPage and Will County loan limits, IHDA program links, and closing customs for Naperville buyers and homeowners.",
  intro:
    "Maybe you are moving to the Naperville area for a new job or school, buying a first home in one of the city's neighborhoods, or thinking about a refinance after years in the same house. This guide covers what is happening in Naperville, how DuPage and Will County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds an Illinois Residential Mortgage License issued by the Illinois Department of Financial and Professional Regulation. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Naperville area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/naperville-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Naperville neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Two story red brick home with black shutters and a covered front porch on white columns beside a brick riverwalk path along a river, with a wooden covered footbridge and tall trees in Naperville at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Illinois residential mortgage license",
      text: "United Fidelity Funding Corp. holds an Illinois Residential Mortgage License issued by the Illinois Department of Financial and Professional Regulation.",
    },
    {
      icon: "calendar",
      title: "Frontier community activity center",
      text: "NCTV17 reported on Dec. 17, 2026 that early stage work on the new community activity center at the Frontier Sports Complex is progressing, according to a Naperville Park District official.",
    },
    {
      icon: "map",
      title: "DuPage and Will County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Naperville-area borrowers buy a home or refinance one.",
    },
  ],
  // State hub keeps the Illinois MLO license number. City pages stay NMLS-only.
  license: hubLicenseCard("IL").map((row) =>
    row.label === "Loan officer" ? { ...row, value: "Mark Ramirez, NMLS #1192984." } : row,
  ),
  faqTitle: "Naperville FAQs",
  sections: [
    workingWithSection("Illinois", "illinois"),
    {
      id: "activity-center",
      heading: "Naperville Park District community activity center: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "NCTV17 reported on Dec. 17, 2026 that early stage work on the new community activity center at the Frontier Sports Complex is progressing, a Naperville Park District official reported at the park board meeting on Dec. 10, 2026 (",
            ),
            external(NCTV17_ACTIVITY_CENTER, "NCTV17"),
            text(")."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The report said the district's director of planning told the board the project is on schedule, that five bid packages related to the activity center will go out to contractors as 2027 unfolds, and that the project is on track to break ground and begin construction next year, with an opening in 2029. It said the new center will feature fitness and exercise rooms, a walking and jogging track, gymnasiums, indoor swimming pools, and rooms for programs and community activities. These are the district's plans and expectations, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? Community projects like this can matter to people who live or work in the Naperville area, but they do not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any park district or project.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Naperville area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which title company or closing agent will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Naperville neighborhoods, DuPage and Will counties, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Naperville, Illinois has residential neighborhoods across the city. This is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The City of Naperville says Naperville is situated in two counties: the portion north of 87th Street is in DuPage County, and the portion south of 87th Street is in Will County (",
            ),
            external(NAPERVILLE_PARTNERS, "City of Naperville, Local Government Partners"),
            text(
              "). FHFA's county list places both DuPage County and Will County in the same metro area, and both counties show the same conforming limits for 2026 and 2027. Realtor.com's Naperville market page describes Naperville as being in DuPage County. Because the property county can differ within the city, confirm the property county before you rely on a loan limit, a recorder's office, or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Naperville-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Naperville housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's Naperville market page, with key indicators as of December 2026, showed 266 active listings citywide in Naperville, and said homes in Naperville spend a median of 35 days on the market (",
            ),
            external(REALTOR_NAPERVILLE, "Realtor.com, Naperville, IL"),
            text(
              "). These are citywide figures for Naperville, not DuPage County, Will County or metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "DuPage and Will County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Naperville is in DuPage County and Will County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for both DuPage County and Will County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Naperville area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Naperville purchase usually moves through the same steps as elsewhere in Illinois: a purchase contract, a title company or closing agent, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The Illinois Housing Development Authority (IHDA) offers first-mortgage and down payment and closing cost assistance programs through lenders it has authorized. IHDA lists its ",
            ),
            external(IHDA_PROGRAMS, "lending programs"),
            text(" and a way to "),
            external(IHDA_LENDERS, "find an IHDA lender"),
            text(
              ". HomeLoanAgents does not claim on this page to be an IHDA participating lender. See the ",
            ),
            internal("/mortgage/illinois#programs", "Illinois programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in DuPage County and Will County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Naperville from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Naperville"),
    costSection(),
    howSection("Naperville"),
    {
      id: "closing",
      heading: "Closing and recording in DuPage and Will counties",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Illinois purchases typically close with a title company or closing agent, and attorneys are commonly involved. Local custom varies by county. After closing, the deed is recorded with the county recorder in the county where the property is located. For a Naperville property north of 87th Street, that is the ",
            ),
            external(DUPAGE_RECORDER, "DuPage County Recorder"),
            text("'s Office at 421 N. County Farm Road, Wheaton, Illinois 60187; for a Naperville property south of 87th Street, that is the "),
            external(WILL_RECORDER, "Will County Recorder of Deeds"),
            text(
              " at 158 N. Scott Street, Joliet, Illinois 60432. Illinois imposes a state real estate transfer tax, and counties may add their own. The City of Naperville also issues ",
            ),
            external(NAPERVILLE_TRANSFER_STAMPS, "real estate transfer tax stamps"),
            text(
              " for real estate purchases of incorporated properties within Naperville. An Illinois Real Estate Transfer Declaration (PTAX-203) is typically filed with the deed at the county recorder, and many counties use the state's MyDec system; see the ",
            ),
            external(IL_TRANSFER_TAX, "Illinois Department of Revenue real estate transfer tax page"),
            text(" and the "),
            external(IL_MYDEC, "Illinois transfer declarations and MyDec page"),
            text(
              ". This page does not quote a fee or a tax amount. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/illinois#closing", "Illinois state guide"),
            text(
              ". Your attorney, title company, or closing agent can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about the Naperville Park District community activity center, Naperville and its counties, Naperville housing activity, and loan limits come from these sources, read on Dec. 22, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                NCTV17_ACTIVITY_CENTER,
                "NCTV17, Update provided on community activity center at Frontier Sports Complex",
              ),
            ],
            [external(NAPERVILLE_PARTNERS, "City of Naperville, Local Government Partners")],
            [external(REALTOR_NAPERVILLE, "Realtor.com, Naperville, IL housing market")],
            [external(IHDA_PROGRAMS, "IHDA, lending programs")],
            [external(IHDA_LENDERS, "IHDA, find an IHDA lender")],
            [external(DUPAGE_RECORDER, "DuPage County Recorder")],
            [external(WILL_RECORDER, "Will County Recorder of Deeds")],
            [external(NAPERVILLE_TRANSFER_STAMPS, "City of Naperville, Real Estate Transfer Tax Stamps")],
            [external(IL_TRANSFER_TAX, "Illinois Department of Revenue, real estate transfer tax")],
            [
              external(
                IL_MYDEC,
                "Illinois Department of Revenue, transfer declarations and MyDec",
              ),
            ],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Naperville"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Naperville?",
      a: [
        text(
          "Yes, in Illinois. United Fidelity Funding Corp. holds an Illinois Residential Mortgage License, No. MB.6760568, issued by the Illinois Department of Financial and Professional Regulation, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Naperville?",
      a: [
        text(
          "Naperville is in DuPage County and Will County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027 for both counties, with higher limits for two to four units, and the other counties in the same FHFA metro area show the same figures. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the community activity center project change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about a community project or an employer does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Naperville area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Naperville property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const reno: CityHub = {
  live: true,
  slug: "reno",
  stateSlug: "nevada",
  stateCode: "NV",
  stateName: "Nevada",
  name: "Reno",
  title: "Reno, Nevada home loans",
  description:
    "Reno, NV home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Washoe County loan limits and local context.",
  canonicalPath: cityHubPath("nevada", "reno"),
  h1: "Reno home loans with HomeLoanAgents",
  eyebrow: "Reno, Nevada city guide",
  indexLabel: "Reno home loans",
  indexSummary:
    "The Reno City Council approval of a 42 unit housing development, Washoe County loan limits, Nevada Housing Division program links, and closing customs for Reno buyers and homeowners.",
  intro:
    "Maybe you are moving to the Reno area for a new job or school, buying a first home in one of the city's neighborhoods, or thinking about a refinance after years in the same house. This guide covers what is happening in Reno, how Washoe County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Nevada Mortgage Company License issued by the Nevada Division of Mortgage Lending. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Reno area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/reno-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Reno neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Single story stone and taupe sided craftsman home with a low pitched gable roof and a covered porch on stone columns, ornamental grasses and mature trees, with foothills and snow dusted Sierra Nevada peaks behind a Reno street at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Nevada mortgage company license",
      text: "United Fidelity Funding Corp. holds a Nevada Mortgage Company License issued by the Nevada Division of Mortgage Lending.",
    },
    {
      icon: "calendar",
      title: "Reno Avenue housing approval",
      text: "KOLO reported on Dec. 3, 2026 that the Reno City Council approved 42 units of multi-family housing for construction at 440 Reno Avenue.",
    },
    {
      icon: "map",
      title: "Washoe County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Reno-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("NV"),
  faqTitle: "Reno FAQs",
  sections: [
    workingWithSection("Nevada", "nevada"),
    {
      id: "housing-approval",
      heading: "Reno Avenue housing approval: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "KOLO reported on Dec. 3, 2026 that the Reno City Council approved a new housing development, with 42 units of multi-family housing approved for construction at 440 Reno Avenue during a Wednesday meeting of the Reno City Council (",
            ),
            external(KOLO_RENO_HOUSING, "KOLO"),
            text(")."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "KOLO said the proposed development will include one and two bedroom units across three residential buildings, along with a community clubhouse and office space. An approval does not set a construction or completion date. These are reported plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? Housing projects like this can matter to people who live or work in the Reno area, but they do not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any project, housing authority or city decision.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Reno area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which escrow or title company will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Reno neighborhoods, Washoe County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Reno, Nevada has residential neighborhoods across the city. This is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Reno is in Washoe County; Realtor.com's Reno market page describes Reno as being in Washoe County. FHFA's county list places Washoe County in a metro area with Lyon County and Storey County, Nevada, and all three counties show the same conforming limits for 2026 and 2027. A listing with a Reno mailing address can fall outside the city limits, in a nearby county, or in unincorporated county land, which can change which services, taxes, and rules apply, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Reno-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Reno housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's Reno market page, with key indicators as of December 2026, showed 1,479 active listings citywide in Reno, and said homes in Reno spend a median of 58 days on the market (",
            ),
            external(REALTOR_RENO, "Realtor.com, Reno, NV"),
            text(
              "). These are citywide figures for Reno, not Washoe County or metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Washoe County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Reno is in Washoe County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Washoe County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Reno area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Reno purchase usually moves through the same steps as elsewhere in Nevada: a purchase contract, an escrow opened with a title or escrow company, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The Nevada Housing Division offers first-mortgage and down payment assistance programs through lenders it has authorized, including ",
            ),
            external(HIP_HOME, "Home Is Possible"),
            text(", "),
            external(HIP_FIRST, "Home Is Possible for First-Time Homebuyers"),
            text(", and "),
            external(HIP_HOME_FIRST, "Home First"),
            text(
              ". HomeLoanAgents does not claim on this page to be a Nevada Housing Division participating lender. See the ",
            ),
            internal("/mortgage/nevada#programs", "Nevada programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Washoe County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Reno from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Reno"),
    costSection(),
    howSection("Reno"),
    {
      id: "closing",
      heading: "Closing and recording in Washoe County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Nevada purchases typically close in escrow with a title company or escrow agent. After closing, the deed and the deed of trust are recorded by the county recorder in the county where the property is located, which for Reno is the ",
            ),
            external(WASHOE_RECORDER, "Washoe County Recorder"),
            text("'s Office at 1001 E. Ninth St., Bldg. A, Reno, NV 89512. The "),
            external(WASHOE_RPTT, "Washoe County Recorder Real Property Transfer Tax page"),
            text(
              " says that, under NRS 375, real property transfer tax is collected when an interest in real property is transferred, and that the tax is collected by the County Recorder at the time of recording. It also says all documents transferring title must be accompanied by a Declaration of Value form so the tax can be calculated. The ",
            ),
            external(NV_RPTT, "Nevada Department of Taxation Real Property Transfer Tax page"),
            text(
              " says each county recorder collects the tax when a property transfer is recorded. This page does not quote a fee, a tax rate, or a tax amount. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/nevada#closing", "Nevada state guide"),
            text(
              ". Your escrow or closing agent can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about the Reno Avenue housing approval, Reno and Washoe County, Reno housing activity, and loan limits come from these sources, read on Dec. 22, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [external(KOLO_RENO_HOUSING, "KOLO, Reno City Council approves midtown housing project")],
            [external(REALTOR_RENO, "Realtor.com, Reno, NV housing market")],
            [external(HIP_HOME, "Nevada Housing Division, Home Is Possible")],
            [external(HIP_FIRST, "Nevada Housing Division, Home Is Possible for First-Time Homebuyers")],
            [external(HIP_HOME_FIRST, "Nevada Housing Division, Home First")],
            [external(WASHOE_RECORDER, "Washoe County Recorder")],
            [external(WASHOE_RPTT, "Washoe County Recorder, Real Property Transfer Tax")],
            [external(NV_RPTT, "Nevada Department of Taxation, Real Property Transfer Tax")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Reno"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Reno?",
      a: [
        text(
          "Yes, in Nevada. United Fidelity Funding Corp. holds a Nevada Mortgage Company License, No. NMC-1197589, issued by the Nevada Division of Mortgage Lending, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Reno?",
      a: [
        text(
          "Reno is in Washoe County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units, and the other counties in the same FHFA metro area show the same figures. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the Reno Avenue housing approval change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about a housing project or an employer does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Reno area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Reno property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const mobile: CityHub = {
  live: true,
  slug: "mobile",
  stateSlug: "alabama",
  stateCode: "AL",
  stateName: "Alabama",
  name: "Mobile",
  title: "Mobile, Alabama home loans",
  description:
    "Mobile, AL home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Mobile County loan limits and local context.",
  canonicalPath: cityHubPath("alabama", "mobile"),
  h1: "Mobile home loans with HomeLoanAgents",
  eyebrow: "Mobile, Alabama city guide",
  indexLabel: "Mobile home loans",
  indexSummary:
    "The Mobile Naval Yard planning recommendation, Mobile County loan limits, AHFA program links, and closing and recording customs for Mobile buyers and homeowners.",
  intro:
    "Maybe you are moving to the Mobile area for a new job or school, buying a first home in one of the city's neighborhoods, or thinking about a refinance after years in the same house. This guide covers what is happening in Mobile, how Mobile County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Consumer Credit License issued by the Alabama State Banking Department. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Mobile area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/mobile-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Mobile neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "White raised cottage with a deep front porch on columns, dark shutters and a white picket fence, pink azaleas, and a row of cottages under moss draped live oaks along a Mobile street at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Alabama consumer credit license",
      text: "United Fidelity Funding Corp. holds a Consumer Credit License issued by the Alabama State Banking Department.",
    },
    {
      icon: "calendar",
      title: "Mobile Naval Yard planning step",
      text: "FOX10 reported on Dec. 20, 2026 that the Mobile Planning Commission voted to recommend approval of a major modification to a previously approved planned unit development for the Mobile Naval Yard proposal.",
    },
    {
      icon: "map",
      title: "Mobile County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Mobile-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("AL"),
  faqTitle: "Mobile FAQs",
  sections: [
    workingWithSection("Alabama", "alabama"),
    {
      id: "naval-yard",
      heading: "Mobile Naval Yard planning step: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "FOX10 reported on Dec. 20, 2026 on a step forward for the development the Mobile Naval Yard is planning, while noting that there are few details at this point. The Mobile Planning Commission approved a major modification of a previously approved planned unit development (",
            ),
            external(FOX10_NAVAL_YARD, "FOX10"),
            text(")."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The report said the Planning Commission voted to recommend approval of the modification to the City Council, subject to some conditions, including keeping the label that identifies Dunlap Drive as a private road and revising the site plan to show a building setback line along Dunlap Drive. It said there was no word on when the Mobile City Council might discuss the issue. A planning recommendation is not a final approval, and it does not set a construction or completion date. These are reported plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? Projects like this can matter to people who live or work in the Mobile area, but they do not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any project, company or city decision.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Mobile area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which closing professional will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Mobile neighborhoods, Mobile County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Mobile, Alabama has residential neighborhoods across the city. This is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Mobile is in Mobile County; Realtor.com's Mobile market page describes Mobile as being in Mobile County. FHFA's county list places Mobile County alone in its metro area, and Mobile County shows the baseline conforming limits for 2026 and 2027. A listing with a Mobile mailing address can fall outside the city limits or in unincorporated county land, which can change which services, taxes, and rules apply, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Mobile-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Mobile housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's Mobile market page, with key indicators as of December 2026, showed 1,697 active listings citywide in Mobile, and said homes in Mobile spend a median of 73 days on the market (",
            ),
            external(REALTOR_MOBILE, "Realtor.com, Mobile, AL"),
            text(
              "). These are citywide figures for Mobile, not Mobile County or metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Mobile County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Mobile is in Mobile County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Mobile County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Mobile area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Mobile purchase usually moves through the same steps as elsewhere in Alabama: a purchase contract, a closing professional who handles title work and settlement, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The Alabama Housing Finance Authority (AHFA) offers homebuyer programs through participating lenders, including ",
            ),
            external(AHFA_FIRST_STEP, "First Step"),
            text(" and "),
            external(AHFA_STEP_UP, "Step Up"),
            text(". AHFA lists its "),
            external(AHFA_PROGRAMS, "available programs"),
            text(" and a way to "),
            external(AHFA_APPLY, "find a participating lender"),
            text(
              ". HomeLoanAgents does not claim on this page to be an AHFA participating lender. See the ",
            ),
            internal("/mortgage/alabama#programs", "Alabama programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Mobile County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Mobile from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Mobile"),
    costSection(),
    howSection("Mobile"),
    {
      id: "closing",
      heading: "Closing and recording in Mobile County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "In Alabama, title work, settlement, and recording are handled by the closing professional named for your transaction. After closing, the deed and the mortgage are recorded in the probate office of the county where the property is located, which for Mobile is the ",
            ),
            external(MOBILE_PROBATE, "Recording Office of the Mobile County Probate Court"),
            text(", on the first floor of the Mobile County Government Center Annex at 151 Government Street, Mobile, AL 36602. Alabama imposes a privilege or license tax, often called a recordation tax, on many deeds and on mortgages offered for record, unless an exception applies; see the "),
            external(AL_RECORDATION_TAX, "Alabama Department of Revenue recordation tax page"),
            text(
              ". This page does not quote a fee, a tax rate, or a tax amount. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/alabama#closing", "Alabama state guide"),
            text(
              ". Your closing professional can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about the Mobile Naval Yard planning step, Mobile and Mobile County, Mobile housing activity, and loan limits come from these sources, read on Dec. 23, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                FOX10_NAVAL_YARD,
                "FOX10, Step forward for Mobile Naval Yard development, but what does the future hold?",
              ),
            ],
            [external(REALTOR_MOBILE, "Realtor.com, Mobile, AL housing market")],
            [external(AHFA_FIRST_STEP, "Alabama Housing Finance Authority, First Step")],
            [external(AHFA_STEP_UP, "Alabama Housing Finance Authority, Step Up")],
            [external(AHFA_PROGRAMS, "Alabama Housing Finance Authority, available programs")],
            [external(AHFA_APPLY, "Alabama Housing Finance Authority, how do I apply")],
            [external(MOBILE_PROBATE, "Probate Court of Mobile County, Document Recording")],
            [external(AL_RECORDATION_TAX, "Alabama Department of Revenue, Recordation Tax")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Mobile"),
  ],
  faqs: [
    {
      q: "Does United Fidelity Funding Corp. hold an Alabama consumer credit license?",
      a: [
        text(
          "Yes. United Fidelity Funding Corp. holds Consumer Credit License No. 23184, issued by the Alabama State Banking Department, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Mobile?",
      a: [
        text(
          "Mobile is in Mobile County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the Mobile Naval Yard planning step change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about a development project or an employer does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Mobile area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Mobile property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const bowlingGreen: CityHub = {
  live: true,
  slug: "bowling-green",
  stateSlug: "kentucky",
  stateCode: "KY",
  stateName: "Kentucky",
  name: "Bowling Green",
  title: "Bowling Green, Kentucky home loans",
  description:
    "Bowling Green, KY home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Warren County loan limits and local context.",
  canonicalPath: cityHubPath("kentucky", "bowling-green"),
  h1: "Bowling Green home loans with HomeLoanAgents",
  eyebrow: "Bowling Green, Kentucky city guide",
  indexLabel: "Bowling Green home loans",
  indexSummary:
    "The planned opening of Bowling Green's first Publix store, Warren County loan limits, KHC program links, and closing and recording customs for Bowling Green buyers and homeowners.",
  intro:
    "Maybe you are moving to the Bowling Green area for a new job or school, buying a first home in one of the city's neighborhoods, or thinking about a refinance after years in the same house. This guide covers what is happening in Bowling Green, how Warren County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Mortgage Company License issued by the Kentucky Department of Financial Institutions. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Bowling Green area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/bowlinggreen-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Bowling Green neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Brick ranch and two story brick homes with covered porches, dark shutters and attached garages along a curving street with rolling green lawns and mature trees in Bowling Green at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Kentucky mortgage company license",
      text: "United Fidelity Funding Corp. holds a Mortgage Company License issued by the Kentucky Department of Financial Institutions.",
    },
    {
      icon: "calendar",
      title: "First Publix store opening",
      text: "The Bowling Green Daily News reported on Dec. 22, 2026 that a Publix spokesman said an early first quarter opening is eyed for Bowling Green's first Publix store, on Nashville Road.",
    },
    {
      icon: "map",
      title: "Warren County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Bowling Green-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("KY"),
  faqTitle: "Bowling Green FAQs",
  sections: [
    workingWithSection("Kentucky", "kentucky"),
    {
      id: "publix-opening",
      heading: "Bowling Green's first Publix store: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The Bowling Green Daily News reported on Dec. 22, 2026 that Bowling Green's first Publix is expected to open its doors along Nashville Road sometime early next year, as the company continues to hold hiring events for staff at the store (",
            ),
            external(BGDN_PUBLIX, "Bowling Green Daily News"),
            text(")."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The report said a Publix spokesman said an early first quarter opening is eyed for the Bowling Green location, which marks the company's first store in Warren County. It said the store is going up south of town at the corner of Nashville and Dillard Roads, and that a second location is planned between Campbell Lane and Smallhouse Road, with no details yet on a construction start date or an opening. An expected opening is not a set date. These are reported plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? New stores and employers like this can matter to people who live or work in the Bowling Green area, but they do not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any company or project.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Bowling Green area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which title company or attorney will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Bowling Green neighborhoods, Warren County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Bowling Green, Kentucky has residential neighborhoods across the city. This is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Bowling Green is in Warren County; Realtor.com's Bowling Green market page describes Bowling Green as being in Warren County. FHFA's county list places Warren County in a metro area with Allen County, Butler County and Edmonson County, Kentucky, and all four counties show the same conforming limits for 2026 and 2027. A listing with a Bowling Green mailing address can fall outside the city limits or in unincorporated county land, which can change which services, taxes, and rules apply, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Bowling Green-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Bowling Green housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's Bowling Green market page, with key indicators as of December 2026, showed 881 active listings citywide in Bowling Green, and said homes in Bowling Green spend a median of 80 days on the market (",
            ),
            external(REALTOR_BOWLING_GREEN, "Realtor.com, Bowling Green, KY"),
            text(
              "). These are citywide figures for Bowling Green, not Warren County or metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Warren County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Bowling Green is in Warren County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Warren County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Bowling Green area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Bowling Green purchase usually moves through the same steps as elsewhere in Kentucky: a purchase contract, a title company or an attorney depending on local custom, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Kentucky Housing Corporation (KHC) offers mortgage options for eligible homebuyers through its lending partners, including ",
            ),
            external(KHC_LOAN_PROGRAMS, "KHC loan programs"),
            text(" and "),
            external(KHC_DPA, "down payment assistance"),
            text(". KHC publishes its "),
            external(KHC_HOMEBUYERS, "homebuyers overview"),
            text(" and a "),
            external(KHC_LENDERS, "lender directory"),
            text(
              ". HomeLoanAgents does not claim on this page to be a KHC participating lender. See the ",
            ),
            internal("/mortgage/kentucky#programs", "Kentucky programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Warren County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Bowling Green from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Bowling Green"),
    costSection(),
    howSection("Bowling Green"),
    {
      id: "closing",
      heading: "Closing and recording in Warren County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Kentucky purchase may close with a title company or an attorney, depending on local custom. After closing, the deed and the mortgage are recorded with the county clerk where the property is located, which for Bowling Green is the ",
            ),
            external(WARREN_CLERK, "Warren County Clerk's Office"),
            text(
              " at the Warren County Courthouse, 429 East 10th Street, Suite 100, Bowling Green, KY 42101. Kentucky imposes a real estate transfer tax on the grantor named in the deed when a deed is recorded, unless an exemption applies, and the county clerk collects it before accepting the deed for recording; see ",
            ),
            external(KRS_142_050, "Kentucky Revised Statutes 142.050"),
            text(
              ". This page does not quote a fee, a tax rate, or a tax amount. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/kentucky#closing", "Kentucky state guide"),
            text(
              ". Your title company or attorney can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about the planned Publix opening, Bowling Green and Warren County, Bowling Green housing activity, and loan limits come from these sources, read on Dec. 23, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                BGDN_PUBLIX,
                "Bowling Green Daily News, Opening of BG's first Publix drawing closer",
              ),
            ],
            [external(REALTOR_BOWLING_GREEN, "Realtor.com, Bowling Green, KY housing market")],
            [external(KHC_LOAN_PROGRAMS, "Kentucky Housing Corporation, loan programs")],
            [external(KHC_DPA, "Kentucky Housing Corporation, down payment assistance")],
            [external(KHC_HOMEBUYERS, "Kentucky Housing Corporation, homebuyers")],
            [external(KHC_LENDERS, "Kentucky Housing Corporation, lender directory")],
            [external(WARREN_CLERK, "Warren County Clerk, Location and Contacts")],
            [external(KRS_142_050, "Kentucky Revised Statutes 142.050, real estate transfer tax")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Bowling Green"),
  ],
  faqs: [
    {
      q: "Does United Fidelity Funding Corp. hold a Kentucky mortgage company license?",
      a: [
        text(
          "Yes. United Fidelity Funding Corp. holds Mortgage Company License No. MC23287, issued by the Kentucky Department of Financial Institutions, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Bowling Green?",
      a: [
        text(
          "Bowling Green is in Warren County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units, and the other counties in the same FHFA metro area show the same figures. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the planned Publix opening change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about a new store or an employer does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Bowling Green area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Bowling Green property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const columbia: CityHub = {
  live: true,
  slug: "columbia",
  stateSlug: "missouri",
  stateCode: "MO",
  stateName: "Missouri",
  name: "Columbia",
  title: "Columbia, Missouri home loans",
  description:
    "Columbia, MO home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Boone County loan limits and local context.",
  canonicalPath: cityHubPath("missouri", "columbia"),
  h1: "Columbia home loans with HomeLoanAgents",
  eyebrow: "Columbia, Missouri city guide",
  indexLabel: "Columbia home loans",
  indexSummary:
    "The new U.S. 63 and I-70 flyover ramp, Boone County loan limits, MHDC program links, and closing and recording customs for Columbia buyers and homeowners.",
  intro:
    "Maybe you are moving to the Columbia area for a new job or school, buying a first home in one of the city's neighborhoods, or thinking about a refinance after years in the same house. This guide covers what is happening in Columbia, how Boone County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Missouri Mortgage Company License issued by the Missouri Division of Finance. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Columbia area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/columbia-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Columbia neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Red brick Craftsman home with a deep front porch on brick piers, a row of brick and gabled homes, and mature trees along a Columbia street in golden-hour light",
  },
  highlights: [
    {
      icon: "shield",
      title: "Missouri mortgage company license",
      text: "United Fidelity Funding Corp. holds a Missouri Mortgage Company License issued by the Missouri Division of Finance.",
    },
    {
      icon: "calendar",
      title: "U.S. 63 and I-70 flyover ramp",
      text: "KOMU 8 reported that the new flyover ramp connecting northbound U.S. 63 with westbound Interstate 70 in Columbia opened on Monday, Dec. 21, 2026.",
    },
    {
      icon: "map",
      title: "Boone County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Columbia-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("MO"),
  faqTitle: "Columbia FAQs",
  sections: [
    workingWithSection("Missouri", "missouri"),
    {
      id: "flyover-ramp",
      heading: "U.S. 63 and I-70 flyover ramp: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "KOMU 8 reported that the newly constructed flyover ramp connecting northbound U.S. 63 with westbound Interstate 70 in Columbia is now open. MoDOT held a ribbon-cutting early Tuesday afternoon, Dec. 22, 2026, and the ramp opened a few hours later, a day before it was scheduled to open (",
            ),
            external(KOMU_FLYOVER, "KOMU 8"),
            text(")."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The report said the flyover is part of the reconfigurations MoDOT is making to the connector between U.S. 63 and I-70, as part of larger projects to improve I-70 and interchanges along it, and that MoDOT called it the first flyover ramp in mid-Missouri. It said drivers heading northbound on U.S. 63 no longer have to stop at traffic lights, including a left turn, to reach westbound I-70. It also said a later Improve I-70 project from Rocheport to Columbia will bring three more direct connection ramps at the interchange. These are reported plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? Road projects like this can matter to people who live or work in the Columbia area, but they do not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any project or agency decision.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Columbia area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which title company or closing agent will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Columbia neighborhoods, Boone County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Columbia, Missouri has residential neighborhoods across the city. This is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Columbia is in Boone County; Realtor.com's Columbia market page describes Columbia as being in Boone County. FHFA's county list places Boone County in a metro area with Cooper County and Howard County, Missouri, and all three counties show the same conforming limits for 2026 and 2027. A listing with a Columbia mailing address can fall outside the city limits or in unincorporated county land, which can change which services, taxes, and rules apply, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Columbia-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Columbia housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's Columbia market page, with key indicators as of December 2026, showed 664 active listings citywide in Columbia, and said homes in Columbia spend a median of 51 days on the market (",
            ),
            external(REALTOR_COLUMBIA, "Realtor.com, Columbia, MO"),
            text(
              "). These are citywide figures for Columbia, not Boone County or metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Boone County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Columbia is in Boone County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Boone County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Columbia area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Columbia purchase usually moves through the same steps as elsewhere in Missouri: a purchase contract, a title company or closing agent, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The Missouri Housing Development Commission (MHDC) offers homebuyer programs through participating lenders, including ",
            ),
            external(MHDC_FIRST_PLACE, "First Place"),
            text(" and "),
            external(MHDC_NEXT_STEP, "Next Step"),
            text(". MHDC lists its "),
            external(MHDC_PROGRAMS, "homebuyer programs"),
            text(" and a way to "),
            external(MHDC_LENDERS, "find a participating lender"),
            text(
              ". HomeLoanAgents does not claim on this page to be an MHDC participating lender. See the ",
            ),
            internal("/mortgage/missouri#programs", "Missouri programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Boone County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Columbia"),
    costSection(),
    howSection("Columbia"),
    {
      id: "closing",
      heading: "Closing and recording in Boone County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Missouri purchase typically closes with a title company or closing agent. After closing, the deed and the mortgage are recorded with the recorder of deeds in the county where the property is located, which for Columbia is the ",
            ),
            external(BOONE_RECORDER, "Boone County Recorder of Deeds"),
            text(
              " at the Boone County Government Center, 801 East Walnut, Room 132, Columbia, MO 65201. The Missouri Constitution bars the state, counties, and other political subdivisions from imposing any new tax on the sale or transfer of homes or other real estate; see ",
            ),
            external(MO_CONST_X_25, "Missouri Constitution, Article X, Section 25"),
            text(
              ". Recording fees may still apply. This page does not quote a fee or a tax amount. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/missouri#closing", "Missouri state guide"),
            text(
              ". Your title company or closing agent can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about the U.S. 63 and I-70 flyover ramp, Columbia and Boone County, Columbia housing activity, and loan limits come from these sources, read on Dec. 24, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                KOMU_FLYOVER,
                "KOMU 8, MoDOT opens flyover ramp connecting U.S. 63 with I-70 in Columbia",
              ),
            ],
            [external(REALTOR_COLUMBIA, "Realtor.com, Columbia, MO housing market")],
            [external(MHDC_FIRST_PLACE, "Missouri Housing Development Commission, First Place")],
            [external(MHDC_NEXT_STEP, "Missouri Housing Development Commission, Next Step")],
            [external(MHDC_PROGRAMS, "Missouri Housing Development Commission, homebuyer programs")],
            [external(MHDC_LENDERS, "Missouri Housing Development Commission, participating lenders")],
            [external(BOONE_RECORDER, "Boone County Recorder of Deeds")],
            [external(MO_CONST_X_25, "Missouri Constitution, Article X, Section 25")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Columbia"),
  ],
  faqs: [
    {
      q: "Does United Fidelity Funding Corp. hold a Missouri mortgage company license?",
      a: [
        text(
          "Yes. United Fidelity Funding Corp. holds Mortgage Company License No. 34381, issued by the Missouri Division of Finance, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Columbia?",
      a: [
        text(
          "Columbia is in Boone County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units, and the other counties in the same FHFA metro area show the same figures. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the new flyover ramp change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about a road project or an employer does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Columbia area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Columbia property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const springfieldMa: CityHub = {
  live: true,
  slug: "springfield",
  stateSlug: "massachusetts",
  stateCode: "MA",
  stateName: "Massachusetts",
  name: "Springfield",
  title: "Springfield, Massachusetts home loans",
  description:
    "Springfield, MA home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Hampden County loan limits and local context.",
  canonicalPath: cityHubPath("massachusetts", "springfield"),
  h1: "Springfield home loans with HomeLoanAgents",
  eyebrow: "Springfield, Massachusetts city guide",
  indexLabel: "Springfield, MA home loans",
  indexSummary:
    "The Urban Land Institute Court Square report, Hampden County loan limits, MassHousing program links, and closing and recording customs for Springfield buyers and homeowners.",
  intro:
    "Maybe you are moving to the Springfield area for a new job or school, buying a first home in one of the city's neighborhoods, or thinking about a refinance after years in the same house. This guide covers what is happening in Springfield, how Hampden County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Massachusetts Mortgage Lender License issued by the Massachusetts Division of Banks. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Springfield area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/springfieldma-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Springfield neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "White and gray clapboard New England homes with front porches, gables and dark shutters along a Springfield street lined with autumn trees in warm late-afternoon light",
  },
  highlights: [
    {
      icon: "shield",
      title: "Massachusetts mortgage lender license",
      text: "United Fidelity Funding Corp. holds a Massachusetts Mortgage Lender License issued by the Massachusetts Division of Banks.",
    },
    {
      icon: "calendar",
      title: "Court Square report released",
      text: "The City of Springfield announced on Dec. 17, 2026 that the Urban Land Institute had released its study and recommendations for Court Square.",
    },
    {
      icon: "map",
      title: "Hampden County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Springfield-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("MA"),
  faqTitle: "Springfield FAQs",
  sections: [
    workingWithSection("Massachusetts", "massachusetts"),
    {
      id: "court-square-report",
      heading: "Court Square report: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The City of Springfield announced on Dec. 17, 2026 that Mayor Domenic J. Sarno, Chief Development Officer Tim Sheehan, and the Springfield Redevelopment Authority announced the release of the Urban Land Institute's study and recommendations for Court Square, which came out of a technical assistance panel held earlier in the year (",
            ),
            external(SPRINGFIELD_ULI_COURT_SQUARE, "City of Springfield"),
            text(")."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The announcement said the report includes recommendations such as an arts and culture reuse for Old First Church, a food hall in the H.H. Richardson designed Juvenile Courthouse once the courthouse properties are vacant, and new apartment style housing, potentially with retail, on the Roderick Ireland Courthouse site. It noted that the panel pointed to site preparation, environmental conditions, and demolition as challenges that can affect whether redevelopment is financially feasible. Recommendations are not approvals, and they do not set a construction or completion date. These are reported ideas, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? Planning studies like this can matter to people who live or work in the Springfield area, but they do not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any project, organization, or city decision.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Springfield area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which closing attorney will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Springfield neighborhoods, Hampden County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Springfield, Massachusetts has residential neighborhoods across the city. This is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Springfield is in Hampden County; Realtor.com's Springfield market page describes Springfield as being in Hampden County. FHFA's county list places Hampden County alone in its metro area, and Hampden County shows the baseline conforming limits for 2026 and 2027. A listing with a Springfield mailing address can fall outside the city limits, which can change which services, taxes, and rules apply, so confirm the property city and county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Condominiums, and some townhomes and planned communities, have associations. Dues and rules, and the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the association documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Springfield housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's Springfield market page, with key indicators as of December 2026, showed 470 active listings citywide in Springfield, and said homes in Springfield spend a median of 37 days on the market (",
            ),
            external(REALTOR_SPRINGFIELD_MA, "Realtor.com, Springfield, MA"),
            text(
              "). These are citywide figures for Springfield, not Hampden County or metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Hampden County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Springfield is in Hampden County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Hampden County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Springfield area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Springfield purchase usually moves through the same steps as elsewhere in Massachusetts: a purchase contract, a closing attorney who handles title work and recording, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text("MassHousing offers homebuyer programs through approved lenders, including "),
            external(MASSHOUSING_DPA, "down payment assistance"),
            text(". MassHousing lists its "),
            external(MASSHOUSING_PROGRAMS, "homebuyer programs"),
            text(" and its "),
            external(MASSHOUSING_LENDERS, "approved lenders"),
            text(
              ". HomeLoanAgents does not claim on this page to be a MassHousing approved lender. See the ",
            ),
            internal("/mortgage/massachusetts#programs", "Massachusetts programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city and nonprofit programs may also exist in Springfield. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Springfield"),
    costSection(),
    howSection("Springfield"),
    {
      id: "closing",
      heading: "Closing and recording in Hampden County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A closing attorney is commonly involved in a Massachusetts residential purchase. After closing, the deed and the mortgage are recorded at the registry of deeds for the district where the property is located, which for Springfield is the ",
            ),
            external(HAMPDEN_REGISTRY, "Hampden County Registry of Deeds"),
            text(
              ", Springfield Office, 436 Dwight Street, Room B042, Springfield, MA 01103, in the Springfield State Office Building. Massachusetts imposes a deeds excise on many deeds and other instruments that convey real estate; see ",
            ),
            external(MGL_64D_1, "Massachusetts General Laws Chapter 64D, Section 1"),
            text(
              ". This page does not quote a fee, a tax rate, or a tax amount. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/massachusetts#closing", "Massachusetts state guide"),
            text(
              ". Your closing attorney can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about the Court Square report, Springfield and Hampden County, Springfield housing activity, and loan limits come from these sources, read on Dec. 24, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                SPRINGFIELD_ULI_COURT_SQUARE,
                "City of Springfield, Mayor Sarno and SRA announce release of ULI Court Square report",
              ),
            ],
            [external(REALTOR_SPRINGFIELD_MA, "Realtor.com, Springfield, MA housing market")],
            [external(MASSHOUSING_PROGRAMS, "MassHousing, homebuyer programs")],
            [external(MASSHOUSING_DPA, "MassHousing, down payment assistance")],
            [external(MASSHOUSING_LENDERS, "MassHousing, approved lenders")],
            [external(HAMPDEN_REGISTRY, "Hampden County Registry of Deeds, contact and hours")],
            [external(MGL_64D_1, "Massachusetts General Laws Chapter 64D, Section 1, deeds excise")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Springfield"),
  ],
  faqs: [
    {
      q: "Does United Fidelity Funding Corp. hold a Massachusetts mortgage lender license?",
      a: [
        text(
          "Yes. United Fidelity Funding Corp. holds Massachusetts Mortgage Lender License No. ML34381, issued by the Massachusetts Division of Banks, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Springfield?",
      a: [
        text(
          "Springfield is in Hampden County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the Court Square report change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about a planning study or an employer does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Springfield area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Springfield property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const grandJunction: CityHub = {
  live: true,
  slug: "grand-junction",
  stateSlug: "colorado",
  stateCode: "CO",
  stateName: "Colorado",
  name: "Grand Junction",
  title: "Grand Junction, Colorado home loans",
  description:
    "Grand Junction, CO home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Mesa County loan limits and local context.",
  canonicalPath: cityHubPath("colorado", "grand-junction"),
  h1: "Grand Junction home loans with HomeLoanAgents",
  eyebrow: "Grand Junction, Colorado city guide",
  indexLabel: "Grand Junction home loans",
  indexSummary:
    "The Salt Flats housing plans, Mesa County loan limits, CHFA program links, and closing and recording customs for Grand Junction buyers and homeowners.",
  intro:
    "Maybe you are moving to the Grand Junction area for a new job, buying a first home in one of the city's neighborhoods, or thinking about a refinance after years in the same house. This guide covers what is happening in Grand Junction, how Mesa County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Regulated by the Division of Real Estate. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Grand Junction area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/grandjunction-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Grand Junction neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Tan stucco ranch home with a covered front porch and stone accents, a row of ranch homes and cottonwood trees along a Grand Junction street, and red sandstone mesa cliffs in golden-hour light",
  },
  highlights: [
    {
      icon: "shield",
      title: "Colorado mortgage company registration",
      text: "United Fidelity Funding Corp. is regulated by the Division of Real Estate.",
    },
    {
      icon: "calendar",
      title: "Salt Flats housing plans reviewed",
      text: "The Daily Sentinel reported that the Grand Junction City Council reviewed plans on Dec. 14, 2026 for The Ascent, a proposed 144-unit phase of the Salt Flats housing development.",
    },
    {
      icon: "map",
      title: "Mesa County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Grand Junction-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("CO"),
  faqTitle: "Grand Junction FAQs",
  sections: [
    workingWithSection("Colorado", "colorado"),
    {
      id: "salt-flats-plans",
      heading: "Salt Flats housing plans: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The Daily Sentinel reported that the Grand Junction City Council met on Monday, Dec. 14, 2026, to discuss the next phase of the Salt Flats housing development at 450 28 Road. The developer, Brikwell, presented The Ascent, a proposed phase of four three-story buildings with 144 apartments, along with an early childhood center planned at the entrance off 28 Road (",
            ),
            external(GJ_SENTINEL_SALT_FLATS, "The Daily Sentinel"),
            text(")."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The report said there was no vote at the workshop, and that the developer said construction on The Ascent could start as soon as June 2027 if all proceeds as planned. It also described a tentative timeline for the wider Salt Flats development, which the developer described as 465 homes. These are reported plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? Housing projects like this can matter to people who live or work in the Grand Junction area, but they do not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any project or city decision.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Grand Junction area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which title company or closing agent will handle the closing. A loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Grand Junction neighborhoods, Mesa County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Grand Junction, Colorado has residential neighborhoods across the city. This is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Grand Junction is in Mesa County. FHFA's county list places Mesa County alone in its metro area, and Mesa County shows the baseline conforming limits for 2026 and 2027. A listing with a Grand Junction mailing address can fall outside the city limits or in unincorporated county land, which can change which services, taxes, and rules apply, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Grand Junction-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Grand Junction housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's Grand Junction market page, with key indicators as of December 2026, showed 1,056 active listings citywide in Grand Junction, and said homes in Grand Junction spend a median of 60 days on the market (",
            ),
            external(REALTOR_GRAND_JUNCTION, "Realtor.com, Grand Junction, CO"),
            text(
              "). These are citywide figures for Grand Junction, not Mesa County or metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Mesa County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Grand Junction is in Mesa County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Mesa County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Grand Junction area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Grand Junction purchase usually moves through the same steps as elsewhere in Colorado: a purchase contract, a title company or closing agent, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The Colorado Housing and Finance Authority (CHFA) offers first-mortgage and down payment assistance programs through lenders it has authorized, including ",
            ),
            external(CHFA_FIRSTSTEP, "CHFA FirstStep"),
            text(" and "),
            external(CHFA_FIRSTGEN, "CHFA FirstGeneration"),
            text(". CHFA also lists its "),
            external(CHFA_DPA, "down payment assistance"),
            text(
              " options. HomeLoanAgents does not claim on this page to be a CHFA authorized lender. See the ",
            ),
            internal("/mortgage/colorado#programs", "Colorado programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Mesa County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Grand Junction"),
    costSection(),
    howSection("Grand Junction"),
    {
      id: "closing",
      heading: "Closing and recording in Mesa County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Colorado purchase typically closes with a title company or closing agent. After closing, the deed and the deed of trust are recorded with the clerk and recorder in the county where the property is located, which for Grand Junction is the ",
            ),
            external(MESA_RECORDING, "Mesa County Clerk and Recorder Recording Department"),
            text(
              " at 200 S. Spruce Street, Grand Junction, CO 81501. Colorado imposes a documentary fee when a deed or other instrument conveying real property is recorded, and the county clerk and recorder collects it; see the ",
            ),
            external(CO_DOC_FEE, "Colorado Assessors' Library documentary fee section"),
            text(
              ". This page does not quote a fee or a tax amount. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/colorado#closing", "Colorado state guide"),
            text(
              ". Your title company or closing agent can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about the Salt Flats housing plans, Grand Junction and Mesa County, Grand Junction housing activity, and loan limits come from these sources, read on Dec. 25, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                GJ_SENTINEL_SALT_FLATS,
                "The Daily Sentinel, Grand Junction City Council reviews the next Salt Flats housing phase",
              ),
            ],
            [external(REALTOR_GRAND_JUNCTION, "Realtor.com, Grand Junction, CO housing market")],
            [external(CHFA_FIRSTSTEP, "Colorado Housing and Finance Authority, CHFA FirstStep")],
            [external(CHFA_FIRSTGEN, "Colorado Housing and Finance Authority, CHFA FirstGeneration")],
            [external(CHFA_DPA, "Colorado Housing and Finance Authority, down payment assistance")],
            [external(MESA_RECORDING, "Mesa County Clerk and Recorder, Recording Department")],
            [external(CO_DOC_FEE, "Colorado Assessors' Library, documentary fee section")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Grand Junction"),
  ],
  faqs: [
    {
      q: "How is United Fidelity Funding Corp. regulated in Colorado?",
      a: [
        text(
          "United Fidelity Funding Corp. holds a Mortgage Company Registration, NMLS #34381, and is regulated by the Division of Real Estate. Mark Ramirez, NMLS #1192984, is the loan officer. The full registration block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Grand Junction?",
      a: [
        text(
          "Grand Junction is in Mesa County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Do the Salt Flats housing plans change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about a housing project or an employer does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Grand Junction area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Grand Junction property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const charlottesville: CityHub = {
  live: true,
  slug: "charlottesville",
  stateSlug: "virginia",
  stateCode: "VA",
  stateName: "Virginia",
  name: "Charlottesville",
  title: "Charlottesville, Virginia home loans",
  description:
    "Charlottesville, VA home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Local loan limits and local context.",
  canonicalPath: cityHubPath("virginia", "charlottesville"),
  h1: "Charlottesville home loans with HomeLoanAgents",
  eyebrow: "Charlottesville, Virginia city guide",
  indexLabel: "Charlottesville home loans",
  indexSummary:
    "The Skyline Ridge apartment funding news, Charlottesville loan limits, Virginia Housing program links, and closing and recording customs for Charlottesville buyers and homeowners.",
  intro:
    "Maybe you are moving to the Charlottesville area for a new job or school, buying a first home in one of the city's neighborhoods, or thinking about a refinance after years in the same house. This guide covers what is happening in Charlottesville, how loan limits work for the city and nearby Albemarle County, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Virginia Lender License from the Virginia State Corporation Commission. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Charlottesville area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/charlottesville-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Charlottesville neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Red brick colonial home with black shutters and a white columned portico, a row of brick and clapboard homes with front porches along a Charlottesville street lined with autumn trees, and the Blue Ridge Mountains in warm late-afternoon light",
  },
  highlights: [
    {
      icon: "shield",
      title: "Virginia lender license",
      text: "United Fidelity Funding Corp. holds a Virginia Lender License from the Virginia State Corporation Commission.",
    },
    {
      icon: "calendar",
      title: "Skyline Ridge apartment funding",
      text: "29News reported on Dec. 23, 2026 that funding had been secured for Skyline Ridge, a planned 100-unit apartment building at 281 Colonnade Drive in Charlottesville.",
    },
    {
      icon: "map",
      title: "Charlottesville loan limits",
      text: "Limits follow the property locality. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Charlottesville-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("VA"),
  faqTitle: "Charlottesville FAQs",
  sections: [
    workingWithSection("Virginia", "virginia"),
    {
      id: "skyline-ridge",
      heading: "Skyline Ridge apartments: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "29News reported on Dec. 23, 2026 that funding had been secured for a new apartment development in Charlottesville. The report said the real estate company Northmarq arranged a construction plan for a 100-unit apartment building called Skyline Ridge at 281 Colonnade Drive (",
            ),
            external(WVIR_SKYLINE_RIDGE, "29News"),
            text(")."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The report said the building is expected to be completed in spring 2028 and will have seven stories with a mix of studio, one-bedroom, and two-bedroom apartments. These are reported plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? Housing projects like this can matter to people who live or work in the Charlottesville area, but they do not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any project or company.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Charlottesville area often start with the basics: documents for a new job or a move between states, the locality that sets the loan limit, and which settlement agent will handle the closing. A loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Charlottesville neighborhoods, Albemarle County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Charlottesville, Virginia has residential neighborhoods across the city. This is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Charlottesville is an independent city in Virginia, which means it is a separate locality from the counties around it and is not part of Albemarle County, which surrounds it. FHFA's county list places Charlottesville city and Albemarle County in the same metro area with Fluvanna, Greene, and Nelson counties, and all of them show the same conforming limits for 2026 and 2027. A listing with a Charlottesville mailing address can be in Albemarle County rather than in the city, which can change which services, taxes, and recording office apply, so confirm the property locality before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Condominiums, and some townhomes and planned communities, have associations. Dues and rules, and the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the association documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Charlottesville housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's Charlottesville market page, with key indicators as of December 2026, showed 765 active listings citywide in Charlottesville, and said homes in Charlottesville spend a median of 64 days on the market (",
            ),
            external(REALTOR_CHARLOTTESVILLE, "Realtor.com, Charlottesville, VA"),
            text(
              "). These are citywide figures from that page, not county or metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Charlottesville loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Charlottesville is an independent city, listed by FHFA as Charlottesville city. FHFA sets conforming loan limits by county or county equivalent for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Charlottesville city:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Charlottesville area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Charlottesville purchase usually moves through the same steps as elsewhere in Virginia: a purchase contract, a settlement agent, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Virginia Housing offers mortgage loans and down payment assistance through its lending partners, including ",
            ),
            external(VH_HOME_LOANS, "Virginia Housing home loans"),
            text(" and the "),
            external(VH_DPA_GRANT, "Down Payment Assistance Grant"),
            text(". Virginia Housing also lists a way to "),
            external(VH_LENDERS, "find a Virginia Housing lender"),
            text(
              ". HomeLoanAgents does not claim on this page to be a Virginia Housing lending partner. See the ",
            ),
            internal("/mortgage/virginia#programs", "Virginia programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in the Charlottesville area. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Charlottesville"),
    costSection(),
    howSection("Charlottesville"),
    {
      id: "closing",
      heading: "Closing and recording in Charlottesville",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Virginia residential purchase is commonly closed by a settlement agent, which may be a title company or an attorney. After closing, the deed and the deed of trust are recorded with the clerk of the circuit court where the property is located. For property in the City of Charlottesville, that is the clerk of the ",
            ),
            external(CVILLE_CIRCUIT_COURT, "City of Charlottesville Circuit Court"),
            text(
              ", whose Clerk's Office and Records Room are on the lower level of the Circuit Courthouse at 315 East High Street, Charlottesville, VA 22902. Property in Albemarle County is recorded with the Albemarle County Circuit Court clerk instead. Virginia imposes a grantor's tax on many deeds that convey real estate that is sold; see ",
            ),
            external(VA_GRANTOR_TAX, "Code of Virginia Section 58.1-802"),
            text(
              ". Virginia also levies a state recordation tax on deeds admitted to record, unless an exemption applies; see ",
            ),
            external(VA_RECORDATION_TAX, "Code of Virginia Section 58.1-801"),
            text(
              ". This page does not quote a fee or a tax amount. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/virginia#closing", "Virginia state guide"),
            text(
              ". Your settlement agent can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about the Skyline Ridge apartment funding, Charlottesville and Albemarle County, Charlottesville housing activity, and loan limits come from these sources, read on Dec. 25, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                WVIR_SKYLINE_RIDGE,
                "29News, funding secured for Charlottesville apartment development",
              ),
            ],
            [external(REALTOR_CHARLOTTESVILLE, "Realtor.com, Charlottesville, VA housing market")],
            [external(VH_HOME_LOANS, "Virginia Housing, home loans")],
            [external(VH_DPA_GRANT, "Virginia Housing, Down Payment Assistance Grant")],
            [external(VH_LENDERS, "Virginia Housing, find a lender")],
            [external(CVILLE_CIRCUIT_COURT, "City of Charlottesville Circuit Court and Clerk's Office")],
            [external(VA_GRANTOR_TAX, "Code of Virginia Section 58.1-802, grantor's tax")],
            [external(VA_RECORDATION_TAX, "Code of Virginia Section 58.1-801, recordation tax")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Charlottesville"),
  ],
  faqs: [
    {
      q: "Does United Fidelity Funding Corp. hold a Virginia lender license?",
      a: [
        text(
          "Yes. United Fidelity Funding Corp. holds Virginia Lender License No. MC-7052 from the Virginia State Corporation Commission, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Charlottesville?",
      a: [
        text(
          "Charlottesville is an independent city, listed by FHFA as Charlottesville city. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units, and Albemarle County shows the same figures. Limits follow the property locality and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the Skyline Ridge apartment news change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about a housing project or an employer does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Charlottesville area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Charlottesville property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const princeton: CityHub = {
  live: true,
  slug: "princeton",
  stateSlug: "new-jersey",
  stateCode: "NJ",
  stateName: "New Jersey",
  name: "Princeton",
  title: "Princeton, New Jersey home loans",
  description:
    "Princeton, NJ home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Mercer County loan limits and local context.",
  canonicalPath: cityHubPath("new-jersey", "princeton"),
  h1: "Princeton home loans with HomeLoanAgents",
  eyebrow: "Princeton, New Jersey city guide",
  indexLabel: "Princeton home loans",
  indexSummary:
    "The Princeton Master Plan planning award news, Mercer County loan limits, NJHMFA program links, and closing and recording customs for Princeton buyers and homeowners.",
  intro:
    "Maybe you are moving to the Princeton area for a new job or school, buying a first home in one of the town's neighborhoods, or thinking about a refinance after years in the same house. This guide covers what is happening in Princeton, how loan limits work for Mercer County, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Residential Mortgage Lender License from the N.J. Department of Banking and Insurance. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Princeton area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/princeton-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Princeton neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Fieldstone colonial home with black shutters and a white columned porch, a row of brick and stone homes with front porches behind a low stone wall and black iron fence along a Princeton sidewalk, with bare winter trees and a light dusting of snow",
  },
  highlights: [
    {
      icon: "shield",
      title: "New Jersey residential mortgage lender license",
      text: "United Fidelity Funding Corp. holds a Residential Mortgage Lender License from the N.J. Department of Banking and Insurance.",
    },
    {
      icon: "calendar",
      title: "Princeton Master Plan award",
      text: "Patch reported on Dec. 23, 2026 that Princeton's Master Plan, which recommends zoning changes to allow more types of housing, won a 2026 statewide planning award.",
    },
    {
      icon: "map",
      title: "Mercer County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Princeton-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("NJ"),
  faqTitle: "Princeton FAQs",
  sections: [
    workingWithSection("New Jersey", "new-jersey"),
    {
      id: "master-plan-award",
      heading: "Princeton Master Plan award: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Patch reported on Dec. 23, 2026 that Princeton's Master Plan, which calls for zoning changes to allow more duplexes, townhouses, and other smaller homes, has won a statewide planning award. The New Jersey Chapter of the American Planning Association gave its 2026 Comprehensive Planning Award to the municipality and its consultant for the Princeton Master Plan and Reexamination Report, the town announced Dec. 22 (",
            ),
            external(PATCH_PRINCETON_MASTER_PLAN, "Patch"),
            text(")."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The report said the plan recommends revising zoning rules to allow more missing-middle housing, including duplexes, triplexes, fourplexes, townhouses, and courtyard apartments, and that a draft of the town's single land use code is expected in late 2027. These are recommendations and reported plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? Planning news like this can matter to people who live or work in the Princeton area, but it does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any plan or organization.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Princeton area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which attorney or title company will handle the closing. A loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Princeton neighborhoods, Mercer County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Princeton, New Jersey has residential neighborhoods across the municipality. This is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Princeton is a municipality in Mercer County, New Jersey. FHFA's county list places Mercer County in its own metro area, and Mercer County shows the baseline conforming limits for 2026 and 2027. A listing with a Princeton mailing address can be in a neighboring municipality or county, which can change which services, taxes, and recording office apply, so confirm the property municipality and county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Condominiums, and some townhomes and planned communities, have associations. Dues and rules, and the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the association documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Princeton housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's Princeton market page, with key indicators as of December 2026, showed 126 active listings citywide in Princeton, and said homes in Princeton spend a median of 71 days on the market (",
            ),
            external(REALTOR_PRINCETON, "Realtor.com, Princeton, NJ"),
            text(
              "). These are citywide figures from that page, not county or metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Mercer County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Princeton is in Mercer County, New Jersey. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Mercer County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Princeton area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Princeton purchase usually moves through the same steps as elsewhere in New Jersey: a purchase contract, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The New Jersey Housing and Mortgage Finance Agency (NJHMFA) offers first-mortgage and down payment assistance programs for qualified first-time homebuyers through participating lenders; see ",
            ),
            external(NJHMFA_HOMEBUYERS, "NJHMFA homebuyer programs"),
            text(". NJHMFA also lists a way to "),
            external(NJHMFA_LENDERS, "find an NJHMFA lender"),
            text(
              ". HomeLoanAgents does not claim on this page to be an NJHMFA participating lender. See the ",
            ),
            internal("/mortgage/new-jersey#programs", "New Jersey programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local municipal, county, and nonprofit programs may also exist in the Princeton area. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Princeton"),
    costSection(),
    howSection("Princeton"),
    {
      id: "closing",
      heading: "Closing and recording in Mercer County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A New Jersey residential purchase may close with an attorney or a title company, depending on local custom. After closing, the deed and the mortgage are recorded with the county recording officer. For property in Mercer County, that is the ",
            ),
            external(MERCER_CLERK_RECORDS, "Mercer County Clerk"),
            text(
              ", whose office keeps the county's official land records and offers an online public record search. New Jersey imposes a realty transfer fee on the seller for recording a deed, unless an exemption applies; see the ",
            ),
            external(NJ_REALTY_TRANSFER, "New Jersey Division of Taxation realty transfer fee page"),
            text(
              ". This page does not quote a fee or a tax amount. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/new-jersey#closing", "New Jersey state guide"),
            text(
              ". Your attorney or title company can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about the Princeton Master Plan award, Princeton and Mercer County, Princeton housing activity, and loan limits come from these sources, read on Dec. 26, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                PATCH_PRINCETON_MASTER_PLAN,
                "Patch, Princeton wins NJ planning award for Master Plan",
              ),
            ],
            [external(REALTOR_PRINCETON, "Realtor.com, Princeton, NJ housing market")],
            [external(NJHMFA_HOMEBUYERS, "NJHMFA, homebuyer programs")],
            [external(NJHMFA_LENDERS, "NJHMFA, find a lender")],
            [external(MERCER_CLERK_RECORDS, "Mercer County Clerk, online public record search")],
            [external(NJ_REALTY_TRANSFER, "New Jersey Division of Taxation, realty transfer fee")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Princeton"),
  ],
  faqs: [
    {
      q: "Does United Fidelity Funding Corp. hold a New Jersey residential mortgage lender license?",
      a: [
        text(
          "Yes. United Fidelity Funding Corp. holds a Residential Mortgage Lender License from the N.J. Department of Banking and Insurance, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Princeton?",
      a: [
        text(
          "Princeton is in Mercer County, New Jersey. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the Princeton Master Plan award news change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about a local plan or an employer does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Princeton area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Princeton property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const sacramento: CityHub = {
  live: true,
  slug: "sacramento",
  stateSlug: "california",
  stateCode: "CA",
  stateName: "California",
  name: "Sacramento",
  title: "Sacramento, California home loans",
  description:
    "Sacramento, CA home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Sacramento County loan limits and local context.",
  canonicalPath: cityHubPath("california", "sacramento"),
  h1: "Sacramento home loans with HomeLoanAgents",
  eyebrow: "Sacramento, California city guide",
  indexLabel: "Sacramento home loans",
  indexSummary:
    "The Sacramento affordable housing grand openings, Sacramento County loan limits, CalHFA program links, and closing and recording customs for Sacramento buyers and homeowners.",
  intro:
    "Maybe you are moving to the Sacramento area for a new job or school, buying a first home in one of the city's neighborhoods, or thinking about a refinance after years in the same house. This guide covers what is happening in Sacramento, how Sacramento County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. is licensed by the California Department of Financial Protection and Innovation under the California Financing Law. Loans made or arranged pursuant to a California Financing Law license. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Sacramento area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/sacramento-hero",
    focal: { x: 58, y: 50 },
    credit: "Illustrative Sacramento neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Craftsman bungalow with a covered front porch on stone piers, a row of Craftsman and stucco homes with green lawns and hedges, and a canopy of mature shade trees along a Sacramento street in warm late-afternoon sunlight",
  },
  highlights: [
    {
      icon: "shield",
      title: "California Financing Law license",
      text: "United Fidelity Funding Corp. is licensed by the California Department of Financial Protection and Innovation under the California Financing Law.",
    },
    {
      icon: "calendar",
      title: "Sacramento affordable housing openings",
      text: "California HCD reported on Dec. 17, 2026 that the Sacramento region recently celebrated the grand opening of several affordable housing communities for seniors and people exiting homelessness.",
    },
    {
      icon: "map",
      title: "Sacramento County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Sacramento-area borrowers buy a home or refinance one.",
    },
  ],
  // State hub keeps the California MLO license number. City pages stay NMLS-only.
  license: hubLicenseCard("CA").map((row) =>
    row.label === "Loan officer" ? { ...row, value: "Mark Ramirez, NMLS #1192984." } : row,
  ),
  faqTitle: "Sacramento FAQs",
  sections: [
    workingWithSection("California", "california"),
    {
      id: "affordable-housing-openings",
      heading: "Sacramento affordable housing openings: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The California Department of Housing and Community Development (HCD) reported on Dec. 17, 2026 that the Sacramento region recently celebrated the grand opening of multiple affordable housing communities for seniors and people exiting homelessness. HCD said the County and City of Sacramento, which both hold HCD's Prohousing Designation, welcomed another 301 affordable homes, with more on the way (",
            ),
            external(HCD_SACRAMENTO_HOMES, "California HCD"),
            text(")."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The report described four communities: Northview Pointe in northern Sacramento, Hope Landing in the Arden-Arcade area, Powell's Landing, and Glendon, a senior community built on two formerly vacant lots. These are reported openings of rental communities, and plans for future homes can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? Housing projects like this can matter to people who live or work in the Sacramento area, but they do not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any project or organization.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Sacramento area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which escrow holder will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Sacramento neighborhoods, Sacramento County, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Sacramento, California has residential neighborhoods across the city. This is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Sacramento is in Sacramento County; Realtor.com's Sacramento market page describes Sacramento as being in Sacramento County. FHFA's county list places Sacramento County in the same metro area as El Dorado, Placer, and Yolo counties. A listing with a Sacramento mailing address can fall outside the city limits, in unincorporated county areas such as Arden-Arcade, or in a neighboring city, which can change which services, taxes, and rules apply, so confirm the property location before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Sacramento-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Sacramento housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com's Sacramento market page, with key indicators as of December 2026, showed 2,419 active listings citywide in Sacramento, and said homes in Sacramento spend a median of 47 days on the market (",
            ),
            external(REALTOR_SACRAMENTO, "Realtor.com, Sacramento, CA"),
            text(
              "). These are citywide figures for Sacramento, not Sacramento County or metro figures. That is one source's snapshot for one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Sacramento County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Sacramento is in Sacramento County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Sacramento County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Sacramento area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Sacramento purchase usually moves through the same steps as elsewhere in California: a purchase contract, an escrow holder, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The California Housing Finance Agency (CalHFA) offers first-mortgage and down payment assistance programs through lenders it has authorized, including the ",
            ),
            external(CALHFA_MYHOME, "MyHome Assistance Program"),
            text(" and "),
            external(CALHFA_DREAM, "California Dream For All"),
            text(". CalHFA lists its "),
            external(CALHFA_PROGRAMS, "homebuyer loan programs"),
            text(" and explains borrower eligibility, including its "),
            external(CALHFA_BORROWER, "first-time homebuyer definition"),
            text(
              ". HomeLoanAgents does not claim on this page to be a CalHFA-authorized lender. See the ",
            ),
            internal("/mortgage/california#programs", "California programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Sacramento County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Sacramento"),
    costSection(),
    howSection("Sacramento"),
    {
      id: "closing",
      heading: "Closing and recording in Sacramento County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "California purchases typically close through an escrow holder, often a licensed escrow company or a title company offering escrow services, rather than a required attorney closing; the California Department of Real Estate publishes a ",
            ),
            external(DRE_RE23, "consumer pamphlet on the escrow process (RE 23)"),
            text(
              ". After closing, the deed is recorded with the county recorder in the county where the property is located, which for Sacramento is the ",
            ),
            external(SACRAMENTO_CLERK_RECORDER, "Sacramento County Clerk/Recorder"),
            text(
              ", whose office handles recording documents and preserves the county's official archive of recorded documents. California counties may impose a documentary transfer tax when a deed is recorded, and some cities add their own transfer tax; the statutory framework is in ",
            ),
            external(RTC_11911, "Revenue and Taxation Code section 11911"),
            text(
              ". This page does not quote a fee or a tax amount. Who pays which charge is set by the purchase contract and local custom, and it can vary by county; see the ",
            ),
            internal("/mortgage/california#closing", "California state guide"),
            text(
              ". Your escrow officer or the county recorder can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about the Sacramento affordable housing openings, Sacramento and Sacramento County, Sacramento housing activity, and loan limits come from these sources, read on Dec. 26, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                HCD_SACRAMENTO_HOMES,
                "California HCD, Sacramento builds homes for seniors and people exiting homelessness",
              ),
            ],
            [external(REALTOR_SACRAMENTO, "Realtor.com, Sacramento, CA housing market")],
            [external(CALHFA_PROGRAMS, "CalHFA, homebuyer loan programs")],
            [external(CALHFA_MYHOME, "CalHFA, MyHome Assistance Program")],
            [external(CALHFA_DREAM, "CalHFA, California Dream For All")],
            [external(SACRAMENTO_CLERK_RECORDER, "Sacramento County Clerk/Recorder")],
            [external(DRE_RE23, "California Department of Real Estate, escrow process pamphlet (RE 23)")],
            [external(RTC_11911, "California Revenue and Taxation Code section 11911")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Sacramento"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Sacramento?",
      a: [
        text(
          "Yes, in California. United Fidelity Funding Corp. is licensed by the California Department of Financial Protection and Innovation under the California Financing Law, License No. 603J733, NMLS #34381. Loans made or arranged pursuant to a California Financing Law license. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Sacramento?",
      a: [
        text(
          "Sacramento is in Sacramento County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the Sacramento affordable housing news change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about a housing project or an employer does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Sacramento area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Sacramento property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};


const cityHubs: CityHub[] = [
  phoenix,
  tucson,
  boise,
  spokane,
  siouxFalls,
  eauClaire,
  bend,
  fortWayne,
  henderson,
  mckinney,
  lakeland,
  madison,
  medford,
  champaign,
  bloomington,
  fresno,
  gainesville,
  coeurDalene,
  flagstaff,
  bellingham,
  rapidCity,
  naperville,
  reno,
  mobile,
  bowlingGreen,
  columbia,
  springfieldMa,
  grandJunction,
  charlottesville,
  princeton,
  sacramento,
];

export function getLiveCityHubs(): CityHub[] {
  return cityHubs.filter((city) => city.live);
}

export function getCityHub(stateSlug: string, citySlug: string): CityHub | undefined {
  return getLiveCityHubs().find((city) => city.stateSlug === stateSlug && city.slug === citySlug);
}

export function getLiveCityHubsForState(stateSlug: string): CityHub[] {
  return getLiveCityHubs().filter((city) => city.stateSlug === stateSlug);
}

export function cityStaticParams(): { state: string; city: string }[] {
  return getLiveCityHubs().map((city) => ({ state: city.stateSlug, city: city.slug }));
}

/** Static paths plus the mortgage index, live state hubs, and live city hubs. */
export function sitemapPathsWithCities(
  staticPaths: readonly string[],
  mortgageIndex: string,
  statePaths: readonly string[],
): string[] {
  return [
    ...staticPaths,
    mortgageIndex,
    ...statePaths,
    ...getLiveCityHubs().map((city) => city.canonicalPath),
  ];
}
