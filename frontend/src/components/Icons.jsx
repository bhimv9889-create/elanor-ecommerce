// Élanor's graphic language: single thin line (1.25pt-equivalent), rounded caps, never filled.

export function LotusIcon({ className = "", color = "currentColor" }) {
  return (
    <svg
      viewBox="0 0 40 24"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 22c-6 0-9-4-9-9 4 0 7 2 9 6 2-4 5-6 9-6 0 5-3 9-9 9Z" />
      <path d="M20 22c-4-2-6-6-6-11 3 1 5 3 6 7 1-4 3-6 6-7 0 5-2 9-6 11Z" />
      <path d="M2 22h36" />
    </svg>
  );
}

export function SprigIcon({ className = "", color = "currentColor" }) {
  return (
    <svg
      viewBox="0 0 24 32"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 30V6" />
      <path d="M12 12c0-5 4-8 9-9-1 5-4 8-9 9Z" />
      <path d="M12 20c0-4-3-6-7-7 1 4 3 6 7 7Z" />
    </svg>
  );
}

export function MonogramIcon({ className = "", color = "currentColor" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 12a20 20 0 1 0 0 40" opacity="0.55" />
      <path d="M26 16h14M26 16v32M26 32h11M26 48h14" />
      <path d="M16 26c2-4 6-6 8-4" />
    </svg>
  );
}

export function MindIcon({ className = "", color = "currentColor" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 3a5 5 0 0 0-3 9c0 2-1 2-1 4h12c0-2-1-2-1-4a5 5 0 0 0-3-9" />
      <path d="M9 20h6M10 22h4" />
    </svg>
  );
}

export function BodyIcon({ className = "", color = "currentColor" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3c1.5 0 2.5 1.2 2.5 2.6C14.5 7 13.5 8 12 8s-2.5-1-2.5-2.4C9.5 4.2 10.5 3 12 3Z" />
      <path d="M7 21c0-5 2-8 5-8s5 3 5 8" />
    </svg>
  );
}

export function EnergyIcon({ className = "", color = "currentColor" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
    </svg>
  );
}

export function NaturalIcon({ className = "", color = "currentColor" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 21c-5-3-7-7-7-11 4 0 7 2 7 6 0-4 3-6 7-6 0 4-2 8-7 11Z" />
    </svg>
  );
}

export function CartIcon({ className = "", color = "currentColor" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 4h2l2.4 12.2A2 2 0 0 0 9.4 18H18a2 2 0 0 0 2-1.6L21.6 8H6" />
      <circle cx="10" cy="21" r="1.4" />
      <circle cx="18" cy="21" r="1.4" />
    </svg>
  );
}

export function SearchIcon({ className = "", color = "currentColor" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </svg>
  );
}

export function MenuIcon({ className = "", color = "currentColor" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ className = "", color = "currentColor" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  );
}

export function HeartIcon({ className = "", color = "currentColor", filled = false }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={filled ? color : "none"}
      stroke={color}
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 20.5S3 14.9 3 8.9C3 5.9 5.2 4 7.8 4c1.6 0 3.1.8 4.2 2.2C13.1 4.8 14.6 4 16.2 4c2.6 0 4.8 1.9 4.8 4.9 0 6-9 11.6-9 11.6Z" />
    </svg>
  );
}

export function EyeIcon({ className = "", color = "currentColor" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function EyeOffIcon({ className = "", color = "currentColor" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1c.45-.07.92-.1 1.4-.1 6 0 9.5 7 9.5 7a15.6 15.6 0 0 1-3.1 3.9M6.5 6.6C4 8.3 2.5 12 2.5 12s3.5 7 9.5 7c1.2 0 2.3-.28 3.3-.75" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>
  );
}

export const BENEFIT_ICONS = {
  mind: MindIcon,
  body: BodyIcon,
  energy: EnergyIcon,
  natural: NaturalIcon,
};
