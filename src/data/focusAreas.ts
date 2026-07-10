import { FocusArea } from "@/types";

export const focusAreas: FocusArea[] = [
  {
    id: "fa-agriculture",
    slug: "sustainable-agriculture",
    name: "Sustainable Agriculture",
    shortDescription:
      "Regenerative farming, climate-smart supply chains and market access for smallholder farmers.",
    description:
      "Vietnam's agricultural sector employs nearly a third of the workforce and faces mounting pressure from climate change, soil degradation and volatile global markets. This focus area brings together investors, agri-tech enterprises and cooperatives working to build climate-resilient, traceable and inclusive agricultural supply chains — from the Mekong Delta's rice and aquaculture systems to the Central Highlands' coffee and cocoa value chains.",
    icon: "sprout",
    relatedFocusAreaIds: ["fa-circular-economy", "fa-climate-nature", "fa-inclusive-livelihoods"],
  },
  {
    id: "fa-climate-nature",
    slug: "climate-nature",
    name: "Climate & Nature",
    shortDescription:
      "Nature-based solutions, biodiversity finance and climate adaptation for Vietnam's coastlines and forests.",
    description:
      "As one of the countries most exposed to sea-level rise and extreme weather, Vietnam is a critical market for climate adaptation and nature-based solutions. This focus area connects capital and expertise around mangrove restoration, forest carbon, biodiversity finance and climate risk resilience for coastal and rural communities.",
    icon: "leaf",
    relatedFocusAreaIds: ["fa-agriculture", "fa-energy-transition", "fa-circular-economy"],
  },
  {
    id: "fa-healthcare",
    slug: "healthcare",
    name: "Healthcare",
    shortDescription:
      "Affordable, accessible health services and health-tech for underserved communities.",
    description:
      "Vietnam's rising middle class and ageing population are reshaping demand for healthcare, while rural and low-income communities remain underserved. This focus area covers primary care networks, diagnostics, health financing and digital health innovation that extend quality, affordable care beyond major cities.",
    icon: "heart-pulse",
    relatedFocusAreaIds: ["fa-financial-inclusion", "fa-education-skills"],
  },
  {
    id: "fa-education-skills",
    slug: "education-skills",
    name: "Education & Skills",
    shortDescription:
      "Workforce readiness, vocational training and edtech for Vietnam's next generation.",
    description:
      "With one of the youngest populations in Southeast Asia, Vietnam's long-term competitiveness depends on the quality of its education and workforce training systems. This focus area spans early childhood education, vocational and digital skills training, and edtech ventures preparing Vietnamese workers for a changing economy.",
    icon: "graduation-cap",
    relatedFocusAreaIds: ["fa-inclusive-livelihoods", "fa-healthcare"],
  },
  {
    id: "fa-financial-inclusion",
    slug: "financial-inclusion",
    name: "Financial Inclusion",
    shortDescription:
      "Access to credit, savings and insurance for underbanked households and micro-enterprises.",
    description:
      "A significant share of Vietnamese households and micro-enterprises remain underbanked or reliant on informal credit. This focus area tracks fintech, microfinance and insurtech innovators expanding access to affordable financial products, alongside the investors and policymakers shaping an inclusive financial system.",
    icon: "landmark",
    relatedFocusAreaIds: ["fa-inclusive-livelihoods", "fa-healthcare"],
  },
  {
    id: "fa-circular-economy",
    slug: "circular-economy",
    name: "Circular Economy",
    shortDescription:
      "Waste reduction, recycling infrastructure and circular business models.",
    description:
      "Rapid urbanization and manufacturing growth have made waste management and material circularity urgent priorities for Vietnam. This focus area brings together enterprises and investors building recycling infrastructure, circular packaging and materials innovation across manufacturing and consumer sectors.",
    icon: "recycle",
    relatedFocusAreaIds: ["fa-climate-nature", "fa-agriculture", "fa-energy-transition"],
  },
  {
    id: "fa-inclusive-livelihoods",
    slug: "inclusive-livelihoods",
    name: "Inclusive Livelihoods",
    shortDescription:
      "Job creation and income growth for women, rural communities and marginalized groups.",
    description:
      "Broad-based, inclusive growth requires deliberate investment in the livelihoods of women, ethnic minorities and rural communities. This focus area covers enterprises and programs that create quality jobs, strengthen supply chains for smallholders and artisans, and expand economic opportunity outside Vietnam's major cities.",
    icon: "handshake",
    relatedFocusAreaIds: ["fa-agriculture", "fa-financial-inclusion", "fa-education-skills"],
  },
  {
    id: "fa-energy-transition",
    slug: "energy-transition",
    name: "Energy Transition",
    shortDescription:
      "Renewable energy, energy access and just transition financing.",
    description:
      "Vietnam has emerged as one of Southeast Asia's fastest-growing renewable energy markets, alongside a Just Energy Transition Partnership commitment to move away from coal. This focus area covers renewable generation, energy access, grid innovation and the blended finance structures needed to fund a just transition.",
    icon: "zap",
    relatedFocusAreaIds: ["fa-climate-nature", "fa-circular-economy"],
  },
];

export function getFocusAreaBySlug(slug: string): FocusArea | undefined {
  return focusAreas.find((f) => f.slug === slug);
}

export function getFocusAreaById(id: string): FocusArea | undefined {
  return focusAreas.find((f) => f.id === id);
}
