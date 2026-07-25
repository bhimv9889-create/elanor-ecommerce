// Placeholder product illustration used in place of photography: a calm,
// on-brand color field with a botanical sprig and the product's initial.

import { SprigIcon } from "./Icons";

const PALETTES = {
  wellness: { bg: "#ECE3D1", ring: "#A9B5A0", ink: "#3C4838" },
  beauty: { bg: "#F8F4EC", ring: "#D8C69C", ink: "#B39359" },
  chai: { bg: "#191813", ring: "#C2A15C", ink: "#C2A15C" },
};

export default function ProductArt({ name, category, className = "" }) {
  const palette = PALETTES[category] || PALETTES.wellness;
  const initial = name?.trim()?.[0] || "É";

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ backgroundColor: palette.bg }}
    >
      <div className="grain absolute inset-0" />
      <div
        className="absolute rounded-full opacity-30"
        style={{
          width: "70%",
          height: "70%",
          border: `1px solid ${palette.ring}`,
        }}
      />
      <SprigIcon
        className="absolute w-10 h-14 opacity-40 top-6 right-8"
        color={palette.ink}
      />
      <span
        className="font-display select-none"
        style={{ color: palette.ink, fontSize: "clamp(3rem, 10cqw, 5.5rem)" }}
      >
        {initial}
      </span>
    </div>
  );
}
