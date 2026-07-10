import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Users } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { getUpcomingActivities, getPastActivities, activities } from "@/data/activities";
import { getLocationById } from "@/data/locations";
import { formatDate } from "@/lib/utils";

export function CommunityPreview() {
  const upcoming = getUpcomingActivities()[0];
  const recent = getPastActivities()[0];
  const practices = activities
    .filter((a) => a.type === "Community of Practice")
    .slice(0, 3);

  return (
    <section className="border-b border-line bg-navy py-20 text-white sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Community"
            title="What's Happening"
            description="VIIN keeps the ecosystem connected through meetups, working groups and our annual Impact Summit."
            tone="light"
          />
          <Button href="/community" variant="outline-inverse" className="hidden sm:inline-flex">
            Visit Community
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {upcoming && (
            <Link
              href={`/community/${upcoming.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-white/5 p-6 transition-colors hover:border-white/30"
            >
              <div>
                <Badge tone="brand" className="w-fit">
                  Upcoming
                </Badge>
                <h3 className="mt-4 font-semibold group-hover:underline underline-offset-4">
                  {upcoming.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-white/70">
                  {upcoming.summary}
                </p>
              </div>
              <div className="mt-6 space-y-1.5 text-xs text-white/60">
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {formatDate(upcoming.date)}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  {getLocationById(upcoming.locationId)?.city}
                </span>
              </div>
            </Link>
          )}

          {recent && (
            <Link
              href={`/community/${recent.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-white/5 p-6 transition-colors hover:border-white/30"
            >
              <div>
                <Badge className="w-fit bg-white/10 text-white/80">Recent Activity</Badge>
                <h3 className="mt-4 font-semibold group-hover:underline underline-offset-4">
                  {recent.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-white/70">
                  {recent.summary}
                </p>
              </div>
              <div className="mt-6 text-xs text-white/60">
                {formatDate(recent.date)}
              </div>
            </Link>
          )}

          <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/5 p-6">
            <div>
              <Badge className="w-fit bg-white/10 text-white/80">
                <Users className="h-3 w-3" />
                Communities of Practice
              </Badge>
              <ul className="mt-4 space-y-3">
                {practices.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/community/${p.slug}`}
                      className="text-sm text-white/80 hover:text-white hover:underline underline-offset-4"
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/community"
              className="mt-6 flex items-center gap-1 text-xs font-medium text-white/70 hover:text-white"
            >
              See all Communities of Practice
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <Button href="/community" variant="outline-inverse" className="mt-8 flex sm:hidden">
          Visit Community
          <ArrowRight className="h-4 w-4" />
        </Button>
      </Container>
    </section>
  );
}
