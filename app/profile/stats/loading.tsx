import { GamifiedLoader } from "@/components/gamified-loader";

export default function StatsLoading() {
  return <GamifiedLoader label="Computing Battle Stats" subtitle="Tallying placements, finishes, and win rate..." />;
}
