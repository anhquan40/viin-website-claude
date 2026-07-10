import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Users } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ActivityCard } from "@/components/cards/ActivityCard";
import {
  activities,
  getUpcomingActivities,
  getPastActivities,
} from "@/data/activities";
import { getLocationById } from "@/data/locations";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Community",
  description:
    "See what's happening across Vietnam's impact investing ecosystem — upcoming meetups, Communities of Practice, the Vietnam Impact Summit and recent community stories.",
};

export default function CommunityPage() {
  const summit = activities.find((a) => a.type === "Impact Summit" && a.isUpcoming);
  const upcoming = getUpcomingActivities().filter((a) => a.id !== summit?.id);
  const practices = activities.filter((a) => a.type === "Community of Practice");
  const recent = getPastActivities().slice(0, 6);

  return (
    <>
      <PageHero
        eyebrow="Community"
        title="What's happening?"
        description="VIIN keeps Vietnam's impact ecosystem connected — through meetups, working groups, our annual Impact Summit and the stories that show the ecosystem in motion."
      />

      {summit && (
        <section id="summit" className="border-b border-line bg-navy py-16 text-white sm:py-20">
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <Badge tone="brand" className="w-fit">
                  Flagship Event
                </Badge>
                <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                  {summit.title}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-white/70">
                  {summit.summary}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-white/70">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="h-4 w-4" />
                    {formatDate(summit.date)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" />
                    {getLocationById(summit.locationId)?.city}
                  </span>
                </div>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  {summit.registrationUrl && (
                    <Button href={summit.registrationUrl} variant="inverse" size="lg" external>
                      Register Interest
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  )}
                  <Button href={`/community/${summit.slug}`} variant="outline-inverse" size="lg">
                    Learn More
                  </Button>
                </div>
              </div>
              <div className="rounded-3xl border border-white/15 bg-white/5 p-8">
                <p className="text-sm font-medium uppercase tracking-wide text-white/50">
                  What to expect
                </p>
                <ul className="mt-4 space-y-4 text-white/80">
                  <li>400+ investors, enterprises and policymakers under one roof</li>
                  <li>Focus-area deep dives across all 8 ecosystem themes</li>
                  <li>Structured investor-enterprise matchmaking sessions</li>
                  <li>Vietnam&apos;s most connected impact investing gathering, annually</li>
                </ul>
              </div>
            </div>
          </Container>
        </section>
      )}

      <section className="border-b border-line bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Get involved"
            title="Upcoming Meetups"
            description="Join in-person and virtual sessions happening across Vietnam's impact ecosystem."
          />
          {upcoming.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {upcoming.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-sm text-ink-soft">
              No upcoming meetups scheduled right now — check back soon.
            </p>
          )}
        </Container>
      </section>

      <section className="border-b border-line bg-mist py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Working groups"
            title="Communities of Practice"
            description="Recurring, closed-door peer groups where investors and enterprises go deep on a shared theme."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {practices.map((practice) => (
              <Link
                key={practice.id}
                href={`/community/${practice.slug}`}
                className="group flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-ink/20 hover:shadow-[0_12px_32px_-16px_rgba(10,10,11,0.18)]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand-dark">
                  <Users className="h-5 w-5" />
                </span>
                <h3 className="font-semibold text-ink group-hover:underline underline-offset-4">
                  {practice.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-soft">{practice.summary}</p>
                <span className="mt-auto flex items-center gap-1 text-sm font-medium text-ink">
                  Learn more
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Community stories"
            title="Recent Community Activities"
            description="Recaps, key takeaways and photos from recent VIIN gatherings."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
