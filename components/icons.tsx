import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function IconFrame({ children, ...props }: IconProps) {
  return (
    <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" {...props}>
      {children}
    </svg>
  );
}

export function HomeIcon(props: IconProps) { return <IconFrame {...props}><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10Z" /><path d="M9 21v-6h6v6" /></IconFrame>; }
export function MatchesIcon(props: IconProps) { return <IconFrame {...props}><path d="M7 3h10v4a5 5 0 0 1-10 0V3Z" /><path d="M7 5H4v2a3 3 0 0 0 3 3" /><path d="M17 5h3v2a3 3 0 0 1-3 3" /><path d="M12 12v5" /><path d="M8 21h8" /></IconFrame>; }
export function WalletIcon(props: IconProps) { return <IconFrame {...props}><path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14H6a2 2 0 0 1-2-2V6Z" /><path d="M4 8h16" /><path d="M16 14h.01" /></IconFrame>; }
export function LeaderboardIcon(props: IconProps) { return <IconFrame {...props}><path d="M5 20v-6h4v6" /><path d="M10 20V9h4v11" /><path d="M15 20V4h4v16" /></IconFrame>; }
export function ProfileIcon(props: IconProps) { return <IconFrame {...props}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></IconFrame>; }
export function LivePlayIcon(props: IconProps) { return <IconFrame {...props}><circle cx="12" cy="12" r="9" /><polygon fill="currentColor" points="10 8 16 12 10 16 10 8" stroke="none" /></IconFrame>; }
export function CalendarClockIcon(props: IconProps) { return <IconFrame {...props}><rect height="18" rx="2" width="18" x="3" y="4" /><path d="M16 2v4M8 2v4M3 10h18" /><path d="m12 14 2 2 3-3" /></IconFrame>; }
export function TrophyCheckIcon(props: IconProps) { return <IconFrame {...props}><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" /><path d="M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" /><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" /><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" /></IconFrame>; }

export function TokenCoinIcon(props: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" {...props}>
      <defs>
        <linearGradient id="bpTokenGrad" x1="2" x2="22" y1="2" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE17D" />
          <stop offset="55%" stopColor="#FEB92D" />
          <stop offset="100%" stopColor="#EF6B35" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="10" fill="url(#bpTokenGrad)" />
      <circle cx="12" cy="12" r="7.5" fill="#171E35" fillOpacity="0.22" stroke="#FFF4C2" strokeOpacity="0.55" strokeWidth="1" />
      <path
        d="M9.5 7.75h3.25a2.1 2.1 0 0 1 .4 4.16A2.25 2.25 0 0 1 12.95 16.25H9.5V7.75Zm1.75 1.45v2.05h1.35a1.02 1.02 0 1 0 0-2.05h-1.35Zm0 3.35v2.25h1.55a1.12 1.12 0 1 0 0-2.25h-1.55Z"
        fill="#FFF7DC"
      />
    </svg>
  );
}
