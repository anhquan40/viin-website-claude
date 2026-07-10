import Link from "next/link";
import { KnowledgeAsset } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { formatDateShort, cn } from "@/lib/utils";

export function KnowledgeCard({
  asset,
  featured = false,
}: {
  asset: KnowledgeAsset;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/knowledge/${asset.slug}`}
      className={cn(
        "group flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-ink/20 hover:shadow-[0_12px_32px_-16px_rgba(10,10,11,0.18)]",
        featured && "sm:p-7"
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <Badge tone="brand">{asset.type}</Badge>
        {asset.readingTime && (
          <span className="text-xs text-ink-soft">{asset.readingTime}</span>
        )}
      </div>

      <h3
        className={cn(
          "font-semibold tracking-tight text-ink group-hover:underline underline-offset-4",
          featured ? "text-xl" : "text-lg"
        )}
      >
        {asset.title}
      </h3>

      <p className="line-clamp-3 text-sm leading-relaxed text-ink-soft">
        {asset.summary}
      </p>

      <div className="mt-auto flex items-center justify-between pt-2 text-xs text-ink-soft">
        <span>{formatDateShort(asset.publishedAt)}</span>
        {asset.author && <span>{asset.author}</span>}
      </div>
    </Link>
  );
}
