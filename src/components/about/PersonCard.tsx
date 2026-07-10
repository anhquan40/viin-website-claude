import { Person } from "@/types";
import { Monogram } from "@/components/ui/Monogram";
import { getOrganizationById } from "@/data/organizations";

export function PersonCard({ person }: { person: Person }) {
  const organization = person.organizationId
    ? getOrganizationById(person.organizationId)
    : undefined;

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6">
      <Monogram name={person.name} size={56} rounded="rounded-full" />
      <div>
        <h3 className="font-semibold text-ink">{person.name}</h3>
        <p className="mt-0.5 text-sm text-ink-soft">{person.role}</p>
        {organization && (
          <p className="text-sm text-ink-soft">{organization.name}</p>
        )}
      </div>
      {person.bio && (
        <p className="text-sm leading-relaxed text-ink-soft">{person.bio}</p>
      )}
    </div>
  );
}
