import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { KnowledgeCard } from "@/components/cards/KnowledgeCard";
import { Button } from "@/components/ui/Button";
import { getLatestKnowledge } from "@/data/knowledge";

export function LatestKnowledge() {
  const latest = getLatestKnowledge(3);

  return (
    <section className="border-b border-line bg-white py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Knowledge"
            title="Latest Knowledge"
            description="Reports, articles and data insights tracking Vietnam's impact investing ecosystem."
          />
          <Button href="/knowledge" variant="secondary" className="hidden sm:inline-flex">
            Browse all knowledge
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((asset) => (
            <KnowledgeCard key={asset.id} asset={asset} featured />
          ))}
        </div>

        <Button href="/knowledge" variant="secondary" className="mt-8 flex sm:hidden">
          Browse all knowledge
          <ArrowRight className="h-4 w-4" />
        </Button>
      </Container>
    </section>
  );
}
