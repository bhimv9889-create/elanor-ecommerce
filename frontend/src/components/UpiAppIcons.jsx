// Simple on-brand line-icon glyphs standing in for UPI app logos — this
// project never uses real photography or third-party brand logos, only
// thin-line illustrations (see Icons.jsx), to stay license-safe.

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.25",
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function GooglePayIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v8M8.5 10.5h5a2.5 2.5 0 0 1 0 5H10" />
    </svg>
  );
}

export function PhonePeIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <rect x="6" y="3" width="12" height="18" rx="2.5" />
      <path d="M9 8h6l-5 5h5" />
    </svg>
  );
}

export function PaytmIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <rect x="3.5" y="6" width="17" height="12" rx="2.5" />
      <path d="M3.5 10h17" />
      <circle cx="15.5" cy="14" r="1.4" />
    </svg>
  );
}

export function BhimIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M8 21V11l3-4a1.6 1.6 0 0 1 3 1v3h4a2 2 0 0 1 2 2.4l-1.2 5.6a2 2 0 0 1-2 1.6H8Z" />
      <path d="M8 11H5v10h3" />
    </svg>
  );
}

export function AmazonPayIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M4 15c4 3 12 3 16 0" />
      <path d="M18 13.5c1 .3 1.8.8 2 1.5-.5 1-2 1.5-2 1.5" />
      <rect x="7" y="5" width="10" height="7" rx="1.5" />
    </svg>
  );
}

export function OtherUpiIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <rect x="4" y="4" width="7" height="7" rx="1" />
      <rect x="13" y="4" width="7" height="7" rx="1" />
      <rect x="4" y="13" width="7" height="7" rx="1" />
      <path d="M15 15h5M17.5 13v5" />
    </svg>
  );
}

export const UPI_APP_ICONS = {
  googlepay: GooglePayIcon,
  phonepe: PhonePeIcon,
  paytm: PaytmIcon,
  bhim: BhimIcon,
  amazonpay: AmazonPayIcon,
  other: OtherUpiIcon,
};
