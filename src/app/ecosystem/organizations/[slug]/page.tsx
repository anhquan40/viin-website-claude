import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Globe, MapPin, Calendar } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Monogram } from "@/components/ui/Monogram";
import { Badge, MemberBadge } from "@/components/ui/Badge";
import { FocusAreaIcon } from "@/components/ui/FocusAreaIcon";
import { KnowledgeCard } from "@/components/cards/KnowledgeCard";
import { ActivityCard } from "@/components/cards/ActivityCard";
import { organizations } from "@/data/organizations";
import { getOrganizationDetail } from "@/lib/data";

export function generateStaticParams() {
  return organizations.map((org) => ({ slug: org.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = getOrganizationDetail(slug);
  if (!detail) return {};
  return {
    title: detail.organization.name,
    description: detail.organization.description,
  };
}

export default async function OrganizationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = getOrganizationDetail(slug);
  if (!detail) notFound();

  const { organization, location, focusAreas, relatedKnowledge, relatedActivities } = detail;

  return (
    <>
      <section className="border-b border-line bg-mist py-16 sm:py-20">
        <Container>
          <Link
            href="/ecosystem"
            className="text-sm font-medium text-ink-soft hover:text-ink"
          >
            &larr; Ecosystem
          </Link>

          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-5">
              <Monogram name={organization.name} size={64} />
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                    {organization.name}
                  </h1>
                  {organization.isMember && <MemberBadge />}
                </div>
                <p className="mt-2 text-ink-soft">{organization.type}</p>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-soft">
                  {location && (
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-4 w-4" />
                      {location.city}, {location.country}
                    </span>
                  )}
                  {organization.founded && (
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4" />
                      Founded {organization.founded}
                    </span>
                  )}
                  <a
                    href={organization.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-ink hover:underline underline-offset-4"
                  >
                    <Globe className="h-4 w-4" />
                    Visit website
                  </a>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft">
            {organization.description}
          </p>

          {focusAreas.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {focusAreas.map((fa) => (
                <Link key={fa.id} href={`/ecosystem/${fa.slug}`}>
                  <Badge tone="brand" className="gap-1.5">
                    <FocusAreaIcon icon={fa.icon} className="h-3 w-3" />
                    {fa.name}
                  </Badge>
                </Link>
              ))}
            </div>
          )}

          {organization.sdgs.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {organization.sdgs.map((sdg) => (
                <Badge key={sdg}>{sdg}</Badge>
              ))}
            </div>
          )}
        </Container>
      </section>

      {relatedKnowledge.length > 0 && (
        <section className="border-b border-line bg-white py-16 sm:py-20">
          <Container>
            <SectionHeading title="Related Knowledge" />
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedKnowledge.map((asset) => (
                <KnowledgeCard key={asset.id} asset={asset} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {relatedActivities.length > 0 && (
        <section className="bg-mist py-16 sm:py-20">
          <Container>
            <SectionHeading title="Related Community Activities" />
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedActivities.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
