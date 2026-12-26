import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { describe, it } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { StateHubArticle, StateHubJsonLd } from "../components/StateHubArticle";
import { generateStaticParams } from "../app/mortgage/[state]/[city]/page";
import { flatFeeAmountLabel } from "./pricingCopy";
import { absoluteUrl } from "./seo";
import { SITEMAP_PATHS } from "./sitePages";
import { getLiveStateHubs, getStateHub, MORTGAGE_INDEX_PATH, type RichPart } from "./stateHubs";
import {
  cityStaticParams,
  getCityHub,
  getLiveCityHubs,
  getLiveCityHubsForState,
  sitemapPathsWithCities,
  type CityHub,
} from "./cityHubs";
import "./reactGlobalForTests";

const WIDE = [640, 960, 1280, 1600, 2240];
const TALL = [480, 800, 1170];
const CARD = [480, 720];

const FHFA_HREFS = ["https://www.fhfa.gov/data/conforming-loan-limit"];

const ALLOWED_DOLLARS = new Set([
  "$832,750",
  "$1,066,250",
  "$1,288,800",
  "$1,601,750",
  "$855,400",
  "$1,095,250",
  "$1,323,900",
  "$1,645,350",
  flatFeeAmountLabel,
]);

const TA_CODES = new Set(["AL", "CO", "KY", "MA", "MO", "NJ", "NM", "VA"]);

type Fixture = {
  state: string;
  city: string;
  stateName: string;
  county: string;
  licenseMarker: string;
  forbiddenLo: string;
  hrefs: string[];
  /** Hero and og file slug. Defaults to the city URL slug. */
  imageSlug?: string;
};

