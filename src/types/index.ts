/**
 * Core data model for the VIIN platform.
 *
 * These types are intentionally shaped so that a future CMS (Contentful,
 * Sanity, Strapi) can slot in behind the same interfaces without changing
 * any consuming component. Entities reference each other by `id`/`slug`
 * rather than nesting full objects, mirroring how a headless CMS would
 * model relationships.
 */

export type OrganizationType =
  | "Investor"
  | "Impact Enterprise"
  | "Foundation"
  | "University"
  | "Government"
  | "Accelerator"
  | "Ecosystem Builder"
  | "Service Provider";

export type KnowledgeType =
  | "Article"
  | "Report"
  | "Newsletter"
  | "Policy Update"
  | "Event Recap"
  | "Case Study"
  | "Data & Insights";

export type SDG =
  | "No Poverty"
  | "Zero Hunger"
  | "Good Health and Well-being"
  | "Quality Education"
  | "Gender Equality"
  | "Clean Water and Sanitation"
  | "Affordable and Clean Energy"
  | "Decent Work and Economic Growth"
  | "Industry, Innovation and Infrastructure"
  | "Reduced Inequalities"
  | "Sustainable Cities and Communities"
  | "Responsible Consumption and Production"
  | "Climate Action"
  | "Life Below Water"
  | "Life on Land"
  | "Peace, Justice and Strong Institutions"
  | "Partnerships for the Goals";

export interface Location {
  id: string;
  city: string;
  region?: string;
  country: string;
}

export interface Person {
  id: string;
  slug: string;
  name: string;
  role: string;
  organizationId?: string;
  bio?: string;
  photo?: string;
  linkedin?: string;
}

export interface FocusArea {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  icon: string;
  relatedFocusAreaIds: string[];
}

export interface Organization {
  id: string;
  slug: string;
  name: string;
  type: OrganizationType;
  logo: string;
  description: string;
  website: string;
  locationId: string;
  focusAreaIds: string[];
  sdgs: SDG[];
  isMember: boolean;
  founded?: string;
}

export interface KnowledgeAsset {
  id: string;
  slug: string;
  type: KnowledgeType;
  title: string;
  summary: string;
  body: string;
  coverImage: string;
  publishedAt: string;
  author?: string;
  organizationIds: string[];
  focusAreaIds: string[];
  activityIds: string[];
  downloadUrl?: string;
  readingTime?: string;
}

export type ActivityType =
  | "Meetup"
  | "Community of Practice"
  | "Impact Summit"
  | "Workshop"
  | "Webinar";

export interface CommunityActivity {
  id: string;
  slug: string;
  type: ActivityType;
  title: string;
  summary: string;
  description: string;
  date: string;
  isUpcoming: boolean;
  locationId: string;
  coverImage: string;
  photos: string[];
  keyTakeaways: string[];
  registrationUrl?: string;
  organizationIds: string[];
  focusAreaIds: string[];
  knowledgeIds: string[];
}
