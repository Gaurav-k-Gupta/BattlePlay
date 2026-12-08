import { GamifiedLoader } from "@/components/gamified-loader";

export default function WalletLoading() {
  return <GamifiedLoader label="Unlocking Token Vault" subtitle="Syncing wallet balance and ledger..." />;
}
