import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/layout/Container";
import { KnowledgeDirectory } from "@/components/knowledge/KnowledgeDirectory";
import { knowledgeAssets } from "@/data/knowledge";

export const metadata: Metadata = {
  title: "Knowledge",
  description:
    "Reports, articles, policy updates, case studies and data insights tracking Vietnam's impact investing ecosystem.",
};

export default function KnowledgePage() {
  return (
    <>
      <PageHero
        eyebrow="Knowledge"
        title="What should I know?"
        description="VIIN's knowledge hub tracks the reports, articles, policy shifts and data shaping Vietnam's impact investing ecosystem — sourced from our members and research team."
      />

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <KnowledgeDirectory assets={knowledgeAssets} />
        </Container>
      </section>
    </>
  );
}
