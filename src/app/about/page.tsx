import type { Metadata } from "next";
import { Compass, BookOpen, Users, Landmark, Target, Eye } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Monogram } from "@/components/ui/Monogram";
import { Badge } from "@/components/ui/Badge";
import { PersonCard } from "@/components/about/PersonCard";
import { JoinCta } from "@/components/home/JoinCta";
import { people } from "@/data/people";
import { organizations, getMemberOrganizations } from "@/data/organizations";

export const metadata: Metadata = {
  title: "About",
  description:
    "VIIN's mission, vision, delivery pathways, roadmap, leadership, members and partners — why VIIN exists and who is building it.",
};

const PATHWAYS = [
  {
    icon: Compass,
    title: "Ecosystem Intelligence",
    description:
      "Mapping and showcasing the investors, enterprises and institutions that make up Vietnam's impact economy — organized by focus area, not siloed by stakeholder type.",
  },
  {
    icon: BookOpen,
    title: "Knowledge & Insights",
    description:
      "Publishing research, data and case studies that raise the quality bar for impact investing practice across Vietnam.",
  },
  {
    icon: Users,
    title: "Community & Convening",
    description:
      "Running Communities of Practice, meetups and the annual Vietnam Impact Summit that connect people who would otherwise never meet.",
  },
  {
    icon: Landmark,
    title: "Policy & Market Development",
    description:
      "Engaging government, regulators and institutional partners to build the enabling infrastructure impact investing needs to scale.",
  },
];

const ROADMAP = [
  {
    year: "2019",
    title: "VIIN founded",
    description:
      "A small working group of impact investors and enterprise founders begins meeting informally in Hanoi and Ho Chi Minh City.",
  },
  {
    year: "2021",
    title: "First Communities of Practice",
    description:
      "VIIN launches its first recurring peer-learning groups and publishes its inaugural ecosystem knowledge briefs.",
  },
  {
    year: "2023",
    title: "First Vietnam Impact Summit",
    description:
      "VIIN convenes the ecosystem's first flagship summit, bringing investors, enterprises and government together under one roof.",
  },
  {
    year: "2025",
    title: "40+ member organizations",
    description:
      "VIIN's membership grows to represent every major stakeholder group across Vietnam's impact investing ecosystem.",
  },
  {
    year: "2026",
    title: "Digital ecosystem platform",
    description:
      "VIIN launches its digital home — mapping the ecosystem by focus area and opening the knowledge hub to the public.",
  },
];

export default function AboutPage() {
  const leadership = people.filter((p) => p.role.includes("VIIN"));
  const members = getMemberOrganizations();
  const partners = organizations.filter((o) => !o.isMember);

  return (
    <>
      <PageHero
        eyebrow="About VIIN"
        title="Why does VIIN exist?"
        description="VIIN does not exist to represent one stakeholder. It exists to connect the entire ecosystem — investors, enterprises, foundations, universities, ecosystem builders and government — around a shared goal: accelerating impact investing in Vietnam."
      />

      <section className="border-b border-line bg-white py-16 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div className="rounded-2xl border border-line bg-mist p-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand-dark">
                <Target className="h-5 w-5" />
              </span>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight text-ink">Mission</h2>
              <p className="mt-3 text-lg leading-relaxed text-ink-soft">
                To bring together investors, enterprises, foundations, universities,
                ecosystem builders and government to strengthen Vietnam&apos;s impact
                investing ecosystem.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-mist p-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand-dark">
                <Eye className="h-5 w-5" />
              </span>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight text-ink">Vision</h2>
              <p className="mt-3 text-lg leading-relaxed text-ink-soft">
                A Vietnam where impact investing is a mainstream, trusted path to
                capital — and VIIN is the first place anyone comes to understand and
                engage with the ecosystem making that possible.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-mist py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="How VIIN delivers"
            title="Four Delivery Pathways"
            description="Everything VIIN does falls into one of four pathways that reinforce each other."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PATHWAYS.map((pathway) => (
              <div key={pathway.title} className="rounded-2xl border border-line bg-white p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand-dark">
                  <pathway.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-semibold text-ink">{pathway.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {pathway.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-white py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Our journey" title="Roadmap" />
          <div className="mt-12 space-y-0">
            {ROADMAP.map((item, i) => (
              <div key={item.year} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white">
                    {item.year.slice(2)}
                  </span>
                  {i < ROADMAP.length - 1 && (
                    <span className="mt-1 w-px flex-1 bg-line" />
                  )}
                </div>
                <div className="pb-10">
                  <p className="text-sm font-medium text-ink-soft">{item.year}</p>
                  <h3 className="mt-1 text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 max-w-xl text-ink-soft">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-mist py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Who runs VIIN" title="Leadership" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((person) => (
              <PersonCard key={person.id} person={person} />
            ))}
          </div>
        </Container>
      </section>

      <section id="members" className="border-b border-line bg-white py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="The ecosystem's core"
            title="Members"
            description="VIIN members shape our programs, gain visibility across the ecosystem directory, and get priority access to Communities of Practice."
          />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {members.map((org) => (
              <div
                key={org.id}
                className="flex items-center gap-3 rounded-xl border border-line bg-white p-4"
              >
                <Monogram name={org.name} size={36} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">{org.name}</p>
                  <p className="text-xs text-ink-soft">{org.type}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="partners" className="bg-mist py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Beyond membership"
            title="Partners"
            description="Institutions collaborating with VIIN on research, programs and ecosystem infrastructure."
          />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {partners.map((org) => (
              <div
                key={org.id}
                className="flex items-center gap-3 rounded-xl border border-line bg-white p-4"
              >
                <Monogram name={org.name} size={36} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">{org.name}</p>
                  <Badge className="mt-1">{org.type}</Badge>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <JoinCta secondaryHref="/ecosystem" secondaryLabel="Explore the Ecosystem" />
    </>
  );
}