const FIXTURES: Fixture[] = [
  {
    state: "arizona",
    city: "phoenix",
    stateName: "Arizona",
    county: "Maricopa",
    licenseMarker: "BK-2015110",
    forbiddenLo: "LO-1034683",
    hrefs: [
      ...FHFA_HREFS,
      "https://www.phoenix.gov/newsroom/ced-news/city-of-phoenix-celebrates-tsmc-arizona-s-continued-expansion.html",
      "https://www.phoenix.gov/administration/departments/pdd/planning-zoning/villages.html",
      "https://pr.tsmc.com/english/news/3358",
      "https://www.tsmc.com/static/abouttsmcaz/index.htm",
      "https://www.realtor.com/news/local/phoenix-az/real-estate-market-phoenix-az-november-2026/",
      "https://www.azleg.gov/ars/11/01133.htm",
      "https://www.azleg.gov/ars/11/00475.htm",
    ],
  },
  {
    state: "arizona",
    city: "tucson",
    stateName: "Arizona",
    county: "Pima",
    licenseMarker: "BK-2015110",
    forbiddenLo: "LO-1034683",
    hrefs: [
      ...FHFA_HREFS,
      "https://news.arizona.edu/news/arizona-taiwan-partnership-opens-tucson-semiconductor-hub",
      "https://www.pima.gov/content/news/pima-county-helps-launch-international-semiconductor-hub-in-downtown-tucson",
      "https://www.tucsonrealtors.org/wp-content/uploads/MLSSAZ-TAR-Nov-2026.pdf",
      "https://www.pima.gov/incorporated-areas",
      "https://www.tucsonaz.gov/Departments/Housing-and-Community-Development/Housing-Assistance/Down-Payment-Assistance-Program",
      "https://cictucson.org/downpayment-assistance/",
      "https://www.pima.gov/home-owner-resources",
      "https://www.azleg.gov/ars/11/01133.htm",
      "https://www.azleg.gov/ars/11/00475.htm",
    ],
  },
  {
    state: "idaho",
    city: "boise",
    stateName: "Idaho",
    county: "Ada",
    licenseMarker: "MBL-2080034381",
    forbiddenLo: "MLO-2081192984",
    hrefs: [
      ...FHFA_HREFS,
      "https://www.micron.com/us-expansion/id",
      "https://www.boirealtors.com/wp-content/uploads/2026/12/Market-Report-November-2026-Ada-County.pdf",
      "https://www.cityofboise.org/programs/energize/neighborhood-associations/",
      "https://www.cityofboise.org/departments/planning-and-development-services/housing-and-community-development/",
      "https://www.cityofboise.org/media/18029/homeownership-opportunity-program-policy-2025-revision.pdf",
      "https://adacounty.id.gov/clerk/property-records/",
      "https://adacounty.id.gov/clerk/wp-content/uploads/sites/9/2023/02/AdaCities.pdf",
      "https://legislature.idaho.gov/statutesrules/idstat/Title31/T31CH32/SECT31-3205/",
    ],
  },
  {
    state: "washington",
    city: "spokane",
    stateName: "Washington",
    county: "Spokane",
    licenseMarker: "CL-34381",
    forbiddenLo: "MLO-1192984",
    hrefs: [
      ...FHFA_HREFS,
      "https://www.solstice.com/us/en/news-events/press-releases/2025/12/solstice-advanced-materials-spokane-expansion-semiconductor-innovation",
      "https://www.spokanerealtors.com/Market%20Activity/market-activity-1226.pdf",
      "https://heretohome.org/loans/home-advantage/",
      "https://heretohome.org/downpayment-assistance/",
      "https://app.leg.wa.gov/RCW/default.aspx?cite=36.18.010",
      "https://app.leg.wa.gov/RCW/default.aspx?cite=82.45",
      "https://dor.wa.gov/taxes-rates/other-taxes/real-estate-excise-tax",
    ],
  },
  {
    state: "south-dakota",
    city: "sioux-falls",
    stateName: "South Dakota",
    county: "Minnehaha",
    licenseMarker: "34381.ML",
    forbiddenLo: "1192984.MLO",
    imageSlug: "siouxfalls",
    hrefs: [
      ...FHFA_HREFS,
      "https://siouxfallschamber.com/sioux-falls-facility-takes-shape-as-cj-schwans-builds-for-the-future/",
      "https://rase-inc.org/market-data-news",
      "https://www.sdhousing.org/ready-to-buy/first-time-homebuyer",
      "https://www.sdhousing.org/ready-to-buy/available-programs/downpayment-assistance",
      "https://www.sdhousing.org/ready-to-buy/find-a-lender",
      "https://www.siouxfalls.gov/housing",
      "https://sdlegislature.gov/Statutes/43-4-21",
    ],
  },
  {
    state: "wisconsin",
    city: "eau-claire",
    stateName: "Wisconsin",
    county: "Eau Claire",
    licenseMarker: "34381BA",
    forbiddenLo: "WI Mortgage Loan Originator License",
    imageSlug: "eauclaire",
    hrefs: [
      ...FHFA_HREFS,
      "https://eauclaire-wi.com/abf-ingredients-selects-eau-claire-for-major-expansion/",
      "https://www.momentumwest.org/news-and-media/p/item/70435/ohly-breaks-ground-on-274m-north-american-hub",
      "https://www.eauclairewi.gov/DocumentCenter/View/1038/Map-of-Existing-Neighborhood-Associations-PDF",
      "https://www.eauclairewi.gov/BusinessDirectoryII.aspx?lngBusinessCategoryID=28",
      "https://www2.census.gov/programs-surveys/economic-census/2007/guidance/geonotes/wi/wisconsin-places.pdf",
      "https://www.realtor.com/news/local/eau-claire-wi/real-estate-market-eau-claire-wi-november-2026/",
      "https://www.wheda.com/homeownership-and-renters/home-buyers/available-programs",
      "https://www.wheda.com/home-buyers/find-a-wheda-lender/",
      "https://www.eauclairecounty.gov/departments/register_of_deeds/",
      "https://docs.legis.wisconsin.gov/statutes/statutes/59/iv/43",
      "https://www.revenue.wi.gov/Pages/RETr/Home.aspx",
    ],
  },
  {
    state: "oregon",
    city: "bend",
    stateName: "Oregon",
    county: "Deschutes",
    licenseMarker: "Oregon Mortgage Lending License No. 34381",
    forbiddenLo: "Oregon issues no separate MLO license number",
    hrefs: [
      ...FHFA_HREFS,
      "https://ktvz.com/news/2026/09/14/new-article-13/",
      "https://bendbulletin.com/2026/09/15/lonza-to-expand-bend-facility-add-more-than-80-jobs/",
      "https://isellbendoregon.com/wp-content/uploads/2026/11/BEACON-REPORT-November-2026.pdf",
      "https://www.oregon.gov/ohcs/homeownership/homebuyers/Pages/flex-lending.aspx",
      "https://www.oregon.gov/ohcs/homeownership/homebuyers/Pages/down-payment-assistance.aspx",
      "https://www.deschutescounty.gov/466/Recording",
      "https://www.oregonlegislature.gov/bills_laws/ors/ors205.html",
    ],
  },
  {
    state: "indiana",
    city: "fort-wayne",
    stateName: "Indiana",
    county: "Allen",
    licenseMarker: "Mortgage Lending License No. 11139",
    forbiddenLo: "IN Mortgage Loan Originator License",
    imageSlug: "fortwayne",
    hrefs: [
      ...FHFA_HREFS,
      "https://iedc.in.gov/events/news/details/2026/11/17/gov.-braun-grows-indiana's-aerospace-sector-jobs-with-bombardier-ribbon-cutting",
      "https://hdp-us-prod-app-fw-engage-files.s3.us-west-2.amazonaws.com/1017/5155/0648/Fort_Wayne_Registered_Neighborhoods_-_Update-_07.03.2025.pdf",
      "https://engage.cityoffortwayne.org/fortwayneneighborhoods",
      "https://www.realtor.com/news/local/fort-wayne-in/real-estate-market-fort-wayne-in-november-2026/",
      "https://www.in.gov/ihcda/homebuyers/programs/",
      "https://www.in.gov/ihcda/homebuyers/participating-lenders-list",
      "https://www.allencountyrecorder.us/record-a-document",
      "https://www.in.gov/dlgf/assessments/sales-disclosure-form-information",
    ],
  },
  {
    state: "nevada",
    city: "henderson",
    stateName: "Nevada",
    county: "Clark",
    licenseMarker: "Nevada Mortgage Company License No. NMC-1197589",
    forbiddenLo: "NMLO-101021",
    hrefs: [
      ...FHFA_HREFS,
      "https://www.ktnv.com/neighborhoods/henderson/haas-automation-opens-massive-henderson-factory-promising-more-than-650-local-jobs-and-future-growth",
      "https://www.fox5vegas.com/2026/12/02/henderson-celebrates-economic-growth-new-pet-owners-support-during-recent-council-meeting/",
      "https://www.clarkcountynv.gov/government/elected_officials/cities-in-clark-county",
      "https://www.realtor.com/news/local/las-vegas-nv/real-estate-market-las-vegas-nv-november-2026/",
      "https://www.homeispossiblenv.org/home-possible",
      "https://www.homeispossiblenv.org/home-possible-program",
      "https://www.homeispossiblenv.org/home-first-program",
      "https://www.clarkcountynv.gov/government/elected_officials/county_recorder/how-to-record",
      "https://tax.nv.gov/tax-types/real-property-transfer-tax/",
    ],
  },
  {
    state: "texas",
    city: "mckinney",
    stateName: "Texas",
    county: "Collin",
    licenseMarker: "Mortgage Banker Registration with the Texas Department of Savings and Mortgage Lending",
    forbiddenLo: "Texas issues no separate MLO license number",
    hrefs: [
      ...FHFA_HREFS,
      "https://gov.texas.gov/news/post/governor-abbott-announces-liteon-expansion-in-mckinney",
      "https://communityimpact.com/grapevine-colleyville-southlake/development/deloitte-university-expansion-liteon-in-mckinney-check-out-5-of-the-latest-construction-projects-around-dfw/",
      "https://www.realtor.com/realestateandhomes-search/McKinney_TX/overview",
      "https://welcomehome.tdhca.texas.gov/programs",
      "https://www.tsahc.org/homebuyers-renters/loans-and-down-payment-assistance/",
      "https://www.collincountytx.gov/County-Clerk/land-recordings",
    ],
  },
  {
    state: "florida",
    city: "lakeland",
    stateName: "Florida",
    county: "Polk",
    licenseMarker: "Mortgage Lender License No. MLD506",
    forbiddenLo: "MLO",
    hrefs: [
      ...FHFA_HREFS,
      "https://www.globenewswire.com/news-release/2026/12/02/3414254/0/en/world-electric-opens-new-central-distribution-center-in-lakeland-florida-and-two-branches-in-homestead-and-st-augustine.html",
      "https://lakelandedc.com/real-estate-data/development-activity/",
      "https://www.lakelandgov.net/media/22850/nac-directory-contacts-as-of-3102026-website.pdf",
      "https://www.realtor.com/realestateandhomes-search/Lakeland_FL/overview",
      "https://www.floridahousing.org/programs/homebuyer-overview-page",
      "https://www.floridahousing.org/live-local-act/hometown-heroes-program",
      "https://www.polkclerkfl.gov/184",
    ],
  },
  {
    state: "wisconsin",
    city: "madison",
    stateName: "Wisconsin",
    county: "Dane",
    licenseMarker: "Mortgage Banker License No. 34381BA",
    forbiddenLo: "WI Mortgage Loan Originator License",
    imageSlug: "madison",
    hrefs: [
      ...FHFA_HREFS,
      "https://finance-commerce.com/2026/12/realta-fusion-wisconsin-fusion-milestone-wham/",
      "https://www.cityofmadison.com/dpced/planning/neighborhoods/organizations",
      "https://www.realtor.com/realestateandhomes-search/Madison_WI/overview",
      "https://www.wheda.com/homeownership-and-renters/home-buyers/available-programs",
      "https://www.wheda.com/home-buyers/find-a-wheda-lender/",
      "https://rod.danecounty.gov/",
      "https://docs.legis.wisconsin.gov/statutes/statutes/59/iv/43",
      "https://www.revenue.wi.gov/Pages/RETr/Home.aspx",
    ],
  },
  {
    state: "oregon",
    city: "medford",
    stateName: "Oregon",
    county: "Jackson",
    licenseMarker: "Oregon Mortgage Lending License No. 34381",
    forbiddenLo: "Oregon issues no separate MLO license number",
    imageSlug: "medford",
    hrefs: [
      ...FHFA_HREFS,
      "https://www.grantspasstribune.com/medford-airport-plans-january-start-for-terminal-expansion-after-record-passenger-year/",
      "https://www.realtor.com/realestateandhomes-search/Medford_OR/overview",
      "https://www.oregon.gov/ohcs/homeownership/homebuyers/Pages/flex-lending.aspx",
      "https://www.oregon.gov/ohcs/homeownership/homebuyers/Pages/down-payment-assistance.aspx",
      "https://jacksoncountyor.gov/departments/clerk/recording/services/recorded_document_research_and_copies.php",
      "https://www.oregonlegislature.gov/bills_laws/ors/ors205.html",
    ],
  },
  {
    state: "illinois",
    city: "champaign",
    stateName: "Illinois",
    county: "Champaign",
    licenseMarker: "Illinois Residential Mortgage License No. MB.6760568",
    forbiddenLo: "IL Mortgage Loan Originator License",
    imageSlug: "champaign",
    hrefs: [
      ...FHFA_HREFS,
      "https://engagechampaign.org/housing-study",
      "https://cu-citizenaccess.org/2026/12/champaign-housing-study-finds-7000-new-housing-units-needed-by-2035/",
      "https://www.realtor.com/realestateandhomes-search/Champaign_IL/overview",
      "https://www.ihda.org/lenders-realtors/lending-programs/",
      "https://www.ihda.org/my-home/find-an-ihda-lender/",
      "https://champaigncountyclerkil.gov/recorder-deeds",
      "https://tax.illinois.gov/research/taxinformation/property/realestate.html",
      "https://tax.illinois.gov/localgovernments/property/property-transfer-tax-declarations-and-mydec.html",
    ],
  },
  {
    state: "indiana",
    city: "bloomington",
    stateName: "Indiana",
    county: "Monroe",
    licenseMarker: "Mortgage Lending License No. 11139",
    forbiddenLo: "IN Mortgage Loan Originator License",
    imageSlug: "bloomington",
    hrefs: [
      ...FHFA_HREFS,
      "https://bsquarebulletin.com/bloomington-plan-commission-oks-1-237-bedroom-student-housing-project-near-iu-stadium/",
      "https://www.realtor.com/realestateandhomes-search/Bloomington_IN/overview",
      "https://www.in.gov/ihcda/homebuyers/programs/",
      "https://www.in.gov/ihcda/homebuyers/participating-lenders-list",
      "https://www.in.gov/counties/monroe/departments/recorder",
      "https://www.in.gov/dlgf/assessments/sales-disclosure-form-information",
    ],
  },
  {
    state: "california",
    city: "fresno",
    stateName: "California",
    county: "Fresno",
    licenseMarker: "California Financing Law License No. 603J733",
    forbiddenLo: "CA Mortgage Loan Originator License",
    imageSlug: "fresno",
    hrefs: [
      ...FHFA_HREFS,
      "https://thebusinessjournal.com/fresno-airport-air-traffic-control-tower-design/",
      "https://www.realtor.com/realestateandhomes-search/Fresno_CA/overview",
      "https://www.calhfa.ca.gov/homebuyer/programs/index.htm",
      "https://www.calhfa.ca.gov/homebuyer/programs/myhome.htm",
      "https://www.calhfa.ca.gov/dream/",
      "https://www.calhfa.ca.gov/homebuyer/borrower.htm",
      "https://www.fresnocountyca.gov/Departments/Recorder",
      "https://www.dre.ca.gov/files/pdf/re23.pdf",
      "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=RTC&sectionNum=11911",
    ],
  },
  {
    state: "florida",
    city: "gainesville",
    stateName: "Florida",
    county: "Alachua",
    licenseMarker: "Mortgage Lender License No. MLD506",
    forbiddenLo: "MLO",
    imageSlug: "gainesville",
    hrefs: [
      ...FHFA_HREFS,
      "https://www.gainesvillefl.gov/News-articles/CLT-10th-affordable-home",
      "https://www.realtor.com/realestateandhomes-search/Gainesville_FL/overview",
      "https://www.floridahousing.org/programs/homebuyer-overview-page",
      "https://www.floridahousing.org/live-local-act/hometown-heroes-program",
      "https://alachuacounty.us/Depts/Clerk/Pages/Recording.aspx",
    ],
  },
  {
    state: "idaho",
    city: "coeur-dalene",
    stateName: "Idaho",
    county: "Kootenai",
    licenseMarker: "Mortgage Broker/Lender License No. MBL-2080034381",
    forbiddenLo: "MLO-2081192984",
    imageSlug: "coeurdalene",
    hrefs: [
      ...FHFA_HREFS,
      "https://cdapress.com/news/2026/dec/16/more-parking-expected-at-johnson-mill-river-park/",
      "https://www.realtor.com/local/market/idaho/kootenai-county/coeur-dalene",
      "https://www.kcgov.us/343/Recorder",
      "https://legislature.idaho.gov/statutesrules/idstat/Title31/T31CH32/SECT31-3205/",
    ],
  },
  {
    state: "arizona",
    city: "flagstaff",
    stateName: "Arizona",
    county: "Coconino",
    licenseMarker: "Arizona Mortgage Banker License No. BK-2015110",
    forbiddenLo: "LO-1034683",
    imageSlug: "flagstaff",
    hrefs: [
      ...FHFA_HREFS,
      "https://flyflagstaffaz.com/united-resuming-nonstop-service-from-flagstaff-to-denver/",
      "https://www.realtor.com/realestateandhomes-search/Flagstaff_AZ/overview",
      "https://www.coconino.az.gov/319/Recorder",
      "https://www.azleg.gov/ars/11/01133.htm",
      "https://www.azleg.gov/ars/11/00475.htm",
    ],
  },
  {
    state: "washington",
    city: "bellingham",
    stateName: "Washington",
    county: "Whatcom",
    licenseMarker: "CL-34381",
    forbiddenLo: "MLO-1192984",
    imageSlug: "bellingham",
    hrefs: [
      ...FHFA_HREFS,
      "https://cob.org/news/2026/64-affordable-housing-units-coming-to-downtown",
      "https://www.realtor.com/local/market/washington/whatcom-county/bellingham",
      "https://www.whatcomcounty.us/1352/Recording-Office",
      "https://heretohome.org/loans/home-advantage/",
      "https://heretohome.org/downpayment-assistance/",
      "https://app.leg.wa.gov/RCW/default.aspx?cite=36.18.010",
      "https://app.leg.wa.gov/RCW/default.aspx?cite=82.45",
      "https://dor.wa.gov/taxes-rates/other-taxes/real-estate-excise-tax",
    ],
  },
  {
    state: "south-dakota",
    city: "rapid-city",
    stateName: "South Dakota",
    county: "Pennington",
    licenseMarker: "34381.ML",
    forbiddenLo: "1192984.MLO",
    imageSlug: "rapidcity",
    hrefs: [
      ...FHFA_HREFS,
      "https://www.kotatv.com/2026/12/16/rapid-city-airport-sees-passenger-growth-could-set-new-annual-record/",
      "https://www.realtor.com/local/market/south-dakota/pennington-county/rapid-city",
      "https://www.pennco.org/services/register_of_deeds/",
      "https://www.sdhousing.org/ready-to-buy/first-time-homebuyer",
      "https://www.sdhousing.org/ready-to-buy/available-programs/downpayment-assistance",
      "https://www.sdhousing.org/ready-to-buy/find-a-lender",
      "https://sdlegislature.gov/Statutes/43-4-21",
    ],
  },
  {
    state: "illinois",
    city: "naperville",
    stateName: "Illinois",
    county: "DuPage",
    licenseMarker: "Illinois Residential Mortgage License No. MB.6760568",
    forbiddenLo: "IL Mortgage Loan Originator License",
    imageSlug: "naperville",
    hrefs: [
      ...FHFA_HREFS,
      "https://www.nctv17.org/news/update-provided-on-community-activity-center-at-frontier-sports-complex/",
      "https://www.naperville.il.us/543/Local-Government-Partners",
      "https://www.realtor.com/local/market/illinois/dupage-county/naperville",
      "https://www.ihda.org/lenders-realtors/lending-programs/",
      "https://www.ihda.org/my-home/find-an-ihda-lender/",
      "https://www.dupagecounty.gov/elected_officials/recorder/",
      "https://willcountyrecorder.com/",
      "https://www.naperville.il.us/608/Real-Estate-Transfer-Tax-Stamps",
      "https://tax.illinois.gov/research/taxinformation/property/realestate.html",
      "https://tax.illinois.gov/localgovernments/property/property-transfer-tax-declarations-and-mydec.html",
    ],
  },
  {
    state: "nevada",
    city: "reno",
    stateName: "Nevada",
    county: "Washoe",
    licenseMarker: "Nevada Mortgage Company License No. NMC-1197589",
    forbiddenLo: "NMLO-101021",
    imageSlug: "reno",
    hrefs: [
      ...FHFA_HREFS,
      "https://www.kolotv.com/2026/12/03/reno-city-council-approves-midtown-housing-project/",
      "https://www.realtor.com/local/market/nevada/washoe-county/reno",
      "https://www.homeispossiblenv.org/home-possible",
      "https://www.homeispossiblenv.org/home-possible-program",
      "https://www.homeispossiblenv.org/home-first-program",
      "https://www.washoecounty.gov/recorder/",
      "https://www.washoecounty.gov/recorder/real_property_transfer_tax.php",
      "https://tax.nv.gov/tax-types/real-property-transfer-tax/",
    ],
  },
  {
    state: "alabama",
    city: "mobile",
    stateName: "Alabama",
    county: "Mobile",
    licenseMarker: "Consumer Credit License No. 23184",
    forbiddenLo: "AL Mortgage Loan Originator License",
    imageSlug: "mobile",
    hrefs: [
      ...FHFA_HREFS,
      "https://www.fox10tv.com/2026/12/20/step-forward-mobile-naval-yard-development-what-does-future-hold/",
      "https://www.realtor.com/local/market/alabama/mobile-county/mobile",
      "https://www.ahfa.com/programs/homeownership/available-programs/first-step-mortgage-revenue-bonds",
      "https://www.ahfa.com/programs/homeownership/available-programs/step-up",
      "https://www.ahfa.com/programs/homeownership/available-programs",
      "https://www.ahfa.com/programs/homeownership/how-do-i-apply",
      "https://probate.mobilecountyal.gov/public-records/document-recording/",
      "https://www.revenue.alabama.gov/tax-types/recordation-tax/",
    ],
  },
  {
    state: "kentucky",
    city: "bowling-green",
    stateName: "Kentucky",
    county: "Warren",
    licenseMarker: "Mortgage Company License No. MC23287",
    forbiddenLo: "KY Mortgage Loan Originator License",
    imageSlug: "bowlinggreen",
    hrefs: [
      ...FHFA_HREFS,
      "https://bgdailynews.com/2026/12/22/opening-of-bgs-first-publix-drawing-closer/",
      "https://www.realtor.com/local/market/kentucky/warren-county/bowling-green",
      "https://www.kyhousing.org/page/loan-programs",
      "https://www.kyhousing.org/page/down-payment-assistance",
      "https://www.kyhousing.org/page/homebuyers",
      "https://www.kyhousing.org/lender-directory",
      "https://warrencountyclerk.ky.gov/locations-contacts/",
      "https://apps.legislature.ky.gov/Law/statutes/statute.aspx?id=43160",
    ],
  },
  {
    state: "missouri",
    city: "columbia",
    stateName: "Missouri",
    county: "Boone",
    licenseMarker: "Mortgage Company License No. 34381",
    forbiddenLo: "MO Mortgage Loan Originator License",
    imageSlug: "columbia",
    hrefs: [
      ...FHFA_HREFS,
      "https://www.komu.com/news/columbia/modot-opens-flyover-ramp-connecting-u-s-63-with-i-70-in-columbia/article_17f7023c-d2a2-45eb-9ec5-f726cb406a93.html",
      "https://www.realtor.com/local/market/missouri/boone-county/columbia",
      "https://mhdc.com/services/homebuyer-programs/first-place",
      "https://mhdc.com/services/homebuyer-programs/next-step",
      "https://mhdc.com/services/homebuyer-programs/",
      "https://lenders.mhdc.com/",
      "https://www.showmeboone.com/recorder/",
      "https://revisor.mo.gov/main/OneSection.aspx?section=X+++25",
    ],
  },
  {
    state: "massachusetts",
    city: "springfield",
    stateName: "Massachusetts",
    county: "Hampden",
    licenseMarker: "Massachusetts Mortgage Lender License No. ML34381",
    forbiddenLo: "MA Mortgage Loan Originator License",
    imageSlug: "springfieldma",
    hrefs: [
      ...FHFA_HREFS,
      "https://www.springfield-ma.gov/cos/news-story?tx_news_pi1%5Baction%5D=detail&tx_news_pi1%5Bcontroller%5D=News&tx_news_pi1%5Bnews%5D=18061&cHash=8ea1979c46d92c579523f59e35668467",
      "https://www.realtor.com/local/market/massachusetts/hampden-county/springfield",
      "https://www.masshousing.com/buy-a-home/programs/",
      "https://www.masshousing.com/buy-a-home/programs/downpayment-assistance/",
      "https://www.masshousing.com/buy-a-home/masshousing-approved-lenders/",
      "https://massrods.com/hampden/contact/",
      "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIX/Chapter64D/Section1",
    ],
  },
  {
    state: "colorado",
    city: "grand-junction",
    stateName: "Colorado",
    county: "Mesa",
    licenseMarker: "Mortgage Company Registration, NMLS #34381. Regulated by the Division of Real Estate.",
    forbiddenLo: "CO Mortgage Loan Originator License",
    imageSlug: "grandjunction",
    hrefs: [
      ...FHFA_HREFS,
      "https://www.gjsentinel.com/news/western_colorado/council-explores-approval-of-the-next-salt-flats-phase/article_46dad326-380a-4195-a3bd-2faeb3f55790.html",
      "https://www.realtor.com/local/market/colorado/mesa-county/grand-junction",
      "https://www.chfainfo.com/single-family-participating-lenders/chfa-firststep",
      "https://www.chfainfo.com/homeownership/chfa-firstgeneration-program",
      "https://www.chfainfo.com/homeownership/down-payment-assistance",
      "https://www.mesacounty.us/departments-and-services/clerk-and-recorder/recording",
      "https://arl.colorado.gov/chapter-4-assessment-math",
    ],
  },
  {
    state: "virginia",
    city: "charlottesville",
    stateName: "Virginia",
    county: "Charlottesville city",
    licenseMarker: "Virginia Lender License No. MC-7052",
    forbiddenLo: "MLO-81360VA",
    imageSlug: "charlottesville",
    hrefs: [
      ...FHFA_HREFS,
      "https://www.29news.com/2026/12/23/30-million-funding-secured-charlottesville-apartment-development/",
      "https://www.realtor.com/local/market/virginia/charlottesville",
      "https://www.virginiahousing.com/homebuyers/home-loans",
      "https://www.virginiahousing.com/homebuyers/down-payment-assistance-grant",
      "https://www.virginiahousing.com/homebuyers/find-lender",
      "https://www.charlottesville.gov/174/Charlottesville-Circuit-Court",
      "https://law.lis.virginia.gov/vacode/title58.1/chapter31/section58.1-802/",
      "https://law.lis.virginia.gov/vacode/title58.1/chapter8/section58.1-801/",
    ],
  },
  {
    state: "new-jersey",
    city: "princeton",
    stateName: "New Jersey",
    county: "Mercer",
    licenseMarker: "Residential Mortgage Lender License, NMLS #34381",
    forbiddenLo: "NJ Mortgage Loan Originator License",
    imageSlug: "princeton",
    hrefs: [
      ...FHFA_HREFS,
      "https://patch.com/new-jersey/princeton/princeton-master-plan-wins-2026-statewide-planning-award",
      "https://www.realtor.com/local/market/new-jersey/mercer-county/princeton",
      "https://www.nj.gov/dca/hmfa/homebuyers-and-renters/homebuyers/",
      "https://www.nj.gov/dca/hmfa/homebuyers-and-renters/lender/",
      "https://records.mercercounty.org/RecordsNG_Search/",
      "https://nj.gov/treasury/taxation/realty.shtml",
    ],
  },
  {
    state: "california",
    city: "sacramento",
    stateName: "California",
    county: "Sacramento",
    licenseMarker: "California Financing Law License No. 603J733",
    forbiddenLo: "CA Mortgage Loan Originator License",
    imageSlug: "sacramento",
    hrefs: [
      ...FHFA_HREFS,
      "https://www.hcd.ca.gov/about-hcd/newsroom/sacramento-builds-300-homes-seniors-and-people-exiting-homelessness",
      "https://www.realtor.com/local/market/california/sacramento-county/sacramento",
      "https://www.calhfa.ca.gov/homebuyer/programs/index.htm",
      "https://www.calhfa.ca.gov/homebuyer/programs/myhome.htm",
      "https://www.calhfa.ca.gov/dream/",
      "https://www.calhfa.ca.gov/homebuyer/borrower.htm",
      "https://ccr.saccounty.gov/",
      "https://www.dre.ca.gov/files/pdf/re23.pdf",
      "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=RTC&sectionNum=11911",
    ],
  },
];

