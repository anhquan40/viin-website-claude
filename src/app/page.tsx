import { Hero } from "@/components/home/Hero";
import { ProofSection } from "@/components/home/ProofSection";
import { FocusAreaHighlight } from "@/components/home/FocusAreaHighlight";
import { LatestKnowledge } from "@/components/home/LatestKnowledge";
import { CommunityPreview } from "@/components/home/CommunityPreview";
import { JoinCta } from "@/components/home/JoinCta";

export default function Home() {
  return (
    <>
      <Hero />
      <ProofSection />
      <FocusAreaHighlight />
      <LatestKnowledge />
      <CommunityPreview />
      <JoinCta />
    </>
  );
}
