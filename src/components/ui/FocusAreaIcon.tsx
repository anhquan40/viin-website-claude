import {
  Sprout,
  Leaf,
  HeartPulse,
  GraduationCap,
  Landmark,
  Recycle,
  Handshake,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  sprout: Sprout,
  leaf: Leaf,
  "heart-pulse": HeartPulse,
  "graduation-cap": GraduationCap,
  landmark: Landmark,
  recycle: Recycle,
  handshake: Handshake,
  zap: Zap,
};

export function FocusAreaIcon({
  icon,
  className,
}: {
  icon: string;
  className?: string;
}) {
  const Icon = ICONS[icon] ?? Sprout;
  return <Icon className={cn("h-5 w-5", className)} strokeWidth={1.75} />;
}