function partsOf(city: CityHub): RichPart[] {
  const parts: RichPart[] = [];
  city.lead.forEach((part) => parts.push(part));
  for (const section of city.sections) {
    for (const block of section.blocks) {
      if (block.kind === "p") block.parts.forEach((part) => parts.push(part));
      if (block.kind === "ul") block.items.forEach((item) => item.forEach((part) => parts.push(part)));
    }
  }
  city.faqs.forEach((faq) => faq.a.forEach((part) => parts.push(part)));
  return parts;
}

function externalHrefs(city: CityHub): Set<string> {
  return new Set(
    partsOf(city)
      .filter((part) => part.kind === "external")
      .map((part) => (part.kind === "external" ? part.href : "")),
  );
}

function knownRoutes(): Set<string> {
  return new Set<string>([
    ...SITEMAP_PATHS,
    MORTGAGE_INDEX_PATH,
    ...getLiveStateHubs().map((hub) => hub.canonicalPath),
    ...getLiveCityHubs().map((city) => city.canonicalPath),
  ]);
}

function assertImages(city: CityHub, imageSlug = city.slug) {
  const base = `public/images/cities/${imageSlug}-hero`;
  assert.equal(city.hero.base, `/images/cities/${imageSlug}-hero`, city.slug);
  assert.equal(existsSync(`public/images/cities/${imageSlug}-og.jpg`), true, city.slug);
  for (const width of WIDE) {
    assert.equal(existsSync(`${base}-wide-${width}.avif`), true, `${city.slug} wide ${width}`);
    assert.equal(existsSync(`${base}-wide-${width}.webp`), true, `${city.slug} wide ${width}`);
  }
  for (const width of TALL) {
    assert.equal(existsSync(`${base}-tall-${width}.avif`), true, `${city.slug} tall ${width}`);
    assert.equal(existsSync(`${base}-tall-${width}.webp`), true, `${city.slug} tall ${width}`);
  }
  for (const width of CARD) {
    assert.equal(existsSync(`${base}-card-${width}.avif`), true, `${city.slug} card ${width}`);
    assert.equal(existsSync(`${base}-card-${width}.webp`), true, `${city.slug} card ${width}`);
  }
}

