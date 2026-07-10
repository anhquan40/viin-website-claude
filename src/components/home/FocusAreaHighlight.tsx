import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FocusAreaCard } from "@/components/cards/FocusAreaCard";
import { Button } from "@/components/ui/Button";
import { focusAreas } from "@/data/focusAreas";

const FEATURED_SLUGS = ["sustainable-agriculture", "healthcare", "energy-transition"];

export function FocusAreaHighlight() {
  const featured = FEATURED_SLUGS.map((slug) =>
    focusAreas.find((f) => f.slug === slug)
  ).filter(Boolean);

  return (
    <section className="border-b border-line bg-mist py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Ecosystem"
            title="Explore by Focus Area"
            description="Discover the organizations, knowledge and community activity shaping each corner of Vietnam's impact ecosystem."
          />
          <Button href="/ecosystem" variant="secondary" className="hidden sm:inline-flex">
            View all focus areas
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((fa) => (
            <FocusAreaCard key={fa!.id} focusArea={fa!} />
          ))}
        </div>

        <Button href="/ecosystem" variant="secondary" className="mt-8 flex sm:hidden">
          View all focus areas
          <ArrowRight className="h-4 w-4" />
        </Button>
      </Container>
    </section>
  );
}
