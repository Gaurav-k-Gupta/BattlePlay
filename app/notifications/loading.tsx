import { GamifiedLoader } from "@/components/gamified-loader";

export default function NotificationsLoading() {
  return <GamifiedLoader label="Fetching Arena Alerts" subtitle="Loading room details and payout notices..." />;
}
