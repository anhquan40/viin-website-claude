import { Organization } from "@/types";

/**
 * Illustrative ecosystem directory.
 *
 * NOTE: These are representative sample organizations used to demonstrate
 * the platform's data model and UI. Replace with real VIIN member and
 * ecosystem data (ideally sourced from a CMS) before launch.
 */
export const organizations: Organization[] = [
  // ---- Investors ----
  {
    id: "org-bamboo-bridge",
    slug: "bamboo-bridge-capital",
    name: "Bamboo Bridge Capital",
    type: "Investor",
    logo: "",
    description:
      "An early-growth impact venture fund investing in agri-tech and climate-resilient supply chains across the Mekong Delta and Central Highlands.",
    website: "https://example.com/bamboo-bridge-capital",
    locationId: "loc-hcmc",
    focusAreaIds: ["fa-agriculture", "fa-climate-nature"],
    sdgs: ["Zero Hunger", "Climate Action", "Decent Work and Economic Growth"],
    isMember: true,
    founded: "2016",
  },
  {
    id: "org-indigo-delta",
    slug: "indigo-delta-partners",
    name: "Indigo Delta Partners",
    type: "Investor",
    logo: "",
    description:
      "A gender-lens venture capital firm backing women-led impact enterprises across Southeast Asia, with a growing Vietnam portfolio.",
    website: "https://example.com/indigo-delta-partners",
    locationId: "loc-singapore",
    focusAreaIds: ["fa-financial-inclusion", "fa-inclusive-livelihoods"],
    sdgs: ["Gender Equality", "Reduced Inequalities", "Decent Work and Economic Growth"],
    isMember: true,
    founded: "2014",
  },
  {
    id: "org-lotus-impact",
    slug: "lotus-impact-fund",
    name: "Lotus Impact Fund",
    type: "Investor",
    logo: "",
    description:
      "A Hanoi-based impact fund manager providing patient capital to healthcare and education enterprises serving underserved provinces.",
    website: "https://example.com/lotus-impact-fund",
    locationId: "loc-hanoi",
    focusAreaIds: ["fa-healthcare", "fa-education-skills"],
    sdgs: ["Good Health and Well-being", "Quality Education"],
    isMember: true,
    founded: "2019",
  },
  {
    id: "org-song-hong-ventures",
    slug: "song-hong-ventures",
    name: "Song Hong Ventures",
    type: "Investor",
    logo: "",
    description:
      "An early-stage venture fund backing climate and circular economy startups building solutions for Vietnam's manufacturing sector.",
    website: "https://example.com/song-hong-ventures",
    locationId: "loc-hanoi",
    focusAreaIds: ["fa-circular-economy", "fa-energy-transition"],
    sdgs: ["Industry, Innovation and Infrastructure", "Responsible Consumption and Production"],
    isMember: true,
    founded: "2020",
  },
  {
    id: "org-highlands-vc",
    slug: "highlands-venture-capital",
    name: "Highlands Venture Capital",
    type: "Investor",
    logo: "",
    description:
      "A regional growth equity firm with a dedicated impact sleeve for renewable energy and clean transport infrastructure in Vietnam.",
    website: "https://example.com/highlands-venture-capital",
    locationId: "loc-hongkong",
    focusAreaIds: ["fa-energy-transition"],
    sdgs: ["Affordable and Clean Energy", "Climate Action"],
    isMember: false,
    founded: "2011",
  },
  {
    id: "org-morning-star-group",
    slug: "sao-mai-investment-group",
    name: "Sao Mai Investment Group",
    type: "Investor",
    logo: "",
    description:
      "A family office increasingly allocating toward domestic impact enterprises in agriculture and financial inclusion.",
    website: "https://example.com/sao-mai-investment-group",
    locationId: "loc-hcmc",
    focusAreaIds: ["fa-agriculture", "fa-financial-inclusion"],
    sdgs: ["No Poverty", "Zero Hunger"],
    isMember: false,
    founded: "2009",
  },

  // ---- Foundations ----
  {
    id: "org-rang-dong",
    slug: "rang-dong-foundation",
    name: "Rang Dong Foundation",
    type: "Foundation",
    logo: "",
    description:
      "A Vietnamese grant-making foundation supporting community health, education access and disaster resilience programs nationwide.",
    website: "https://example.com/rang-dong-foundation",
    locationId: "loc-hanoi",
    focusAreaIds: ["fa-healthcare", "fa-education-skills", "fa-climate-nature"],
    sdgs: ["Good Health and Well-being", "Quality Education", "Climate Action"],
    isMember: true,
    founded: "2005",
  },
  {
    id: "org-compass-philanthropy",
    slug: "compass-philanthropy-foundation",
    name: "Compass Philanthropy Foundation",
    type: "Foundation",
    logo: "",
    description:
      "A venture philanthropy foundation providing catalytic grants and technical assistance to early-stage social enterprises.",
    website: "https://example.com/compass-philanthropy-foundation",
    locationId: "loc-london",
    focusAreaIds: ["fa-inclusive-livelihoods", "fa-education-skills"],
    sdgs: ["Reduced Inequalities", "Quality Education", "Partnerships for the Goals"],
    isMember: true,
    founded: "2012",
  },
  {
    id: "org-global-bridges",
    slug: "global-bridges-foundation",
    name: "Global Bridges Foundation",
    type: "Foundation",
    logo: "",
    description:
      "A regional development foundation channeling blended finance into climate adaptation projects across the Mekong subregion.",
    website: "https://example.com/global-bridges-foundation",
    locationId: "loc-hongkong",
    focusAreaIds: ["fa-climate-nature", "fa-energy-transition"],
    sdgs: ["Climate Action", "Partnerships for the Goals"],
    isMember: false,
    founded: "2001",
  },
  {
    id: "org-tidewater-trust",
    slug: "tidewater-trust",
    name: "Tidewater Trust",
    type: "Foundation",
    logo: "",
    description:
      "An international development finance-affiliated trust funding mangrove restoration and coastal livelihoods programs.",
    website: "https://example.com/tidewater-trust",
    locationId: "loc-tokyo",
    focusAreaIds: ["fa-climate-nature", "fa-inclusive-livelihoods"],
    sdgs: ["Life Below Water", "Climate Action", "No Poverty"],
    isMember: false,
    founded: "1998",
  },

  // ---- Impact Enterprises ----
  {
    id: "org-mekong-agritech",
    slug: "mekong-agritech",
    name: "Mekong AgriTech",
    type: "Impact Enterprise",
    logo: "",
    description:
      "Provides smallholder rice and aquaculture farmers with IoT sensors and climate advisory services to reduce input waste and improve yields.",
    website: "https://example.com/mekong-agritech",
    locationId: "loc-cantho",
    focusAreaIds: ["fa-agriculture", "fa-climate-nature"],
    sdgs: ["Zero Hunger", "Climate Action", "Decent Work and Economic Growth"],
    isMember: true,
    founded: "2018",
  },
  {
    id: "org-greenloop-materials",
    slug: "greenloop-materials",
    name: "GreenLoop Materials",
    type: "Impact Enterprise",
    logo: "",
    description:
      "Converts agricultural residue into biodegradable packaging materials for export manufacturers, diverting waste from open burning.",
    website: "https://example.com/greenloop-materials",
    locationId: "loc-danang",
    focusAreaIds: ["fa-circular-economy", "fa-agriculture"],
    sdgs: ["Responsible Consumption and Production", "Climate Action"],
    isMember: true,
    founded: "2020",
  },
  {
    id: "org-solarkit",
    slug: "solarkit-vietnam",
    name: "SolarKit Vietnam",
    type: "Impact Enterprise",
    logo: "",
    description:
      "Distributes and finances rooftop solar systems for rural households and small manufacturers through pay-as-you-go financing.",
    website: "https://example.com/solarkit-vietnam",
    locationId: "loc-danang",
    focusAreaIds: ["fa-energy-transition", "fa-financial-inclusion"],
    sdgs: ["Affordable and Clean Energy", "Climate Action"],
    isMember: true,
    founded: "2017",
  },
  {
    id: "org-carebridge-health",
    slug: "carebridge-health",
    name: "CareBridge Health",
    type: "Impact Enterprise",
    logo: "",
    description:
      "Operates a network of low-cost primary care clinics and telehealth services for peri-urban and rural communities.",
    website: "https://example.com/carebridge-health",
    locationId: "loc-hue",
    focusAreaIds: ["fa-healthcare"],
    sdgs: ["Good Health and Well-being", "Reduced Inequalities"],
    isMember: true,
    founded: "2019",
  },
  {
    id: "org-eduspark",
    slug: "eduspark",
    name: "EduSpark",
    type: "Impact Enterprise",
    logo: "",
    description:
      "An edtech platform delivering digital literacy and vocational training content to students in under-resourced provinces.",
    website: "https://example.com/eduspark",
    locationId: "loc-hanoi",
    focusAreaIds: ["fa-education-skills"],
    sdgs: ["Quality Education", "Reduced Inequalities"],
    isMember: true,
    founded: "2021",
  },
  {
    id: "org-farmlink",
    slug: "farmlink-cooperative",
    name: "FarmLink Cooperative",
    type: "Impact Enterprise",
    logo: "",
    description:
      "Aggregates produce from smallholder cooperatives in the Central Highlands and connects them directly to export buyers.",
    website: "https://example.com/farmlink-cooperative",
    locationId: "loc-hue",
    focusAreaIds: ["fa-agriculture", "fa-inclusive-livelihoods"],
    sdgs: ["No Poverty", "Zero Hunger", "Decent Work and Economic Growth"],
    isMember: false,
    founded: "2015",
  },
  {
    id: "org-payeasy",
    slug: "payeasy",
    name: "PayEasy",
    type: "Impact Enterprise",
    logo: "",
    description:
      "A mobile-first micro-lending and savings platform serving informal workers and micro-enterprises without formal credit history.",
    website: "https://example.com/payeasy",
    locationId: "loc-hcmc",
    focusAreaIds: ["fa-financial-inclusion"],
    sdgs: ["Reduced Inequalities", "Decent Work and Economic Growth"],
    isMember: true,
    founded: "2018",
  },
  {
    id: "org-trashconverters",
    slug: "trashconverters",
    name: "TrashConverters",
    type: "Impact Enterprise",
    logo: "",
    description:
      "Builds decentralized recycling micro-facilities in secondary cities, turning informal waste collection into formal green jobs.",
    website: "https://example.com/trashconverters",
    locationId: "loc-hcmc",
    focusAreaIds: ["fa-circular-economy", "fa-inclusive-livelihoods"],
    sdgs: ["Responsible Consumption and Production", "Decent Work and Economic Growth"],
    isMember: true,
    founded: "2019",
  },
  {
    id: "org-mangroveworks",
    slug: "mangroveworks",
    name: "MangroveWorks",
    type: "Impact Enterprise",
    logo: "",
    description:
      "Partners with coastal communities to restore mangrove forests and develop community-led ecotourism livelihoods.",
    website: "https://example.com/mangroveworks",
    locationId: "loc-cantho",
    focusAreaIds: ["fa-climate-nature", "fa-inclusive-livelihoods"],
    sdgs: ["Life Below Water", "Climate Action", "No Poverty"],
    isMember: true,
    founded: "2016",
  },
  {
    id: "org-skillbridge",
    slug: "skillbridge-vocational",
    name: "SkillBridge Vocational",
    type: "Impact Enterprise",
    logo: "",
    description:
      "Delivers short-cycle vocational training in trades and digital skills, with job placement guarantees for graduates.",
    website: "https://example.com/skillbridge-vocational",
    locationId: "loc-hanoi",
    focusAreaIds: ["fa-education-skills", "fa-inclusive-livelihoods"],
    sdgs: ["Quality Education", "Decent Work and Economic Growth"],
    isMember: false,
    founded: "2017",
  },

  // ---- Universities ----
  {
    id: "org-red-river-university",
    slug: "red-river-university",
    name: "Red River University",
    type: "University",
    logo: "",
    description:
      "Hosts Vietnam's first academic center for social innovation research and an undergraduate impact entrepreneurship program.",
    website: "https://example.com/red-river-university",
    locationId: "loc-hanoi",
    focusAreaIds: ["fa-education-skills"],
    sdgs: ["Quality Education", "Partnerships for the Goals"],
    isMember: true,
    founded: "1956",
  },
  {
    id: "org-delta-university",
    slug: "delta-university-hcmc",
    name: "Delta University Ho Chi Minh City",
    type: "University",
    logo: "",
    description:
      "Runs applied research programs on climate adaptation and agricultural economics for the Mekong Delta region.",
    website: "https://example.com/delta-university-hcmc",
    locationId: "loc-hcmc",
    focusAreaIds: ["fa-agriculture", "fa-climate-nature"],
    sdgs: ["Quality Education", "Climate Action"],
    isMember: true,
    founded: "1976",
  },

  // ---- Government ----
  {
    id: "org-national-innovation-agency",
    slug: "national-impact-innovation-agency",
    name: "National Impact Innovation Agency",
    type: "Government",
    logo: "",
    description:
      "A national agency coordinating innovation policy and pilot regulatory frameworks to support impact enterprise growth.",
    website: "https://example.com/national-impact-innovation-agency",
    locationId: "loc-hanoi",
    focusAreaIds: ["fa-energy-transition", "fa-circular-economy"],
    sdgs: ["Industry, Innovation and Infrastructure", "Partnerships for the Goals"],
    isMember: true,
    founded: "2019",
  },
  {
    id: "org-hcmc-social-enterprise-office",
    slug: "hcmc-social-enterprise-development-office",
    name: "HCMC Social Enterprise Development Office",
    type: "Government",
    logo: "",
    description:
      "A municipal office providing registration support and matching grants for social enterprises based in Ho Chi Minh City.",
    website: "https://example.com/hcmc-social-enterprise-development-office",
    locationId: "loc-hcmc",
    focusAreaIds: ["fa-inclusive-livelihoods"],
    sdgs: ["Decent Work and Economic Growth", "Reduced Inequalities"],
    isMember: false,
    founded: "2015",
  },

  // ---- Accelerators ----
  {
    id: "org-delta-impact-accelerator",
    slug: "delta-impact-accelerator",
    name: "Delta Impact Accelerator",
    type: "Accelerator",
    logo: "",
    description:
      "A sector-agnostic accelerator running a biannual cohort program for early-stage impact enterprises across Vietnam.",
    website: "https://example.com/delta-impact-accelerator",
    locationId: "loc-hcmc",
    focusAreaIds: ["fa-agriculture", "fa-healthcare", "fa-circular-economy"],
    sdgs: ["Partnerships for the Goals", "Decent Work and Economic Growth"],
    isMember: true,
    founded: "2017",
  },
  {
    id: "org-highland-ventures-accelerator",
    slug: "highland-ventures-accelerator",
    name: "Highland Ventures Accelerator",
    type: "Accelerator",
    logo: "",
    description:
      "Provides seed funding and mentorship to climate and agri-tech founders in Central Vietnam's Highlands provinces.",
    website: "https://example.com/highland-ventures-accelerator",
    locationId: "loc-hue",
    focusAreaIds: ["fa-agriculture", "fa-climate-nature"],
    sdgs: ["Climate Action", "Zero Hunger"],
    isMember: true,
    founded: "2020",
  },

  // ---- Ecosystem Builders ----
  {
    id: "org-social-impact-alliance",
    slug: "social-impact-alliance-vietnam",
    name: "Social Impact Alliance Vietnam",
    type: "Ecosystem Builder",
    logo: "",
    description:
      "A membership network connecting social enterprises with capacity-building resources, peer learning and investor readiness support.",
    website: "https://example.com/social-impact-alliance-vietnam",
    locationId: "loc-hanoi",
    focusAreaIds: ["fa-inclusive-livelihoods", "fa-education-skills"],
    sdgs: ["Partnerships for the Goals", "Reduced Inequalities"],
    isMember: true,
    founded: "2013",
  },
  {
    id: "org-mekong-changemakers",
    slug: "mekong-changemakers-hub",
    name: "Mekong Changemakers Hub",
    type: "Ecosystem Builder",
    logo: "",
    description:
      "A coworking and community hub supporting early-stage founders in the Mekong Delta with shared workspace and local investor networks.",
    website: "https://example.com/mekong-changemakers-hub",
    locationId: "loc-cantho",
    focusAreaIds: ["fa-agriculture", "fa-inclusive-livelihoods"],
    sdgs: ["Partnerships for the Goals"],
    isMember: false,
    founded: "2018",
  },

  // ---- Service Providers ----
  {
    id: "org-trueimpact-advisory",
    slug: "trueimpact-advisory",
    name: "TrueImpact Advisory",
    type: "Service Provider",
    logo: "",
    description:
      "An impact measurement and reporting consultancy helping funds and enterprises adopt IRIS+ aligned metrics.",
    website: "https://example.com/trueimpact-advisory",
    locationId: "loc-hcmc",
    focusAreaIds: ["fa-financial-inclusion", "fa-healthcare"],
    sdgs: ["Partnerships for the Goals"],
    isMember: true,
    founded: "2019",
  },
  {
    id: "org-delta-legal-advisory",
    slug: "delta-legal-and-advisory",
    name: "Delta Legal & Advisory",
    type: "Service Provider",
    logo: "",
    description:
      "A boutique law firm advising social enterprises and impact funds on entity structuring, fundraising and governance.",
    website: "https://example.com/delta-legal-and-advisory",
    locationId: "loc-hanoi",
    focusAreaIds: ["fa-financial-inclusion"],
    sdgs: ["Partnerships for the Goals"],
    isMember: false,
    founded: "2014",
  },
];

export function getOrganizationBySlug(slug: string): Organization | undefined {
  return organizations.find((o) => o.slug === slug);
}

export function getOrganizationById(id: string): Organization | undefined {
  return organizations.find((o) => o.id === id);
}

export function getOrganizationsByFocusArea(focusAreaId: string): Organization[] {
  return organizations.filter((o) => o.focusAreaIds.includes(focusAreaId));
}

export function getOrganizationsByType(type: Organization["type"]): Organization[] {
  return organizations.filter((o) => o.type === type);
}

export function getMemberOrganizations(): Organization[] {
  return organizations.filter((o) => o.isMember);
}
