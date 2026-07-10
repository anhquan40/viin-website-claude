import { getInitials, getMonogramPalette, cn } from "@/lib/utils";

/** Placeholder logo/avatar rendered as a colored monogram until a real image is available. */
export function Monogram({
  name,
  size = 44,
  className,
  rounded = "rounded-xl",
}: {
  name: string;
  size?: number;
  className?: string;
  rounded?: string;
}) {
  const { bg, fg } = getMonogramPalette(name);
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center font-semibold",
        rounded,
        className
      )}
      style={{
        width: size,
        height: size,
        backgroundColor: bg,
        color: fg,
        fontSize: size * 0.38,
      }}
      aria-hidden="true"
    >
      {getInitials(name)}
    </div>
  );
}
