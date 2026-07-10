import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, MapPin, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { OrganizationCard } from "@/components/cards/OrganizationCard";
import { KnowledgeCard } from "@/components/cards/KnowledgeCard";
import { activities } from "@/data/activities";
import { getActivityDetail } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return activities.map((activity) => ({ slug: activity.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = getActivityDetail(slug);
  if (!detail) return {};
  return {
    title: detail.activity.title,
    description: detail.activity.summary,
  };
}

export default async function ActivityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = getActivityDetail(slug);
  if (!detail) notFound();

  const { activity, organizations, focusAreas, knowledge, location } = detail;

  return (
    <>
      <section className="border-b border-line bg-mist py-16 sm:py-20">
        <Container className="max-w-3xl">
          <Link href="/community" className="text-sm font-medium text-ink-soft hover:text-ink">
            &larr; Community
          </Link>

          <div className="mt-5">
            <Badge tone={activity.isUpcoming ? "brand" : "default"}>
              {activity.type}
            </Badge>
          </div>

          <h1 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {activity.title}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-ink-soft">{activity.summary}</p>

          <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-ink-soft">
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" />
              {formatDate(activity.date)}
            </span>
            {location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {location.city}, {location.country}
              </span>
            )}
          </div>

          {activity.isUpcoming && activity.registrationUrl && (
            <Button href={activity.registrationUrl} className="mt-8" external>
              Register
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}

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
          <p className="text-lg leading-relaxed text-ink-soft">{activity.description}</p>
        </Container>
      </section>

      {activity.keyTakeaways.length > 0 && (
        <section className="border-b border-line bg-mist py-16 sm:py-20">
          <Container className="max-w-3xl">
            <SectionHeading title="Key Takeaways" />
            <ul className="mt-8 space-y-4">
              {activity.keyTakeaways.map((takeaway, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                  <span className="text-ink-soft">{takeaway}</span>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {activity.photos.length > 0 && (
        <section className="border-b border-line bg-white py-16 sm:py-20">
          <Container>
            <SectionHeading title="Photos" />
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {activity.photos.map((_, i) => (
                <PhotoPlaceholder key={i} index={i} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {organizations.length > 0 && (
        <section className="border-b border-line bg-mist py-16 sm:py-20">
          <Container>
            <SectionHeading title="Participating Organizations" />
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {organizations.map((org) => (
                <OrganizationCard key={org.id} organization={org} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {knowledge.length > 0 && (
        <section className="bg-white py-16 sm:py-20">
          <Container>
            <SectionHeading title="Related Knowledge" />
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {knowledge.map((asset) => (
                <KnowledgeCard key={asset.id} asset={asset} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
