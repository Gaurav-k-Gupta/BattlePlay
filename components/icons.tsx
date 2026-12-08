import { useId, type SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function HomeIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" {...props}>
      <path
        d="M3.5 10.2 12 3.2l8.5 7V19a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-8.8Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
      <path
        d="M2.2 10.6 12 2.6l9.8 8"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.1"
      />
      <path
        d="M9.5 21v-5.6a2.5 2.5 0 0 1 5 0V21"
        fill="currentColor"
        fillOpacity="0.35"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="9.2" fill="currentColor" r="1.25" />
    </svg>
  );
}

export function MatchesIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" {...props}>
      {/* Crossed tactical blades behind shield */}
      <path
        d="M4.5 4.5 19.5 19.5M19.5 4.5 4.5 19.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeOpacity="0.55"
        strokeWidth="1.9"
      />
      <path
        d="M3.8 17.5 6.5 20.2M20.2 17.5 17.5 20.2"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
      {/* Center arena shield */}
      <path
        d="M12 3.2 17.8 5.8v5.4c0 4.1-2.5 7-5.8 8.6-3.3-1.6-5.8-4.5-5.8-8.6V5.8L12 3.2Z"
        fill="currentColor"
        fillOpacity="0.24"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.85"
      />
      <path
        d="m12 7.5 1.15 2.35 2.6.38-1.88 1.83.44 2.59L12 13.42l-2.31 1.23.44-2.59-1.88-1.83 2.6-.38L12 7.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function WalletIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" {...props}>
      <path
        d="M3.5 7.5A2.5 2.5 0 0 1 6 5h10.5a2 2 0 0 1 2 2v1.2H6a2.5 2.5 0 0 0-2.5 2.5V7.5Z"
        fill="currentColor"
        fillOpacity="0.28"
      />
      <rect
        fill="currentColor"
        fillOpacity="0.16"
        height="13.5"
        rx="2.6"
        stroke="currentColor"
        strokeWidth="1.85"
        width="16.5"
        x="3.25"
        y="6.25"
      />
      <path d="M5.5 6.25 15.2 3.7a1.5 1.5 0 0 1 1.85 1.15l.35 1.4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.75" />
      <rect
        fill="currentColor"
        fillOpacity="0.3"
        height="4.8"
        rx="1.4"
        stroke="currentColor"
        strokeWidth="1.7"
        width="6.2"
        x="14.5"
        y="10.6"
      />
      <circle cx="17.3" cy="13" fill="currentColor" r="1.15" />
    </svg>
  );
}

export function LeaderboardIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" {...props}>
      {/* Champion crown */}
      <path
        d="m8.2 7.2-.9-3.1 2.7 1.6L12 3l2 2.7 2.7-1.6-.9 3.1H8.2Z"
        fill="currentColor"
        fillOpacity="0.45"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
      {/* Podium steps */}
      <rect
        fill="currentColor"
        fillOpacity="0.2"
        height="7"
        rx="1.2"
        stroke="currentColor"
        strokeWidth="1.75"
        width="4.4"
        x="3.2"
        y="13.5"
      />
      <rect
        fill="currentColor"
        fillOpacity="0.35"
        height="11"
        rx="1.2"
        stroke="currentColor"
        strokeWidth="1.85"
        width="5.2"
        x="9.4"
        y="9.5"
      />
      <rect
        fill="currentColor"
        fillOpacity="0.2"
        height="5.5"
        rx="1.2"
        stroke="currentColor"
        strokeWidth="1.75"
        width="4.4"
        x="16.4"
        y="15"
      />
    </svg>
  );
}

export function ProfileIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" {...props}>
      {/* Tactical esports helmet & visor */}
      <path
        d="M12 3.2c-3.3 0-5.6 2.3-5.6 5.4v2.1c0 2.5 2.4 4.7 5.6 4.7s5.6-2.2 5.6-4.7V8.6c0-3.1-2.3-5.4-5.6-5.4Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.85"
      />
      {/* Glowing tactical visor */}
      <path
        d="M8.4 8.7h7.2l-.75 2.3a1.2 1.2 0 0 1-1.14.82h-3.42a1.2 1.2 0 0 1-1.14-.82L8.4 8.7Z"
        fill="currentColor"
        fillOpacity="0.85"
      />
      {/* Armored shoulders */}
      <path
        d="M4.2 20.6c.8-3.1 3.9-4.9 7.8-4.9s7 1.8 7.8 4.9"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.85"
      />
    </svg>
  );
}

export function LivePlayIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" {...props}>
      <circle cx="12" cy="12" r="9" />
      <polygon fill="currentColor" points="10 8 16 12 10 16 10 8" stroke="none" />
    </svg>
  );
}

export function CalendarClockIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" {...props}>
      <rect height="18" rx="2" width="18" x="3" y="4" />
      <path d="M16 2v4M8 2v4M3 10h18" />
      <path d="m12 14 2 2 3-3" />
    </svg>
  );
}

export function TrophyCheckIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" {...props}>
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  );
}

export function TokenCoinIcon(props: IconProps) {
  const uid = useId().replace(/:/g, "");
  const rimId = `bpCoinRim-${uid}`;
  const faceId = `bpCoinFace-${uid}`;
  const shineId = `bpCoinShine-${uid}`;

  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 32 32" {...props}>
      <defs>
        <linearGradient id={rimId} x1="3" x2="29" y1="3" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF5B8" />
          <stop offset="40%" stopColor="#FEB92D" />
          <stop offset="80%" stopColor="#EF6B35" />
          <stop offset="100%" stopColor="#9A3412" />
        </linearGradient>
        <radialGradient id={faceId} cx="0" cy="0" r="1" gradientTransform="translate(12 10) rotate(52) scale(18)" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE680" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </radialGradient>
        <linearGradient id={shineId} x1="6" x2="22" y1="5" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Outer metallic 3D coin body */}
      <circle cx="16" cy="16" fill={`url(#${rimId})`} r="14" />
      {/* Milled coin notch bezel */}
      <circle
        cx="16"
        cy="16"
        r="12.2"
        stroke="#FFF6CC"
        strokeDasharray="1.8 1.8"
        strokeOpacity="0.65"
        strokeWidth="1"
      />
      {/* Recessed inner coin face */}
      <circle cx="16" cy="16" fill={`url(#${faceId})`} r="10.4" stroke="#78350F" strokeOpacity="0.45" strokeWidth="1" />
      {/* Top-left specular highlight */}
      <path d="M8.5 12.2A8.4 8.4 0 0 1 19.6 8.3" stroke={`url(#${shineId})`} strokeLinecap="round" strokeWidth="1.6" />
      {/* Embossed B token crest */}
      <path
        d="M12.4 10.6h4.2c2.1 0 3.4 1.1 3.4 2.8 0 1.2-.7 2.1-1.9 2.5 1.5.4 2.3 1.5 2.3 3 0 1.9-1.5 3.1-3.7 3.1h-4.3V10.6Zm2.4 2v2.6h1.8c.9 0 1.4-.5 1.4-1.3s-.5-1.3-1.4-1.3h-1.8Zm0 4.5v2.9h2c1 0 1.6-.5 1.6-1.5 0-.9-.6-1.4-1.6-1.4h-2Z"
        fill="#FFFDF0"
      />
      {/* Sparkle star glint */}
      <path d="m24.5 5.2.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6.6-1.7Z" fill="#FFFBEB" />
    </svg>
  );
}
