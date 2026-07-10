import { Container } from "@/components/layout/Container";
import { Monogram } from "@/components/ui/Monogram";
import { getMemberOrganizations } from "@/data/organizations";

const STATS = [
  { value: "40+", label: "Leading Organizations" },
  { value: "20+", label: "Community Activities" },
  { value: "100+", label: "Knowledge Resources" },
  { value: "8", label: "Focus Areas" },
];

export function ProofSection() {
  const members = getMemberOrganizations();

  return (
    <section className="border-b border-line bg-white py-20 sm:py-24">
      <Container>
        <dl className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                {stat.value}
              </dd>
              <p className="mt-2 text-sm text-ink-soft">{stat.label}</p>
            </div>
          ))}
        </dl>

        <div className="mt-20">
          <p className="text-center text-sm font-medium text-ink-soft">
            Trusted by leading organizations across Vietnam&apos;s impact ecosystem
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4 sm:grid-cols-5 lg:grid-cols-8">
            {members.slice(0, 16).map((org) => (
              <div
                key={org.id}
                className="flex flex-col items-center gap-2 rounded-xl border border-line/70 bg-mist/40 p-3 text-center"
                title={org.name}
              >
                <Monogram name={org.name} size={36} />
                <span className="line-clamp-1 text-[11px] text-ink-soft">
                  {org.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
