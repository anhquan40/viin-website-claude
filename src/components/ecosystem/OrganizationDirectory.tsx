"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Organization, OrganizationType } from "@/types";
import { OrganizationCard } from "@/components/cards/OrganizationCard";
import { cn } from "@/lib/utils";

const TYPES: OrganizationType[] = [
  "Investor",
  "Impact Enterprise",
  "Foundation",
  "University",
  "Government",
  "Accelerator",
  "Ecosystem Builder",
  "Service Provider",
];

export function OrganizationDirectory({
  organizations,
}: {
  organizations: Organization[];
}) {
  const [activeType, setActiveType] = useState<OrganizationType | "All">("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return organizations.filter((org) => {
      const matchesType = activeType === "All" || org.type === activeType;
      const matchesQuery =
        query.trim().length === 0 ||
        org.name.toLowerCase().includes(query.trim().toLowerCase());
      return matchesType && matchesQuery;
    });
  }, [organizations, activeType, query]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          <FilterChip
            label="All"
            active={activeType === "All"}
            onClick={() => setActiveType("All")}
          />
          {TYPES.map((type) => (
            <FilterChip
              key={type}
              label={type}
              active={activeType === type}
              onClick={() => setActiveType(type)}
            />
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search organizations"
            className="w-full rounded-full border border-line bg-white py-2.5 pl-9 pr-4 text-sm text-ink placeholder:text-ink-soft focus:border-ink/30 focus:outline-none"
          />
        </div>
      </div>

      <p className="mt-6 text-sm text-ink-soft">
        {filtered.length} organization{filtered.length === 1 ? "" : "s"}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((org) => (
            <OrganizationCard key={org.id} organization={org} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-line py-16 text-center text-sm text-ink-soft">
          No organizations match your filters yet.
        </div>
      )}
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
        active
          ? "border-ink bg-ink text-white"
          : "border-line bg-white text-ink-soft hover:border-ink/30 hover:text-ink"
      )}
    >
      {label}
    </button>
  );
}
