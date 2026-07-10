import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Download } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { OrganizationCard } from "@/components/cards/OrganizationCard";
import { ActivityCard } from "@/components/cards/ActivityCard";
import { knowledgeAssets } from "@/data/knowledge";
import { getKnowledgeDetail } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return knowledgeAssets.map((asset) => ({ slug: asset.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = getKnowledgeDetail(slug);
  if (!detail) return {};
  return {
    title: detail.asset.title,
    description: detail.asset.summary,
  };
}

export default async function KnowledgeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = getKnowledgeDetail(slug);
  if (!detail) notFound();

  const { asset, organizations, focusAreas, activities } = detail;
  const paragraphs = asset.body.split("\n\n");

  return (
    <>
      <section className="border-b border-line bg-mist py-16 sm:py-20">
        <Container className="max-w-3xl">
          <Link href="/knowledge" className="text-sm font-medium text-ink-soft hover:text-ink">
            &larr; Knowledge
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Badge tone="brand">{asset.type}</Badge>
            <span className="text-sm text-ink-soft">{formatDate(asset.publishedAt)}</span>
            {asset.readingTime && (
              <span className="text-sm text-ink-soft">· {asset.readingTime}</span>
            )}
          </div>

          <h1 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {asset.title}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-ink-soft">{asset.summary}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            {asset.author && (
              <span className="text-sm text-ink-soft">By {asset.author}</span>
            )}
            {asset.downloadUrl && (
              <Button href={asset.downloadUrl} variant="secondary" size="sm" external>
                <Download className="h-3.5 w-3.5" />
                Download PDF
              </Button>
            )}
          </div>

          {focusAreas.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {focusAreas.map((fa) => (
                <Link key={fa.id} href={`/ecosystem/${fa.slug}`}>
                  <Badge>{fa.name}</Badge>
                </Link>
              ))}
            </div>
          )}
        </Container>
      </section>

      <section className="border-b border-line bg-white py-16 sm:py-20">
        <Container className="max-w-3xl">
          <div className="prose-content space-y-5">
            {paragraphs.map((paragraph, i) => (
              <p key={i} className="text-lg leading-relaxed text-ink-soft">
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </section>

      {organizations.length > 0 && (
        <section className="border-b border-line bg-mist py-16 sm:py-20">
          <Container>
            <SectionHeading title="Related Organizations" />
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {organizations.map((org) => (
                <OrganizationCard key={org.id} organization={org} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {activities.length > 0 && (
        <section className="bg-white py-16 sm:py-20">
          <Container>
            <SectionHeading title="Related Community Activities" />
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {activities.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
