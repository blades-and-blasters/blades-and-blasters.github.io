import type { ClassAccent } from "./class-types";

export const accentColorMap: Record<ClassAccent, {
  text: string;
  border: string;
  bg: string;
  bgMuted: string;
  glow: string;
  badge: string;
}> = {
  blue: {
    text: "text-blue-400",
    border: "border-blue-400",
    bg: "bg-blue-400",
    bgMuted: "bg-blue-400/10",
    glow: "glow-blue",
    badge: "text-blue-400 border-blue-400/50 bg-blue-400/10",
  },
  teal: {
    text: "text-teal-400",
    border: "border-teal-400",
    bg: "bg-teal-400",
    bgMuted: "bg-teal-400/10",
    glow: "glow-teal",
    badge: "text-teal-400 border-teal-400/50 bg-teal-400/10",
  },
  red: {
    text: "text-red-400",
    border: "border-red-400",
    bg: "bg-red-400",
    bgMuted: "bg-red-400/10",
    glow: "glow-red",
    badge: "text-red-400 border-red-400/50 bg-red-400/10",
  },
  amber: {
    text: "text-amber-400",
    border: "border-amber-400",
    bg: "bg-amber-400",
    bgMuted: "bg-amber-400/10",
    glow: "glow-amber",
    badge: "text-amber-400 border-amber-400/50 bg-amber-400/10",
  },
  green: {
    text: "text-green-400",
    border: "border-green-400",
    bg: "bg-green-400",
    bgMuted: "bg-green-400/10",
    glow: "glow-green",
    badge: "text-green-400 border-green-400/50 bg-green-400/10",
  },
  orange: {
    text: "text-orange-400",
    border: "border-orange-400",
    bg: "bg-orange-400",
    bgMuted: "bg-orange-400/10",
    glow: "glow-orange",
    badge: "text-orange-400 border-orange-400/50 bg-orange-400/10",
  },
  cyan: {
    text: "text-cyan-400",
    border: "border-cyan-400",
    bg: "bg-cyan-400",
    bgMuted: "bg-cyan-400/10",
    glow: "glow-cyan",
    badge: "text-cyan-400 border-cyan-400/50 bg-cyan-400/10",
  },
  yellow: {
    text: "text-yellow-400",
    border: "border-yellow-400",
    bg: "bg-yellow-400",
    bgMuted: "bg-yellow-400/10",
    glow: "glow-yellow",
    badge: "text-yellow-400 border-yellow-400/50 bg-yellow-400/10",
  },
  purple: {
    text: "text-purple-400",
    border: "border-purple-400",
    bg: "bg-purple-400",
    bgMuted: "bg-purple-400/10",
    glow: "glow-purple",
    badge: "text-purple-400 border-purple-400/50 bg-purple-400/10",
  },
  pink: {
    text: "text-pink-400",
    border: "border-pink-400",
    bg: "bg-pink-400",
    bgMuted: "bg-pink-400/10",
    glow: "glow-pink",
    badge: "text-pink-400 border-pink-400/50 bg-pink-400/10",
  },
};
