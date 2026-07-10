import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Organization } from "@/types";
import { Monogram } from "@/components/ui/Monogram";
import { Badge, MemberBadge } from "@/components/ui/Badge";
import { getLocationById } from "@/data/locations";
import { getFocusAreaById } from "@/data/focusAreas";

export function OrganizationCard({ organization }: { organization: Organization }) {
  const location = getLocationById(organization.locationId);
  const focusAreas = organization.focusAreaIds
    .map((id) => getFocusAreaById(id))
    .filter(Boolean);

  return (
    <Link
      href={`/ecosystem/organizations/${organization.slug}`}
      className="group flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-ink/20 hover:shadow-[0_12px_32px_-16px_rgba(10,10,11,0.18)]"
    >
      <div className="flex items-start justify-between gap-3">
        <Monogram name={organization.name} />
        {organization.isMember && <MemberBadge />}
      </div>

      <div>
        <div className="flex items-center gap-1.5">
          <h3 className="font-semibold text-ink group-hover:underline underline-offset-4">
            {organization.name}
          </h3>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ink-soft opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
        <p className="mt-1 text-sm text-ink-soft">
          {organization.type}
          {location ? ` · ${location.city}` : ""}
        </p>
      </div>

      <p className="line-clamp-3 text-sm leading-relaxed text-ink-soft">
        {organization.description}
      </p>

      {focusAreas.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
          {focusAreas.slice(0, 2).map((fa) => (
            <Badge key={fa!.id}>{fa!.name}</Badge>
          ))}
        </div>
      )}
    </Link>
  );
}
