import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const GRADIENTS = [
  "from-emerald-100 to-teal-50",
  "from-amber-100 to-orange-50",
  "from-indigo-100 to-violet-50",
  "from-rose-100 to-pink-50",
  "from-sky-100 to-cyan-50",
];

/** Decorative placeholder tile until real event photography is added. */
export function PhotoPlaceholder({ index = 0, className }: { index?: number; className?: string }) {
  return (
    <div
      className={cn(
        "flex aspect-[4/3] items-center justify-center rounded-xl bg-gradient-to-br text-ink-soft/40",
        GRADIENTS[index % GRADIENTS.length],
        className
      )}
    >
      <ImageIcon className="h-6 w-6" strokeWidth={1.5} />
    </div>
  );
}
