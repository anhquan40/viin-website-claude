import type { MetadataRoute } from "next";
import { focusAreas } from "@/data/focusAreas";
import { organizations } from "@/data/organizations";
import { knowledgeAssets } from "@/data/knowledge";
import { activities } from "@/data/activities";

const siteUrl = "https://viin.example.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/ecosystem",
    "/knowledge",
    "/community",
    "/join",
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
  }));

  const focusAreaRoutes = focusAreas.map((fa) => ({
    url: `${siteUrl}/ecosystem/${fa.slug}`,
    lastModified: new Date(),
  }));

  const organizationRoutes = organizations.map((org) => ({
    url: `${siteUrl}/ecosystem/organizations/${org.slug}`,
    lastModified: new Date(),
  }));

  const knowledgeRoutes = knowledgeAssets.map((asset) => ({
    url: `${siteUrl}/knowledge/${asset.slug}`,
    lastModified: new Date(asset.publishedAt),
  }));

  const activityRoutes = activities.map((activity) => ({
    url: `${siteUrl}/community/${activity.slug}`,
    lastModified: new Date(activity.date),
  }));

  return [
    ...staticRoutes,
    ...focusAreaRoutes,
    ...organizationRoutes,
    ...knowledgeRoutes,
    ...activityRoutes,
  ];
}
