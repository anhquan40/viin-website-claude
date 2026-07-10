import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-white py-28 sm:py-36">
      <Container className="max-w-xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-dark">
          404
        </p>
        <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          It may have moved, or the link might be out of date. Try exploring the
          ecosystem instead.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/ecosystem" size="lg">
            Explore the Ecosystem
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button href="/" variant="secondary" size="lg">
            Back to Home
          </Button>
        </div>
      </Container>
    </section>
  );
}
