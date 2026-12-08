import { GamifiedLoader } from "@/components/gamified-loader";

export default function HistoryLoading() {
  return <GamifiedLoader label="Syncing Match History" subtitle="Loading your ongoing, upcoming, and past lobbies..." />;
}
