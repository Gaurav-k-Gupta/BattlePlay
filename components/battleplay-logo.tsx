import Image from "next/image";

import { cn } from "@/lib/cn";

export function BattlePlayLogo({
  className,
  size = 40,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <Image
      alt=""
      className={cn(
        "shrink-0 rounded-full object-cover drop-shadow-[0_0_12px_rgba(112,77,255,0.48)]",
        className,
      )}
      height={size}
      priority
      src="/images/battleplay-logo.png"
      width={size}
    />
  );
}
