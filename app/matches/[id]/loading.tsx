import { GamifiedLoader } from "@/components/gamified-loader";

export default function MatchDetailLoading() {
  return <GamifiedLoader label="Entering Match Lobby" subtitle="Loading rules, slots, and prize breakdown..." />;
}
