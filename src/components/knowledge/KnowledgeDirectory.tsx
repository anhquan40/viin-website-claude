"use client";

import { useMemo, useState } from "react";
import { KnowledgeAsset, KnowledgeType } from "@/types";
import { KnowledgeCard } from "@/components/cards/KnowledgeCard";
import { cn } from "@/lib/utils";

const TYPES: KnowledgeType[] = [
  "Article",
  "Report",
  "Newsletter",
  "Policy Update",
  "Event Recap",
  "Case Study",
  "Data & Insights",
];

export function KnowledgeDirectory({ assets }: { assets: KnowledgeAsset[] }) {
  const [activeType, setActiveType] = useState<KnowledgeType | "All">("All");

  const filtered = useMemo(() => {
    const list =
      activeType === "All" ? assets : assets.filter((a) => a.type === activeType);
    return [...list].sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  }, [assets, activeType]);

  return (
    <div>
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

      <p className="mt-6 text-sm text-ink-soft">
        {filtered.length} resource{filtered.length === 1 ? "" : "s"}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((asset) => (
            <KnowledgeCard key={asset.id} asset={asset} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-line py-16 text-center text-sm text-ink-soft">
          No knowledge resources in this category yet.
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
