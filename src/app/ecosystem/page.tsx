import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FocusAreaCard } from "@/components/cards/FocusAreaCard";
import { OrganizationDirectory } from "@/components/ecosystem/OrganizationDirectory";
import { focusAreas } from "@/data/focusAreas";
import { organizations } from "@/data/organizations";

export const metadata: Metadata = {
  title: "Ecosystem",
  description:
    "Explore the organizations, investors, enterprises and institutions shaping Vietnam's impact investing ecosystem — by focus area or across the full directory.",
};

export default function EcosystemPage() {
  return (
    <>
      <PageHero
        eyebrow="Ecosystem"
        title="Who is shaping Vietnam's impact ecosystem?"
        description="VIIN maps the investors, enterprises, foundations, universities and institutions building Vietnam's impact economy — organized around the focus areas where change is happening."
      />

      <section className="border-b border-line bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Browse by theme"
            title="Focus Areas"
            description="Every organization, knowledge asset and activity in the ecosystem is mapped to one or more focus areas."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {focusAreas.map((fa) => (
              <FocusAreaCard key={fa.id} focusArea={fa} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Full directory"
            title="All Organizations"
            description="Organizations do not need to be VIIN members to appear here. Members are marked with a VIIN Member badge."
          />
          <div className="mt-10">
            <OrganizationDirectory organizations={organizations} />
          </div>
        </Container>
      </section>
    </>
  );
}