describe("city hubs", () => {
  it("returns Phoenix, Tucson, Boise, Spokane, Sioux Falls, Eau Claire, Bend, Fort Wayne, Henderson, McKinney, Lakeland, Madison, Medford, Champaign, Bloomington, Fresno, Gainesville, Coeur d'Alene, Flagstaff, Bellingham, Rapid City, Naperville, Reno, Mobile, Bowling Green, Columbia, Springfield, Grand Junction, Charlottesville, Princeton, and Sacramento as the live city hubs", () => {
    assert.deepEqual(
      getLiveCityHubs().map((city) => city.slug),
      ["phoenix", "tucson", "boise", "spokane", "sioux-falls", "eau-claire", "bend", "fort-wayne", "henderson", "mckinney", "lakeland", "madison", "medford", "champaign", "bloomington", "fresno", "gainesville", "coeur-dalene", "flagstaff", "bellingham", "rapid-city", "naperville", "reno", "mobile", "bowling-green", "columbia", "springfield", "grand-junction", "charlottesville", "princeton", "sacramento"],
    );
    assert.ok(getCityHub("arizona", "phoenix"));
    assert.ok(getCityHub("arizona", "tucson"));
    assert.ok(getCityHub("idaho", "boise"));
    assert.ok(getCityHub("washington", "spokane"));
    assert.ok(getCityHub("south-dakota", "sioux-falls"));
    assert.ok(getCityHub("wisconsin", "eau-claire"));
    assert.ok(getCityHub("oregon", "bend"));
    assert.equal(getCityHub("idaho", "tucson"), undefined);
    assert.equal(getCityHub("arizona", "boise"), undefined);
    assert.equal(getCityHub("california", "boise"), undefined);
    assert.equal(getCityHub("washington", "sioux-falls"), undefined);
    assert.equal(getCityHub("south-dakota", "spokane"), undefined);
    assert.equal(getCityHub("idaho", "spokane"), undefined);
    assert.equal(getCityHub("oregon", "eau-claire"), undefined);
    assert.equal(getCityHub("wisconsin", "bend"), undefined);
    assert.equal(getCityHub("wisconsin", "eauclaire"), undefined);
    assert.ok(getCityHub("indiana", "fort-wayne"));
    assert.ok(getCityHub("nevada", "henderson"));
    assert.equal(getCityHub("nevada", "fort-wayne"), undefined);
    assert.equal(getCityHub("indiana", "henderson"), undefined);
    assert.equal(getCityHub("indiana", "fortwayne"), undefined);
    assert.ok(getCityHub("texas", "mckinney"));
    assert.ok(getCityHub("florida", "lakeland"));
    assert.equal(getCityHub("florida", "mckinney"), undefined);
    assert.equal(getCityHub("texas", "lakeland"), undefined);
    assert.equal(getCityHub("texas", "mc-kinney"), undefined);
    assert.ok(getCityHub("wisconsin", "madison"));
    assert.ok(getCityHub("oregon", "medford"));
    assert.equal(getCityHub("oregon", "madison"), undefined);
    assert.equal(getCityHub("wisconsin", "medford"), undefined);
    assert.equal(getCityHub("wisconsin", "madison-wi"), undefined);
    assert.ok(getCityHub("illinois", "champaign"));
    assert.ok(getCityHub("indiana", "bloomington"));
    assert.equal(getCityHub("indiana", "champaign"), undefined);
    assert.equal(getCityHub("illinois", "bloomington"), undefined);
    assert.equal(getCityHub("illinois", "champaign-il"), undefined);
    assert.ok(getCityHub("california", "fresno"));
    assert.ok(getCityHub("florida", "gainesville"));
    assert.equal(getCityHub("florida", "fresno"), undefined);
    assert.equal(getCityHub("california", "gainesville"), undefined);
    assert.equal(getCityHub("california", "fresno-ca"), undefined);
    assert.ok(getCityHub("idaho", "coeur-dalene"));
    assert.ok(getCityHub("arizona", "flagstaff"));
    assert.equal(getCityHub("arizona", "coeur-dalene"), undefined);
    assert.equal(getCityHub("idaho", "flagstaff"), undefined);
    assert.equal(getCityHub("idaho", "coeur-d-alene"), undefined);
    assert.equal(getCityHub("idaho", "coeurdalene"), undefined);
    assert.ok(getCityHub("washington", "bellingham"));
    assert.ok(getCityHub("south-dakota", "rapid-city"));
    assert.equal(getCityHub("south-dakota", "bellingham"), undefined);
    assert.equal(getCityHub("washington", "rapid-city"), undefined);
    assert.equal(getCityHub("south-dakota", "rapidcity"), undefined);
    assert.equal(getCityHub("south-dakota", "rapid-city-sd"), undefined);
    assert.ok(getCityHub("illinois", "naperville"));
    assert.ok(getCityHub("nevada", "reno"));
    assert.equal(getCityHub("nevada", "naperville"), undefined);
    assert.equal(getCityHub("illinois", "reno"), undefined);
    assert.equal(getCityHub("illinois", "naperville-il"), undefined);
    assert.equal(getCityHub("nevada", "reno-nv"), undefined);
    assert.ok(getCityHub("alabama", "mobile"));
    assert.ok(getCityHub("kentucky", "bowling-green"));
    assert.equal(getCityHub("kentucky", "mobile"), undefined);
    assert.equal(getCityHub("alabama", "bowling-green"), undefined);
    assert.equal(getCityHub("alabama", "mobile-al"), undefined);
    assert.equal(getCityHub("kentucky", "bowlinggreen"), undefined);
    assert.equal(getCityHub("kentucky", "bowling-green-ky"), undefined);
    assert.ok(getCityHub("missouri", "columbia"));
    assert.ok(getCityHub("massachusetts", "springfield"));
    assert.equal(getCityHub("massachusetts", "columbia"), undefined);
    assert.equal(getCityHub("missouri", "springfield"), undefined);
    assert.equal(getCityHub("missouri", "columbia-mo"), undefined);
    assert.equal(getCityHub("massachusetts", "springfield-ma"), undefined);
    assert.equal(getCityHub("massachusetts", "springfieldma"), undefined);
    assert.ok(getCityHub("colorado", "grand-junction"));
    assert.ok(getCityHub("virginia", "charlottesville"));
    assert.equal(getCityHub("virginia", "grand-junction"), undefined);
    assert.equal(getCityHub("colorado", "charlottesville"), undefined);
    assert.equal(getCityHub("colorado", "grandjunction"), undefined);
    assert.equal(getCityHub("colorado", "grand-junction-co"), undefined);
    assert.ok(getCityHub("new-jersey", "princeton"));
    assert.equal(getCityHub("new-jersey", "princeton-nj"), undefined);
    assert.equal(getCityHub("virginia", "princeton"), undefined);
    assert.ok(getCityHub("california", "sacramento"));
    assert.equal(getCityHub("california", "sacramento-ca"), undefined);
    assert.equal(getCityHub("new-jersey", "sacramento"), undefined);
    assert.deepEqual(
      getLiveCityHubsForState("arizona").map((city) => city.slug),
      ["phoenix", "tucson", "flagstaff"],
    );
    assert.deepEqual(
      getLiveCityHubsForState("idaho").map((city) => city.slug),
      ["boise", "coeur-dalene"],
    );
    assert.deepEqual(
      getLiveCityHubsForState("washington").map((city) => city.slug),
      ["spokane", "bellingham"],
    );
    assert.deepEqual(
      getLiveCityHubsForState("south-dakota").map((city) => city.slug),
      ["sioux-falls", "rapid-city"],
    );
    assert.deepEqual(
      getLiveCityHubsForState("wisconsin").map((city) => city.slug),
      ["eau-claire", "madison"],
    );
    assert.deepEqual(
      getLiveCityHubsForState("oregon").map((city) => city.slug),
      ["bend", "medford"],
    );
    assert.deepEqual(
      getLiveCityHubsForState("indiana").map((city) => city.slug),
      ["fort-wayne", "bloomington"],
    );
    assert.deepEqual(
      getLiveCityHubsForState("illinois").map((city) => city.slug),
      ["champaign", "naperville"],
    );
    assert.deepEqual(
      getLiveCityHubsForState("nevada").map((city) => city.slug),
      ["henderson", "reno"],
    );
    assert.deepEqual(
      getLiveCityHubsForState("texas").map((city) => city.slug),
      ["mckinney"],
    );
    assert.deepEqual(
      getLiveCityHubsForState("florida").map((city) => city.slug),
      ["lakeland", "gainesville"],
    );
    assert.deepEqual(
      getLiveCityHubsForState("california").map((city) => city.slug),
      ["fresno", "sacramento"],
    );
    assert.deepEqual(
      getLiveCityHubsForState("alabama").map((city) => city.slug),
      ["mobile"],
    );
    assert.deepEqual(
      getLiveCityHubsForState("kentucky").map((city) => city.slug),
      ["bowling-green"],
    );
    assert.deepEqual(
      getLiveCityHubsForState("missouri").map((city) => city.slug),
      ["columbia"],
    );
    assert.deepEqual(
      getLiveCityHubsForState("massachusetts").map((city) => city.slug),
      ["springfield"],
    );
    assert.deepEqual(
      getLiveCityHubsForState("colorado").map((city) => city.slug),
      ["grand-junction"],
    );
    assert.deepEqual(
      getLiveCityHubsForState("virginia").map((city) => city.slug),
      ["charlottesville"],
    );
    assert.deepEqual(
      getLiveCityHubsForState("new-jersey").map((city) => city.slug),
      ["princeton"],
    );
  });

  it("ties each city to a live state hub and a production path", () => {
    for (const city of getLiveCityHubs()) {
      const state = getStateHub(city.stateSlug);
      assert.ok(state, city.slug);
      assert.equal(city.stateCode, state?.code);
      assert.equal(city.canonicalPath, `/mortgage/${city.stateSlug}/${city.slug}`);
      assert.equal(city.canonicalPath.includes("http"), false);
      assert.equal(city.canonicalPath.includes("netlify.app"), false);
      assert.ok(city.description.length < 160, `${city.slug} ${city.description.length}`);
    }
  });

  it("has each city image set on disk", () => {
    for (const fixture of FIXTURES) {
      const city = getCityHub(fixture.state, fixture.city);
      assert.ok(city);
      assertImages(city, fixture.imageSlug ?? fixture.city);
    }
  });

  it("uses the state license card without the loan officer state number", () => {
    for (const fixture of FIXTURES) {
      const city = getCityHub(fixture.state, fixture.city);
      assert.ok(city);
      const json = JSON.stringify(city);
      assert.equal(json.includes("NMLS #34381"), true, fixture.city);
      assert.equal(json.includes(fixture.licenseMarker), true, fixture.city);
      assert.equal(json.includes(fixture.county), true, fixture.city);
      assert.equal(
        city.license.find((row) => row.label === "Loan officer")?.value,
        "Mark Ramirez, NMLS #1192984.",
        fixture.city,
      );
      assert.equal(json.includes(fixture.forbiddenLo), false, fixture.city);
    }
    assert.equal(
      JSON.stringify(getCityHub("texas", "mckinney")).includes(
        "Texas issues no separate MLO license number",
      ),
      false,
    );
    assert.equal(
      JSON.stringify(getCityHub("wisconsin", "madison")).includes(
        "WI Mortgage Loan Originator License",
      ),
      false,
    );
    assert.equal(
      JSON.stringify(getCityHub("oregon", "medford")).includes(
        "Oregon issues no separate MLO license number",
      ),
      false,
    );
    assert.equal(
      JSON.stringify(getCityHub("illinois", "champaign")).includes(
        "IL Mortgage Loan Originator License",
      ),
      false,
    );
    assert.equal(
      JSON.stringify(getCityHub("indiana", "bloomington")).includes(
        "IN Mortgage Loan Originator License",
      ),
      false,
    );
    assert.equal(
      JSON.stringify(getCityHub("california", "fresno")).includes(
        "CA Mortgage Loan Originator License",
      ),
      false,
    );
    assert.equal(
      getCityHub("florida", "gainesville")?.license.find((row) => row.label === "Loan officer")
        ?.value,
      "Mark Ramirez, NMLS #1192984.",
    );
    assert.equal(
      getCityHub("idaho", "coeur-dalene")?.license.find((row) => row.label === "Loan officer")
        ?.value,
      "Mark Ramirez, NMLS #1192984.",
    );
    assert.equal(
      getCityHub("arizona", "flagstaff")?.license.find((row) => row.label === "Loan officer")
        ?.value,
      "Mark Ramirez, NMLS #1192984.",
    );
    assert.equal(
      getCityHub("washington", "bellingham")?.license.find((row) => row.label === "Loan officer")
        ?.value,
      "Mark Ramirez, NMLS #1192984.",
    );
    assert.equal(
      getCityHub("south-dakota", "rapid-city")?.license.find((row) => row.label === "Loan officer")
        ?.value,
      "Mark Ramirez, NMLS #1192984.",
    );
    assert.equal(
      JSON.stringify(getCityHub("washington", "bellingham")).includes("MLO-1192984"),
      false,
    );
    assert.equal(
      getCityHub("illinois", "naperville")?.license.find((row) => row.label === "Loan officer")
        ?.value,
      "Mark Ramirez, NMLS #1192984.",
    );
    assert.equal(
      getCityHub("nevada", "reno")?.license.find((row) => row.label === "Loan officer")?.value,
      "Mark Ramirez, NMLS #1192984.",
    );
    assert.equal(
      JSON.stringify(getCityHub("illinois", "naperville")).includes(
        "IL Mortgage Loan Originator License",
      ),
      false,
    );
    assert.equal(
      getCityHub("alabama", "mobile")?.license.find((row) => row.label === "Loan officer")?.value,
      "Mark Ramirez, NMLS #1192984.",
    );
    assert.equal(
      getCityHub("kentucky", "bowling-green")?.license.find((row) => row.label === "Loan officer")
        ?.value,
      "Mark Ramirez, NMLS #1192984.",
    );
    assert.equal(
      getCityHub("missouri", "columbia")?.license.find((row) => row.label === "Loan officer")?.value,
      "Mark Ramirez, NMLS #1192984.",
    );
    assert.equal(
      getCityHub("massachusetts", "springfield")?.license.find((row) => row.label === "Loan officer")
        ?.value,
      "Mark Ramirez, NMLS #1192984.",
    );
    assert.equal(
      getCityHub("colorado", "grand-junction")?.license.find((row) => row.label === "Loan officer")
        ?.value,
      "Mark Ramirez, NMLS #1192984.",
    );
    assert.equal(
      getCityHub("virginia", "charlottesville")?.license.find((row) => row.label === "Loan officer")
        ?.value,
      "Mark Ramirez, NMLS #1192984.",
    );
    assert.equal(
      getCityHub("new-jersey", "princeton")?.license.find((row) => row.label === "Loan officer")
        ?.value,
      "Mark Ramirez, NMLS #1192984.",
    );
    assert.equal(
      getCityHub("california", "sacramento")?.license.find((row) => row.label === "Loan officer")
        ?.value,
      "Mark Ramirez, NMLS #1192984.",
    );
    for (const [state, city] of [
      ["alabama", "mobile"],
      ["kentucky", "bowling-green"],
      ["missouri", "columbia"],
      ["massachusetts", "springfield"],
      ["colorado", "grand-junction"],
      ["virginia", "charlottesville"],
      ["new-jersey", "princeton"],
    ] as const) {
      const hub = getCityHub(state, city);
      assert.ok(hub);
      const json = JSON.stringify(hub).toLowerCase();
      for (const phrase of ["licensed in", "licensed to", "is licensed", "are licensed"]) {
        assert.equal(json.includes(phrase), false, `${city} ${phrase}`);
      }
    }
  });

  it("keeps banned phrases, dashes, rates, and the 855 phone off city copy", () => {
    for (const city of getLiveCityHubs()) {
      const json = JSON.stringify(city);
      assert.equal(json.includes("\u2014"), false, city.slug);
      assert.equal(json.includes("\u2013"), false, city.slug);
      assert.equal(json.includes("Plain English"), false);
      assert.equal(json.includes("in plain language"), false);
      assert.equal(json.includes("Clozable"), false);
      assert.equal(json.includes("100520774"), false);
      assert.equal(/\(?855\)?[\s.-]?\d{3}/.test(json), false, city.slug);
      // Href values can contain percent-encoding (the Spokane REALTORS PDF). Visible copy cannot.
      assert.equal(json.replace(/"href":"[^"]*"/g, "").includes("%"), false);
      assert.equal(json.includes("APR"), false);
      assert.equal(json.toLowerCase().includes("guarantee"), false);
      assert.equal(json.toLowerCase().includes("lowest"), false);
      assert.equal(json.toLowerCase().includes("best rate"), false);
      assert.equal(json.toLowerCase().includes("pre-approved"), false);
      assert.equal(json.toLowerCase().includes("family-friendly"), false);
      assert.equal(json.toLowerCase().includes("safe"), false);
      assert.equal(json.toLowerCase().includes("desirable"), false);
      for (const part of partsOf(city)) {
        if (part.kind === "text") {
          assert.equal(part.text.includes("(417)"), false, part.text);
          assert.equal(part.text.includes("524-3687"), false, part.text);
        }
      }
      assert.ok(partsOf(city).some((part) => part.kind === "phone"));
    }
  });

  it("allows only the FHFA limits and the flat origination fee as dollar amounts", () => {
    for (const fixture of FIXTURES) {
      const city = getCityHub(fixture.state, fixture.city);
      assert.ok(city);
      const json = JSON.stringify(city);
      const amounts = json.match(/\$\d{1,3}(?:,\d{3})*/g) ?? [];
      assert.ok(amounts.length > 0, fixture.city);
      for (const amount of amounts) {
        assert.equal(ALLOWED_DOLLARS.has(amount), true, `${fixture.city} ${amount}`);
      }
      assert.equal(
        json.includes(
          "2026: one unit $832,750, two units $1,066,250, three units $1,288,800, four units $1,601,750.",
        ),
        true,
        fixture.city,
      );
      assert.equal(
        json.includes(
          "2027: one unit $855,400, two units $1,095,250, three units $1,323,900, four units $1,645,350.",
        ),
        true,
        fixture.city,
      );
      assert.equal(
        json.includes("one-unit limit of $832,750 for 2026 and $855,400 for 2027"),
        true,
        fixture.city,
      );
    }
  });

  it("labels external links and includes each city's source list", () => {
    for (const city of getLiveCityHubs()) {
      for (const part of partsOf(city)) {
        if (part.kind !== "external") continue;
        assert.equal(part.href.startsWith("https://"), true, part.href);
        assert.equal(part.label.startsWith("http"), false, part.href);
      }
    }
    for (const fixture of FIXTURES) {
      const city = getCityHub(fixture.state, fixture.city);
      assert.ok(city);
      const hrefs = externalHrefs(city);
      for (const href of fixture.hrefs) {
        assert.equal(hrefs.has(href), true, `${fixture.city} ${href}`);
      }
      if (fixture.city === "eau-claire" || fixture.city === "bend") {
        for (const href of hrefs) {
          assert.equal(href.includes("lonza.com"), false, href);
          assert.equal(href.includes("bendoregon.gov"), false, href);
        }
      }
      if (fixture.city === "fort-wayne" || fixture.city === "henderson") {
        for (const href of hrefs) {
          assert.equal(href.includes("cityoffortwayne.in.gov"), false, href);
          assert.equal(href.includes("cityofhenderson.com"), false, href);
        }
      }
      if (fixture.city === "mckinney" || fixture.city === "lakeland") {
        for (const href of hrefs) {
          assert.equal(href.includes("mckinneytexas.org"), false, href);
        }
      }
      if (fixture.city === "madison" || fixture.city === "medford") {
        for (const href of hrefs) {
          assert.equal(href.includes("medfordoregon.gov"), false, href);
        }
      }
    }
  });

  it("links each city back to its state hub and to real routes", () => {
    const routes = knownRoutes();
    for (const fixture of FIXTURES) {
      const city = getCityHub(fixture.state, fixture.city);
      assert.ok(city);
      const internals = partsOf(city).filter((part) => part.kind === "internal");
      const hrefs = internals.map((part) => (part.kind === "internal" ? part.href : ""));
      assert.equal(hrefs.includes(`/mortgage/${fixture.state}`), true, fixture.city);
      assert.equal(hrefs.includes(`/mortgage/${fixture.state}#programs`), true, fixture.city);
      assert.equal(hrefs.includes(`/mortgage/${fixture.state}#closing`), true, fixture.city);
      for (const href of hrefs) {
        if (!href.startsWith("/")) continue;
        const [path, hash] = href.split("#");
        assert.equal(routes.has(path), true, href);
        if (!hash) continue;
        const state = getLiveStateHubs().find((hub) => hub.canonicalPath === path);
        if (!state) continue;
        const ids = new Set([...state.sections.map((section) => section.id), "faq", "cities"]);
        assert.equal(ids.has(hash), true, href);
      }
    }
  });

  it("lists each city URL once in the sitemap and in static params", () => {
    const paths = sitemapPathsWithCities(
      SITEMAP_PATHS,
      MORTGAGE_INDEX_PATH,
      getLiveStateHubs().map((hub) => hub.canonicalPath),
    );
    const urls = paths.map((path) => absoluteUrl(path));
    for (const fixture of FIXTURES) {
      const url = `https://homeloanagents.com/mortgage/${fixture.state}/${fixture.city}`;
      assert.deepEqual(
        urls.filter((item) => item === url),
        [url],
      );
    }
    const params = [
      { state: "arizona", city: "phoenix" },
      { state: "arizona", city: "tucson" },
      { state: "idaho", city: "boise" },
      { state: "washington", city: "spokane" },
      { state: "south-dakota", city: "sioux-falls" },
      { state: "wisconsin", city: "eau-claire" },
      { state: "oregon", city: "bend" },
      { state: "indiana", city: "fort-wayne" },
      { state: "nevada", city: "henderson" },
      { state: "texas", city: "mckinney" },
      { state: "florida", city: "lakeland" },
      { state: "wisconsin", city: "madison" },
      { state: "oregon", city: "medford" },
      { state: "illinois", city: "champaign" },
      { state: "indiana", city: "bloomington" },
      { state: "california", city: "fresno" },
      { state: "florida", city: "gainesville" },
      { state: "idaho", city: "coeur-dalene" },
      { state: "arizona", city: "flagstaff" },
      { state: "washington", city: "bellingham" },
      { state: "south-dakota", city: "rapid-city" },
      { state: "illinois", city: "naperville" },
      { state: "nevada", city: "reno" },
      { state: "alabama", city: "mobile" },
      { state: "kentucky", city: "bowling-green" },
      { state: "missouri", city: "columbia" },
      { state: "massachusetts", city: "springfield" },
      { state: "colorado", city: "grand-junction" },
      { state: "virginia", city: "charlottesville" },
      { state: "new-jersey", city: "princeton" },
      { state: "california", city: "sacramento" },
    ];
    assert.deepEqual(generateStaticParams(), params);
    assert.deepEqual(cityStaticParams(), params);
  });

  it("links state hubs down to cities and cities up through the breadcrumb", () => {
    const arizona = getStateHub("arizona");
    const idaho = getStateHub("idaho");
    const texas = getStateHub("texas");
    assert.ok(arizona && idaho && texas);
    const arizonaHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: arizona,
        cities: getLiveCityHubsForState("arizona"),
      }),
    );
    assert.equal(arizonaHtml.includes('href="/mortgage/arizona/phoenix"'), true);
    assert.equal(arizonaHtml.includes('href="/mortgage/arizona/tucson"'), true);
    assert.equal(arizonaHtml.includes('href="/mortgage/arizona/flagstaff"'), true);
    assert.equal(arizonaHtml.includes("Cities in Arizona"), true);
    assert.equal(arizonaHtml.includes('href="#cities"'), true);
    const idahoHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: idaho,
        cities: getLiveCityHubsForState("idaho"),
      }),
    );
    assert.equal(idahoHtml.includes('href="/mortgage/idaho/boise"'), true);
    assert.equal(idahoHtml.includes('href="/mortgage/idaho/coeur-dalene"'), true);
    assert.equal(idahoHtml.includes("Cities in Idaho"), true);
    assert.equal(idahoHtml.includes('href="#cities"'), true);
    const washington = getStateHub("washington");
    const southDakota = getStateHub("south-dakota");
    assert.ok(washington && southDakota);
    const washingtonHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: washington,
        cities: getLiveCityHubsForState("washington"),
      }),
    );
    assert.equal(washingtonHtml.includes('href="/mortgage/washington/spokane"'), true);
    assert.equal(washingtonHtml.includes('href="/mortgage/washington/bellingham"'), true);
    assert.equal(washingtonHtml.includes("Cities in Washington"), true);
    assert.equal(washingtonHtml.includes('href="#cities"'), true);
    const southDakotaHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: southDakota,
        cities: getLiveCityHubsForState("south-dakota"),
      }),
    );
    assert.equal(southDakotaHtml.includes('href="/mortgage/south-dakota/sioux-falls"'), true);
    assert.equal(southDakotaHtml.includes('href="/mortgage/south-dakota/rapid-city"'), true);
    assert.equal(southDakotaHtml.includes("Cities in South Dakota"), true);
    const wisconsin = getStateHub("wisconsin");
    const oregon = getStateHub("oregon");
    assert.ok(wisconsin && oregon);
    const wisconsinHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: wisconsin,
        cities: getLiveCityHubsForState("wisconsin"),
      }),
    );
    assert.equal(wisconsinHtml.includes('href="/mortgage/wisconsin/eau-claire"'), true);
    assert.equal(wisconsinHtml.includes('href="/mortgage/wisconsin/madison"'), true);
    assert.equal(wisconsinHtml.includes("Cities in Wisconsin"), true);
    assert.equal(wisconsinHtml.includes('href="#cities"'), true);
    const oregonHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: oregon,
        cities: getLiveCityHubsForState("oregon"),
      }),
    );
    assert.equal(oregonHtml.includes('href="/mortgage/oregon/bend"'), true);
    assert.equal(oregonHtml.includes('href="/mortgage/oregon/medford"'), true);
    assert.equal(oregonHtml.includes("Cities in Oregon"), true);
    const indiana = getStateHub("indiana");
    const nevada = getStateHub("nevada");
    assert.ok(indiana && nevada);
    const indianaHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: indiana,
        cities: getLiveCityHubsForState("indiana"),
      }),
    );
    assert.equal(indianaHtml.includes('href="/mortgage/indiana/fort-wayne"'), true);
    assert.equal(indianaHtml.includes('href="/mortgage/indiana/bloomington"'), true);
    assert.equal(indianaHtml.includes("Cities in Indiana"), true);
    assert.equal(indianaHtml.includes('href="#cities"'), true);
    const illinois = getStateHub("illinois");
    assert.ok(illinois);
    const illinoisHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: illinois,
        cities: getLiveCityHubsForState("illinois"),
      }),
    );
    assert.equal(illinoisHtml.includes('href="/mortgage/illinois/champaign"'), true);
    assert.equal(illinoisHtml.includes('href="/mortgage/illinois/naperville"'), true);
    assert.equal(illinoisHtml.includes("Cities in Illinois"), true);
    assert.equal(illinoisHtml.includes('href="#cities"'), true);
    const nevadaHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: nevada,
        cities: getLiveCityHubsForState("nevada"),
      }),
    );
    assert.equal(nevadaHtml.includes('href="/mortgage/nevada/henderson"'), true);
    assert.equal(nevadaHtml.includes('href="/mortgage/nevada/reno"'), true);
    assert.equal(nevadaHtml.includes("Cities in Nevada"), true);
    const texasHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: texas,
        cities: getLiveCityHubsForState("texas"),
      }),
    );
    assert.equal(texasHtml.includes('href="/mortgage/texas/mckinney"'), true);
    assert.equal(texasHtml.includes("Cities in Texas"), true);
    assert.equal(texasHtml.includes('href="#cities"'), true);
    const florida = getStateHub("florida");
    assert.ok(florida);
    const floridaHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: florida,
        cities: getLiveCityHubsForState("florida"),
      }),
    );
    assert.equal(floridaHtml.includes('href="/mortgage/florida/lakeland"'), true);
    assert.equal(floridaHtml.includes('href="/mortgage/florida/gainesville"'), true);
    assert.equal(floridaHtml.includes("Cities in Florida"), true);
    const california = getStateHub("california");
    assert.ok(california);
    const californiaHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: california,
        cities: getLiveCityHubsForState("california"),
      }),
    );
    assert.equal(californiaHtml.includes('href="/mortgage/california/fresno"'), true);
    assert.equal(californiaHtml.includes('href="/mortgage/california/sacramento"'), true);
    assert.equal(californiaHtml.includes("Cities in California"), true);
    assert.equal(californiaHtml.includes('href="#cities"'), true);
    const alabama = getStateHub("alabama");
    assert.ok(alabama);
    const alabamaHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: alabama,
        cities: getLiveCityHubsForState("alabama"),
      }),
    );
    assert.equal(alabamaHtml.includes('href="/mortgage/alabama/mobile"'), true);
    assert.equal(alabamaHtml.includes("Cities in Alabama"), true);
    const kentucky = getStateHub("kentucky");
    assert.ok(kentucky);
    const kentuckyHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: kentucky,
        cities: getLiveCityHubsForState("kentucky"),
      }),
    );
    assert.equal(kentuckyHtml.includes('href="/mortgage/kentucky/bowling-green"'), true);
    assert.equal(kentuckyHtml.includes("Cities in Kentucky"), true);
    const missouri = getStateHub("missouri");
    assert.ok(missouri);
    const missouriHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: missouri,
        cities: getLiveCityHubsForState("missouri"),
      }),
    );
    assert.equal(missouriHtml.includes('href="/mortgage/missouri/columbia"'), true);
    assert.equal(missouriHtml.includes("Cities in Missouri"), true);
    const massachusetts = getStateHub("massachusetts");
    assert.ok(massachusetts);
    const massachusettsHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: massachusetts,
        cities: getLiveCityHubsForState("massachusetts"),
      }),
    );
    assert.equal(massachusettsHtml.includes('href="/mortgage/massachusetts/springfield"'), true);
    assert.equal(massachusettsHtml.includes("Cities in Massachusetts"), true);
    const colorado = getStateHub("colorado");
    assert.ok(colorado);
    const coloradoHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: colorado,
        cities: getLiveCityHubsForState("colorado"),
      }),
    );
    assert.equal(coloradoHtml.includes('href="/mortgage/colorado/grand-junction"'), true);
    assert.equal(coloradoHtml.includes("Cities in Colorado"), true);
    const virginia = getStateHub("virginia");
    assert.ok(virginia);
    const virginiaHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: virginia,
        cities: getLiveCityHubsForState("virginia"),
      }),
    );
    assert.equal(virginiaHtml.includes('href="/mortgage/virginia/charlottesville"'), true);
    assert.equal(virginiaHtml.includes("Cities in Virginia"), true);
    const newJersey = getStateHub("new-jersey");
    assert.ok(newJersey);
    const newJerseyHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: newJersey,
        cities: getLiveCityHubsForState("new-jersey"),
      }),
    );
    assert.equal(newJerseyHtml.includes('href="/mortgage/new-jersey/princeton"'), true);
    assert.equal(newJerseyHtml.includes("Cities in New Jersey"), true);

    for (const fixture of FIXTURES) {
      const city = getCityHub(fixture.state, fixture.city);
      assert.ok(city);
      const html = renderToStaticMarkup(
        createElement(StateHubArticle, {
          hub: city,
          eyebrow: city.eyebrow,
          crumbs: [
            { label: "Home", href: "/" },
            { label: "Mortgage", href: "/mortgage" },
            { label: fixture.stateName, href: `/mortgage/${fixture.state}` },
            { label: city.name },
          ],
        }),
      );
      const homeAt = html.indexOf(">Home<");
      const mortgageAt = html.indexOf(">Mortgage<");
      const stateAt = html.indexOf(`href="/mortgage/${fixture.state}"`);
      const cityLabel = city.name.replaceAll("'", "&#x27;");
      const cityAt = html.indexOf(`aria-current="page">${cityLabel}<`);
      assert.ok(homeAt >= 0 && mortgageAt > homeAt && stateAt > mortgageAt && cityAt > stateAt, fixture.city);
      const jsonHtml = renderToStaticMarkup(
        createElement(StateHubJsonLd, {
          hub: city,
          canonicalPath: city.canonicalPath,
          crumbs: [
            { name: "Home", href: "/" },
            { name: "Mortgage", href: "/mortgage" },
            { name: fixture.stateName, href: `/mortgage/${fixture.state}` },
            { name: city.name, href: city.canonicalPath },
          ],
        }),
      );
      assert.equal(jsonHtml.includes("BreadcrumbList"), true, fixture.city);
      assert.equal(jsonHtml.includes("FAQPage"), true, fixture.city);
      assert.equal(jsonHtml.split('"@type":"ListItem"').length - 1, 4, fixture.city);
    }

    const stateHtml = renderToStaticMarkup(createElement(StateHubJsonLd, { hub: arizona }));
    assert.equal(stateHtml.includes("State guides"), true);
    assert.equal(stateHtml.includes("Cities in"), false);
    assert.equal(stateHtml.split('"@type":"ListItem"').length - 1, 2);
  });

  it("marks live city heroes as generated images", () => {
    for (const pair of [
      ["arizona", "phoenix", "Illustrative Phoenix neighborhood. AI-generated image."],
      ["arizona", "tucson", "Illustrative Tucson neighborhood. AI-generated image."],
      ["idaho", "boise", "Illustrative Boise neighborhood. AI-generated image."],
      ["washington", "spokane", "Illustrative Spokane neighborhood. AI-generated image."],
      ["south-dakota", "sioux-falls", "Illustrative Sioux Falls neighborhood. AI-generated image."],
      ["wisconsin", "eau-claire", "Illustrative Eau Claire neighborhood. AI-generated image."],
      ["oregon", "bend", "Illustrative Bend neighborhood. AI-generated image."],
      ["indiana", "fort-wayne", "Illustrative Fort Wayne neighborhood. AI-generated image."],
      ["nevada", "henderson", "Illustrative Henderson neighborhood. AI-generated image."],
      ["texas", "mckinney", "Illustrative McKinney neighborhood. AI-generated image."],
      ["florida", "lakeland", "Illustrative Lakeland neighborhood. AI-generated image."],
      ["wisconsin", "madison", "Illustrative Madison neighborhood. AI-generated image."],
      ["oregon", "medford", "Illustrative Medford neighborhood. AI-generated image."],
      ["illinois", "champaign", "Illustrative Champaign neighborhood. AI-generated image."],
      ["indiana", "bloomington", "Illustrative Bloomington neighborhood. AI-generated image."],
      ["california", "fresno", "Illustrative Fresno neighborhood. AI-generated image."],
      ["florida", "gainesville", "Illustrative Gainesville neighborhood. AI-generated image."],
      ["idaho", "coeur-dalene", "Illustrative Coeur d'Alene neighborhood. AI-generated image."],
      ["arizona", "flagstaff", "Illustrative Flagstaff neighborhood. AI-generated image."],
      ["washington", "bellingham", "Illustrative Bellingham neighborhood. AI-generated image."],
      ["south-dakota", "rapid-city", "Illustrative Rapid City neighborhood. AI-generated image."],
      ["illinois", "naperville", "Illustrative Naperville neighborhood. AI-generated image."],
      ["nevada", "reno", "Illustrative Reno neighborhood. AI-generated image."],
      ["alabama", "mobile", "Illustrative Mobile neighborhood. AI-generated image."],
      [
        "kentucky",
        "bowling-green",
        "Illustrative Bowling Green neighborhood. AI-generated image.",
      ],
      ["missouri", "columbia", "Illustrative Columbia neighborhood. AI-generated image."],
      ["massachusetts", "springfield", "Illustrative Springfield neighborhood. AI-generated image."],
      ["colorado", "grand-junction", "Illustrative Grand Junction neighborhood. AI-generated image."],
      ["virginia", "charlottesville", "Illustrative Charlottesville neighborhood. AI-generated image."],
      ["new-jersey", "princeton", "Illustrative Princeton neighborhood. AI-generated image."],
      ["california", "sacramento", "Illustrative Sacramento neighborhood. AI-generated image."],
    ] as const) {
      const city = getCityHub(pair[0], pair[1]);
      assert.ok(city);
      assert.equal(city.hero.source.kind, "generated");
      assert.equal(city.hero.source.license, "Generated for HomeLoanAgents");
      assert.equal(city.hero.credit, pair[2]);
      assert.equal(city.hero.credit.includes("Wikimedia Commons"), false);
    }
    const spokane = getCityHub("washington", "spokane");
    const siouxFalls = getCityHub("south-dakota", "sioux-falls");
    const eauClaire = getCityHub("wisconsin", "eau-claire");
    const bend = getCityHub("oregon", "bend");
    const fortWayne = getCityHub("indiana", "fort-wayne");
    const henderson = getCityHub("nevada", "henderson");
    assert.deepEqual(spokane?.hero.focal, { x: 58, y: 50 });
    assert.deepEqual(siouxFalls?.hero.focal, { x: 58, y: 50 });
    assert.deepEqual(eauClaire?.hero.focal, { x: 58, y: 50 });
    assert.deepEqual(bend?.hero.focal, { x: 58, y: 50 });
    assert.deepEqual(fortWayne?.hero.focal, { x: 58, y: 50 });
    assert.deepEqual(henderson?.hero.focal, { x: 58, y: 50 });
    const mckinney = getCityHub("texas", "mckinney");
    const lakeland = getCityHub("florida", "lakeland");
    const madison = getCityHub("wisconsin", "madison");
    const medford = getCityHub("oregon", "medford");
    const champaign = getCityHub("illinois", "champaign");
    const bloomington = getCityHub("indiana", "bloomington");
    const fresno = getCityHub("california", "fresno");
    const gainesville = getCityHub("florida", "gainesville");
    const coeurDalene = getCityHub("idaho", "coeur-dalene");
    const flagstaff = getCityHub("arizona", "flagstaff");
    const bellingham = getCityHub("washington", "bellingham");
    const rapidCity = getCityHub("south-dakota", "rapid-city");
    assert.deepEqual(mckinney?.hero.focal, { x: 58, y: 50 });
    assert.deepEqual(lakeland?.hero.focal, { x: 58, y: 50 });
    assert.deepEqual(madison?.hero.focal, { x: 58, y: 50 });
    assert.deepEqual(medford?.hero.focal, { x: 58, y: 50 });
    assert.deepEqual(champaign?.hero.focal, { x: 58, y: 50 });
    assert.deepEqual(bloomington?.hero.focal, { x: 58, y: 50 });
    assert.deepEqual(fresno?.hero.focal, { x: 58, y: 50 });
    assert.deepEqual(gainesville?.hero.focal, { x: 58, y: 50 });
    assert.deepEqual(coeurDalene?.hero.focal, { x: 58, y: 50 });
    assert.deepEqual(flagstaff?.hero.focal, { x: 58, y: 50 });
    assert.deepEqual(bellingham?.hero.focal, { x: 58, y: 50 });
    assert.deepEqual(rapidCity?.hero.focal, { x: 58, y: 50 });
    const naperville = getCityHub("illinois", "naperville");
    const reno = getCityHub("nevada", "reno");
    assert.deepEqual(naperville?.hero.focal, { x: 58, y: 50 });
    assert.deepEqual(reno?.hero.focal, { x: 58, y: 50 });
    const mobile = getCityHub("alabama", "mobile");
    const bowlingGreen = getCityHub("kentucky", "bowling-green");
    assert.deepEqual(mobile?.hero.focal, { x: 58, y: 50 });
    assert.deepEqual(bowlingGreen?.hero.focal, { x: 58, y: 50 });
    const columbia = getCityHub("missouri", "columbia");
    const springfieldMa = getCityHub("massachusetts", "springfield");
    assert.deepEqual(columbia?.hero.focal, { x: 58, y: 50 });
    assert.deepEqual(springfieldMa?.hero.focal, { x: 58, y: 50 });
    const grandJunction = getCityHub("colorado", "grand-junction");
    const charlottesville = getCityHub("virginia", "charlottesville");
    assert.deepEqual(grandJunction?.hero.focal, { x: 58, y: 50 });
    assert.deepEqual(charlottesville?.hero.focal, { x: 58, y: 50 });
    const princeton = getCityHub("new-jersey", "princeton");
    assert.deepEqual(princeton?.hero.focal, { x: 58, y: 50 });
    const sacramento = getCityHub("california", "sacramento");
    assert.deepEqual(sacramento?.hero.focal, { x: 58, y: 50 });
  });

  it("keeps temporary-authority wording off future cities in those states", () => {
    for (const city of getLiveCityHubs()) {
      if (!TA_CODES.has(city.stateCode)) continue;
      const json = JSON.stringify(city).toLowerCase();
      for (const phrase of ["licensed in", "licensed to", "is licensed", "are licensed"]) {
        assert.equal(json.includes(phrase), false, `${city.slug} ${phrase}`);
      }
      const spoken = [...city.lead, ...city.faqs.flatMap((faq) => faq.a)];
      for (const part of spoken) {
        if (part.kind !== "text") continue;
        const lower = part.text.toLowerCase();
        if (!lower.includes("mark") && !lower.includes("originator")) continue;
        assert.equal(lower.includes("licensed"), false, part.text);
      }
    }
  });
});
