import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FocusAreaIcon } from "@/components/ui/FocusAreaIcon";
import { OrganizationCard } from "@/components/cards/OrganizationCard";
import { KnowledgeCard } from "@/components/cards/KnowledgeCard";
import { ActivityCard } from "@/components/cards/ActivityCard";
import { Button } from "@/components/ui/Button";
import { focusAreas } from "@/data/focusAreas";
import { getFocusAreaDetail } from "@/lib/data";

export function generateStaticParams() {
  return focusAreas.map((fa) => ({ slug: fa.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = getFocusAreaDetail(slug);
  if (!detail) return {};
  return {
    title: detail.focusArea.name,
    description: detail.focusArea.shortDescription,
  };
}

export default async function FocusAreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = getFocusAreaDetail(slug);
  if (!detail) notFound();

  const { focusArea, organizations, knowledge, activities, relatedFocusAreas } = detail;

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
          <div className="mt-5 flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand-dark">
              <FocusAreaIcon icon={focusArea.icon} className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                {focusArea.name}
              </h1>
              <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">
                {focusArea.description}
              </p>
            </div>
          </div>

          <dl className="mt-10 flex flex-wrap gap-8 border-t border-line pt-6">
            <div>
              <dt className="text-xs uppercase tracking-wide text-ink-soft">Organizations</dt>
              <dd className="mt-1 text-2xl font-semibold text-ink">{organizations.length}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-ink-soft">Knowledge</dt>
              <dd className="mt-1 text-2xl font-semibold text-ink">{knowledge.length}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-ink-soft">Activities</dt>
              <dd className="mt-1 text-2xl font-semibold text-ink">{activities.length}</dd>
            </div>
          </dl>
        </Container>
      </section>

      <section className="border-b border-line bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading title="Organizations" />
          {organizations.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {organizations.map((org) => (
                <OrganizationCard key={org.id} organization={org} />
              ))}
            </div>
          ) : (
            <EmptyState label="organizations" />
          )}
        </Container>
      </section>

      <section className="border-b border-line bg-mist py-16 sm:py-20">
        <Container>
          <SectionHeading title="Knowledge" />
          {knowledge.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {knowledge.map((asset) => (
                <KnowledgeCard key={asset.id} asset={asset} />
              ))}
            </div>
          ) : (
            <EmptyState label="knowledge resources" />
          )}
        </Container>
      </section>

      <section className="border-b border-line bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading title="Community Activities" />
          {activities.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {activities.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </div>
          ) : (
            <EmptyState label="community activities" />
          )}
        </Container>
      </section>

      {relatedFocusAreas.length > 0 && (
        <section className="bg-mist py-16 sm:py-20">
          <Container>
            <SectionHeading title="Related Focus Areas" />
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {relatedFocusAreas.map((fa) => (
                <Link
                  key={fa.id}
                  href={`/ecosystem/${fa.slug}`}
                  className="group flex items-center justify-between rounded-2xl border border-line bg-white p-5 transition-colors hover:border-ink/20"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand-dark">
                      <FocusAreaIcon icon={fa.icon} className="h-4 w-4" />
                    </div>
                    <span className="font-medium text-ink">{fa.name}</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-ink-soft transition-transform group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
            <Button href="/ecosystem" variant="secondary" className="mt-10">
              View all focus areas
            </Button>
          </Container>
        </section>
      )}
    </>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="mt-8 rounded-2xl border border-dashed border-line py-16 text-center text-sm text-ink-soft">
      No {label} yet for this focus area.
    </div>
  );
}
