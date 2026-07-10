import type { Metadata } from "next";
import {
  ArrowRight,
  Network,
  Users,
  Megaphone,
  BookMarked,
  HandCoins,
  Globe2,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Join VIIN",
  description:
    "Become part of Vietnam's impact investing ecosystem. VIIN membership connects investors, enterprises, foundations and ecosystem builders to the people, capital and knowledge shaping impact investing in Vietnam.",
};

const APPLICATION_FORM_URL = "https://forms.gle/example-viin-membership-application";

const PRIORITY_ONE = [
  "Impact Investors",
  "Foundations",
  "Development Finance Institutions",
  "Family Offices",
  "Venture Philanthropy Organizations",
];

const PRIORITY_TWO = [
  "Impact Enterprises",
  "Accelerators",
  "Universities",
  "Government",
  "Researchers",
  "Ecosystem Builders",
];

const BENEFITS = [
  {
    icon: Network,
    title: "Ecosystem visibility",
    description:
      "A profile in the VIIN directory, discoverable by focus area, alongside a VIIN Member badge that signals credibility to the ecosystem.",
  },
  {
    icon: Users,
    title: "Communities of Practice",
    description:
      "Priority access to closed-door peer groups where members exchange due diligence tools, benchmarks and lessons learned.",
  },
  {
    icon: HandCoins,
    title: "Investor-enterprise matchmaking",
    description:
      "Structured introductions at the Vietnam Impact Summit and through VIIN's ongoing ecosystem-building programs.",
  },
  {
    icon: BookMarked,
    title: "Knowledge & research",
    description:
      "Early access to VIIN's research, including the annual State of Impact Investing in Vietnam report and sector data briefs.",
  },
  {
    icon: Megaphone,
    title: "A voice in policy",
    description:
      "Direct input into VIIN's engagement with government and regulators shaping Vietnam's impact investing policy environment.",
  },
  {
    icon: Globe2,
    title: "International credibility",
    description:
      "Association with Vietnam's leading impact investing network when engaging global partners, co-investors and funders.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Submit your application",
    description:
      "Tell us about your organization, your focus areas and how you're contributing to Vietnam's impact ecosystem.",
  },
  {
    step: "02",
    title: "Meet the VIIN team",
    description:
      "We'll schedule a short conversation to understand your goals and how VIIN membership can support them.",
  },
  {
    step: "03",
    title: "Join the network",
    description:
      "Get listed in the ecosystem directory, join your first Community of Practice, and connect with fellow members.",
  },
];

export default function JoinPage() {
  return (
    <>
      <PageHero
        eyebrow="Join VIIN"
        title="Why should I join?"
        description="If you're serious about impact investing in Vietnam, VIIN is where you build the relationships, credibility and knowledge to do it well."
      >
        <div className="mt-8">
          <Button href={APPLICATION_FORM_URL} size="lg" external>
            Apply for Membership
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </PageHero>

      <section className="border-b border-line bg-white py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Who joins VIIN" title="Built for the whole ecosystem" />
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-line bg-mist p-8">
              <p className="text-sm font-semibold uppercase tracking-wide text-brand-dark">
                Priority Members
              </p>
              <ul className="mt-5 space-y-3">
                {PRIORITY_ONE.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-ink">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-mist p-8">
              <p className="text-sm font-semibold uppercase tracking-wide text-ink-soft">
                Also Welcome
              </p>
              <ul className="mt-5 space-y-3">
                {PRIORITY_TWO.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-ink">
                    <span className="h-1.5 w-1.5 rounded-full bg-ink-soft" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-mist py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Member benefits"
            title="What you get as a VIIN member"
            description="Membership is designed around what actually moves an organization's impact goals forward."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((benefit) => (
              <div key={benefit.title} className="rounded-2xl border border-line bg-white p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand-dark">
                  <benefit.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-semibold text-ink">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-white py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Getting started" title="How membership works" />
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {STEPS.map((item) => (
              <div key={item.step}>
                <span className="text-4xl font-semibold tracking-tight text-brand/30">
                  {item.step}
                </span>
                <h3 className="mt-4 font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-navy py-20 text-white sm:py-28">
        <Container className="max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Ready to become part of Vietnam&apos;s impact investing ecosystem?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/70">
            Applications are reviewed on a rolling basis. Most applicants hear back
            within two weeks.
          </p>
          <div className="mt-8 flex justify-center">
            <Button href={APPLICATION_FORM_URL} variant="inverse" size="lg" external>
              Apply for Membership
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
