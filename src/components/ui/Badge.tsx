import { cn } from "@/lib/utils";
import { BadgeCheck } from "lucide-react";

export function Badge({
  children,
  className,
  tone = "default",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "default" | "brand" | "outline";
}) {
  const toneStyles = {
    default: "bg-mist text-ink-soft",
    brand: "bg-brand-soft text-brand-dark",
    outline: "border border-line text-ink-soft",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium",
        toneStyles[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function MemberBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand-dark",
        className
      )}
    >
      <BadgeCheck className="h-3.5 w-3.5" strokeWidth={2.25} />
      VIIN Member
    </span>
  );
}
