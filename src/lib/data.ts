/**
 * Cross-entity query helpers.
 *
 * These functions compose the per-entity data modules (src/data/*) into the
 * shapes the UI needs — e.g. "everything related to a focus area". Keeping
 * this composition in one place means a future CMS integration only needs
 * to swap out the per-entity fetchers, not the pages that consume them.
 */
import { focusAreas, getFocusAreaById } from "@/data/focusAreas";
import {
  organizations,
  getOrganizationsByFocusArea,
} from "@/data/organizations";
import { getKnowledgeByFocusArea, knowledgeAssets } from "@/data/knowledge";
import { getActivitiesByFocusArea, activities, getActivityById } from "@/data/activities";
import { getLocationById } from "@/data/locations";
import { getOrganizationById } from "@/data/organizations";
import type { FocusArea, Organization, KnowledgeAsset, CommunityActivity } from "@/types";

export interface FocusAreaDetail {
  focusArea: FocusArea;
  organizations: Organization[];
  knowledge: KnowledgeAsset[];
  activities: CommunityActivity[];
  relatedFocusAreas: FocusArea[];
}

export function getFocusAreaDetail(slug: string): FocusAreaDetail | undefined {
  const focusArea = focusAreas.find((f) => f.slug === slug);
  if (!focusArea) return undefined;

  return {
    focusArea,
    organizations: getOrganizationsByFocusArea(focusArea.id),
    knowledge: getKnowledgeByFocusArea(focusArea.id),
    activities: getActivitiesByFocusArea(focusArea.id),
    relatedFocusAreas: focusArea.relatedFocusAreaIds
      .map((id) => getFocusAreaById(id))
      .filter((f): f is FocusArea => Boolean(f)),
  };
}

export interface OrganizationDetail {
  organization: Organization;
  location: ReturnType<typeof getLocationById>;
  focusAreas: FocusArea[];
  relatedKnowledge: KnowledgeAsset[];
  relatedActivities: CommunityActivity[];
}

export function getOrganizationDetail(slug: string): OrganizationDetail | undefined {
  const organization = organizations.find((o) => o.slug === slug);
  if (!organization) return undefined;

  return {
    organization,
    location: getLocationById(organization.locationId),
    focusAreas: organization.focusAreaIds
      .map((id) => getFocusAreaById(id))
      .filter((f): f is FocusArea => Boolean(f)),
    relatedKnowledge: knowledgeAssets.filter((k) =>
      k.organizationIds.includes(organization.id)
    ),
    relatedActivities: activities.filter((a) =>
      a.organizationIds.includes(organization.id)
    ),
  };
}

export interface KnowledgeDetail {
  asset: KnowledgeAsset;
  organizations: Organization[];
  focusAreas: FocusArea[];
  activities: CommunityActivity[];
}

export function getKnowledgeDetail(slug: string): KnowledgeDetail | undefined {
  const asset = knowledgeAssets.find((k) => k.slug === slug);
  if (!asset) return undefined;

  return {
    asset,
    organizations: asset.organizationIds
      .map((id) => getOrganizationById(id))
      .filter((o): o is Organization => Boolean(o)),
    focusAreas: asset.focusAreaIds
      .map((id) => getFocusAreaById(id))
      .filter((f): f is FocusArea => Boolean(f)),
    activities: asset.activityIds
      .map((id) => getActivityById(id))
      .filter((a): a is CommunityActivity => Boolean(a)),
  };
}

export interface ActivityDetail {
  activity: CommunityActivity;
  organizations: Organization[];
  focusAreas: FocusArea[];
  knowledge: KnowledgeAsset[];
  location: ReturnType<typeof getLocationById>;
}

export function getActivityDetail(slug: string): ActivityDetail | undefined {
  const activity = activities.find((a) => a.slug === slug);
  if (!activity) return undefined;

  return {
    activity,
    organizations: activity.organizationIds
      .map((id) => getOrganizationById(id))
      .filter((o): o is Organization => Boolean(o)),
    focusAreas: activity.focusAreaIds
      .map((id) => getFocusAreaById(id))
      .filter((f): f is FocusArea => Boolean(f)),
    knowledge: activity.knowledgeIds
      .map((id) => knowledgeAssets.find((k) => k.id === id))
      .filter((k): k is KnowledgeAsset => Boolean(k)),
    location: getLocationById(activity.locationId),
  };
}

export interface EcosystemStats {
  organizationCount: number;
  activityCount: number;
  knowledgeCount: number;
  focusAreaCount: number;
}

export function getEcosystemStats(): EcosystemStats {
  return {
    organizationCount: organizations.length,
    activityCount: activities.length,
    knowledgeCount: knowledgeAssets.length,
    focusAreaCount: focusAreas.length,
  };
}
