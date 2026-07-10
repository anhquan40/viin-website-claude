import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "inverse" | "outline-inverse";
type Size = "md" | "lg" | "sm";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-ink text-white hover:bg-ink/85 focus-visible:outline-ink",
  secondary:
    "bg-white text-ink border border-line hover:border-ink/30 focus-visible:outline-ink",
  ghost:
    "bg-transparent text-ink hover:bg-mist focus-visible:outline-ink",
  inverse:
    "bg-white text-ink hover:bg-white/90 focus-visible:outline-white",
  "outline-inverse":
    "border border-white/25 bg-transparent text-white hover:bg-white/10 focus-visible:outline-white",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-3.5 py-1.5 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-base",
};

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
}

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
