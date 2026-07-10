import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent)]" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(14,166,114,0.55) 0%, rgba(14,166,114,0) 70%)",
        }}
      />

      <Container className="relative flex flex-col items-center py-28 text-center sm:py-36">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-white/80">
          <span className="flex h-1.5 w-1.5 rounded-full bg-brand" />
          Connecting Vietnam&apos;s impact ecosystem
        </div>

        <h1 className="mt-8 max-w-4xl text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
          Vietnam&apos;s Impact Investing Ecosystem
        </h1>

        <p className="mt-6 max-w-2xl text-balance text-lg leading-relaxed text-white/70 sm:text-xl">
          Connecting investors, enterprises, ecosystem builders, foundations and
          policymakers to accelerate impact investing in Vietnam.
        </p>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <Button href="/ecosystem" variant="inverse" size="lg">
            Explore the Ecosystem
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button href="/join" variant="outline-inverse" size="lg">
            Join VIIN
          </Button>
        </div>
      </Container>
    </section>
  );
}
