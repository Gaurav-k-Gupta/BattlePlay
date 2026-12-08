import { GamifiedLoader } from "@/components/gamified-loader";

export default function WithdrawLoading() {
  return <GamifiedLoader label="Checking Payout Vault" subtitle="Calculating withdrawable token limits..." />;
}
