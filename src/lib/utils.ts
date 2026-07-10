import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatDateShort(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/** Deterministic initials for placeholder logo/avatar rendering. */
export function getInitials(name: string): string {
  const words = name.split(" ").filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}

const MONOGRAM_PALETTE = [
  { bg: "#E6F6EF", fg: "#0B7A54" },
  { bg: "#EDEBFB", fg: "#5B4FE0" },
  { bg: "#FEF0E1", fg: "#C2760A" },
  { bg: "#FDE9EC", fg: "#C23A57" },
  { bg: "#E4F1FB", fg: "#1470A8" },
  { bg: "#F1EFE9", fg: "#6B5B44" },
];

/** Deterministically map a string to a monogram color pair. */
export function getMonogramPalette(seed: string): { bg: string; fg: string } {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  const index = Math.abs(hash) % MONOGRAM_PALETTE.length;
  return MONOGRAM_PALETTE[index];
}
