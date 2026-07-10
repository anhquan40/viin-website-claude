import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FocusArea } from "@/types";
import { FocusAreaIcon } from "@/components/ui/FocusAreaIcon";
import { getOrganizationsByFocusArea } from "@/data/organizations";

export function FocusAreaCard({ focusArea }: { focusArea: FocusArea }) {
  const orgCount = getOrganizationsByFocusArea(focusArea.id).length;

  return (
    <Link
      href={`/ecosystem/${focusArea.slug}`}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-white p-7 transition-all hover:-translate-y-0.5 hover:border-ink/20 hover:shadow-[0_12px_32px_-16px_rgba(10,10,11,0.18)]"
    >
      <div>
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand-dark">
          <FocusAreaIcon icon={focusArea.icon} />
        </div>
        <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">
          {focusArea.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          {focusArea.shortDescription}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between text-sm">
        <span className="text-ink-soft">{orgCount} organizations</span>
        <span className="flex items-center gap-1 font-medium text-ink opacity-0 transition-opacity group-hover:opacity-100">
          Explore
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
