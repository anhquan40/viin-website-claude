import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

const BENEFITS = [
  "Visibility across the VIIN ecosystem directory",
  "Priority access to Communities of Practice",
  "Investor and enterprise matchmaking at the Impact Summit",
  "A seat at the table shaping Vietnam's impact investing policy",
];

export function JoinCta({
  secondaryHref = "/about",
  secondaryLabel = "Learn About VIIN",
}: {
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-16 text-white sm:px-16 sm:py-20">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(14,166,114,0.7) 0%, rgba(14,166,114,0) 70%)",
            }}
          />
          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-brand">
                Join VIIN
              </p>
              <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                Become part of Vietnam&apos;s impact investing ecosystem
              </h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-white/70">
                Whether you&apos;re an investor, enterprise, foundation or ecosystem
                builder — VIIN membership connects you to the people and
                knowledge shaping impact investing in Vietnam.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/join" variant="inverse" size="lg">
                  Join VIIN
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href={secondaryHref} variant="outline-inverse" size="lg">
                  {secondaryLabel}
                </Button>
              </div>
            </div>

            <ul className="space-y-4">
              {BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/20 text-brand">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="text-white/85">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
