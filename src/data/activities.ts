import { CommunityActivity } from "@/types";

export const activities: CommunityActivity[] = [
  {
    id: "act-summit-2026",
    slug: "vietnam-impact-summit-2026",
    type: "Impact Summit",
    title: "Vietnam Impact Summit 2026",
    summary:
      "VIIN's flagship annual gathering bringing together 400+ investors, enterprises and policymakers to shape the next chapter of impact investing in Vietnam.",
    description:
      "The Vietnam Impact Summit is the ecosystem's largest annual convening. Over two days, delegates will hear from leading investors and founders, join focus-area deep dives, and take part in structured matchmaking sessions between capital providers and impact enterprises. The 2026 edition will spotlight energy transition financing and the growing role of domestic institutional capital.",
    date: "2026-11-12",
    isUpcoming: true,
    locationId: "loc-hanoi",
    coverImage: "",
    photos: [],
    keyTakeaways: [],
    registrationUrl: "https://forms.gle/example-impact-summit-2026",
    organizationIds: [
      "org-bamboo-bridge",
      "org-rang-dong",
      "org-national-innovation-agency",
    ],
    focusAreaIds: ["fa-energy-transition", "fa-financial-inclusion"],
    knowledgeIds: [],
  },
  {
    id: "act-meetup-hcmc-agtech",
    slug: "hcmc-agtech-investor-meetup",
    type: "Meetup",
    title: "HCMC AgTech Investor Meetup",
    summary:
      "An evening meetup connecting agri-tech founders with early-stage investors, hosted with Delta Impact Accelerator.",
    description:
      "This meetup brings together six agri-tech founders for short pitch sessions followed by open networking with investors active in sustainable agriculture. Light refreshments provided. Hosted in partnership with Delta Impact Accelerator.",
    date: "2026-08-06",
    isUpcoming: true,
    locationId: "loc-hcmc",
    coverImage: "",
    photos: [],
    keyTakeaways: [],
    registrationUrl: "https://forms.gle/example-agtech-meetup",
    organizationIds: ["org-delta-impact-accelerator", "org-mekong-agritech"],
    focusAreaIds: ["fa-agriculture"],
    knowledgeIds: [],
  },
  {
    id: "act-cop-gender-lens",
    slug: "gender-lens-investing-community-of-practice",
    type: "Community of Practice",
    title: "Gender-Lens Investing Community of Practice",
    summary:
      "A quarterly closed-door working group for investors integrating gender-lens strategies into their portfolios.",
    description:
      "This Community of Practice meets quarterly to share due diligence tools, portfolio benchmarks and case studies related to gender-lens investing. Membership is limited to active investors and open by application.",
    date: "2026-09-03",
    isUpcoming: true,
    locationId: "loc-hcmc",
    coverImage: "",
    photos: [],
    keyTakeaways: [],
    registrationUrl: "https://forms.gle/example-gender-lens-cop",
    organizationIds: ["org-indigo-delta"],
    focusAreaIds: ["fa-inclusive-livelihoods", "fa-financial-inclusion"],
    knowledgeIds: ["know-gender-lens-case-study"],
  },
  {
    id: "act-cop-circular-manufacturing",
    slug: "circular-manufacturing-community-of-practice",
    type: "Community of Practice",
    title: "Circular Manufacturing Community of Practice",
    summary:
      "A recurring peer-learning group for enterprises and investors working on circular economy solutions for manufacturing.",
    description:
      "Members share technical resources, policy updates and pilot results related to circular manufacturing, waste valorization and materials innovation. Meets every two months, rotating between Hanoi and Da Nang.",
    date: "2026-08-20",
    isUpcoming: true,
    locationId: "loc-danang",
    coverImage: "",
    photos: [],
    keyTakeaways: [],
    registrationUrl: "https://forms.gle/example-circular-cop",
    organizationIds: ["org-greenloop-materials", "org-song-hong-ventures"],
    focusAreaIds: ["fa-circular-economy"],
    knowledgeIds: [],
  },
  {
    id: "act-webinar-just-transition",
    slug: "financing-the-just-energy-transition-webinar",
    type: "Webinar",
    title: "Financing the Just Energy Transition",
    summary:
      "A webinar unpacking blended finance structures for Vietnam's coal-to-clean transition, with panelists from DFIs and local developers.",
    description:
      "This webinar examined how blended and concessional capital can de-risk renewable energy projects in Vietnam, drawing on early lessons from the Just Energy Transition Partnership. Recording and key takeaways are available below.",
    date: "2026-05-14",
    isUpcoming: false,
    locationId: "loc-hanoi",
    coverImage: "",
    photos: [],
    keyTakeaways: [
      "Blended finance vehicles reduced perceived risk enough to attract two new institutional co-investors in pilot solar projects.",
      "Grid connection delays remain the single biggest barrier to renewable project bankability in Vietnam.",
      "Local currency financing structures are becoming more available but still carry a cost premium versus USD-denominated debt.",
    ],
    organizationIds: ["org-highlands-vc", "org-solarkit", "org-national-innovation-agency"],
    focusAreaIds: ["fa-energy-transition"],
    knowledgeIds: ["know-just-transition-report"],
  },
  {
    id: "act-summit-2025-recap",
    slug: "vietnam-impact-summit-2025-recap",
    type: "Impact Summit",
    title: "Vietnam Impact Summit 2025",
    summary:
      "Our 2025 flagship summit drew 350 delegates across investors, enterprises and government for two days of programming in Hanoi.",
    description:
      "The 2025 Summit focused on the maturing of Vietnam's impact investing infrastructure — from measurement standards to local fund formation. Sessions included a keynote from the Ministry of Planning and Investment on the national green growth strategy, and a matchmaking track that generated over 120 investor-enterprise introductions.",
    date: "2025-11-13",
    isUpcoming: false,
    locationId: "loc-hanoi",
    coverImage: "",
    photos: ["", "", "", ""],
    keyTakeaways: [
      "120+ structured investor-enterprise introductions took place across the two-day matchmaking track.",
      "Domestic institutional investors are showing early but growing appetite for local impact fund vehicles.",
      "Standardized impact measurement remains the top barrier cited by both investors and enterprises.",
    ],
    organizationIds: [
      "org-bamboo-bridge",
      "org-rang-dong",
      "org-national-innovation-agency",
      "org-lotus-impact",
    ],
    focusAreaIds: ["fa-financial-inclusion", "fa-healthcare"],
    knowledgeIds: ["know-summit-2025-recap"],
  },
  {
    id: "act-meetup-fintech-mekong",
    slug: "financial-inclusion-founders-breakfast",
    type: "Meetup",
    title: "Financial Inclusion Founders Breakfast",
    summary:
      "A monthly breakfast series for fintech and microfinance founders working on financial inclusion in Vietnam.",
    description:
      "Founders gather over breakfast to workshop shared challenges — from credit scoring for thin-file customers to regulatory sandboxes for micro-lending products.",
    date: "2025-06-18",
    isUpcoming: false,
    locationId: "loc-hcmc",
    coverImage: "",
    photos: ["", ""],
    keyTakeaways: [
      "Founders identified alternative credit-scoring data partnerships as the highest-leverage shared investment.",
      "Regulatory sandbox applications take an average of four months to process; founders requested VIIN support to streamline this.",
    ],
    organizationIds: ["org-payeasy", "org-trueimpact-advisory"],
    focusAreaIds: ["fa-financial-inclusion"],
    knowledgeIds: [],
  },
  {
    id: "act-workshop-impact-measurement",
    slug: "impact-measurement-fundamentals-workshop",
    type: "Workshop",
    title: "Impact Measurement Fundamentals Workshop",
    summary:
      "A hands-on workshop helping early-stage enterprises design an IRIS+ aligned impact measurement framework.",
    description:
      "Led by TrueImpact Advisory, this half-day workshop walked twenty-five enterprise founders through building a right-sized impact measurement framework, from theory of change to metric selection.",
    date: "2025-09-09",
    isUpcoming: false,
    locationId: "loc-hcmc",
    coverImage: "",
    photos: [""],
    keyTakeaways: [
      "Most early-stage enterprises over-engineer their first impact framework; a lean 5-8 metric set is usually sufficient.",
      "Aligning metrics to investor reporting requirements early saves significant rework at fundraising stage.",
    ],
    organizationIds: ["org-trueimpact-advisory"],
    focusAreaIds: ["fa-healthcare", "fa-financial-inclusion"],
    knowledgeIds: [],
  },
  {
    id: "act-cop-healthtech",
    slug: "health-innovation-community-of-practice",
    type: "Community of Practice",
    title: "Health Innovation Community of Practice",
    summary:
      "A working group of health enterprises and investors exploring last-mile care delivery models.",
    description:
      "This Community of Practice convenes healthcare enterprises, investors and foundation partners to exchange lessons on extending affordable care into peri-urban and rural communities.",
    date: "2025-04-22",
    isUpcoming: false,
    locationId: "loc-hue",
    coverImage: "",
    photos: ["", ""],
    keyTakeaways: [
      "Community health worker networks remain the most cost-effective last-mile distribution channel for basic diagnostics.",
      "Telehealth adoption is rising fastest among patients aged 25-40 in peri-urban areas.",
    ],
    organizationIds: ["org-carebridge-health", "org-lotus-impact"],
    focusAreaIds: ["fa-healthcare"],
    knowledgeIds: [],
  },
];

export function getActivityBySlug(slug: string): CommunityActivity | undefined {
  return activities.find((a) => a.slug === slug);
}

export function getActivityById(id: string): CommunityActivity | undefined {
  return activities.find((a) => a.id === id);
}

export function getUpcomingActivities(): CommunityActivity[] {
  return activities
    .filter((a) => a.isUpcoming)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

export function getPastActivities(): CommunityActivity[] {
  return activities
    .filter((a) => !a.isUpcoming)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getActivitiesByFocusArea(focusAreaId: string): CommunityActivity[] {
  return activities.filter((a) => a.focusAreaIds.includes(focusAreaId));
}

export function getActivitiesByOrganization(organizationId: string): CommunityActivity[] {
  return activities.filter((a) => a.organizationIds.includes(organizationId));
}
