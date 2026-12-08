export type TopUpOffer = {
  payAmount: number;
  bonusAmount: number;
  totalTokens: number;
  bonusPercent: number;
  badge: string;
  featured?: boolean;
};

export const TOPUP_OFFERS: readonly TopUpOffer[] = [
  { payAmount: 50, bonusAmount: 10, totalTokens: 60, bonusPercent: 20, badge: "+20% Bonus" },
  { payAmount: 100, bonusAmount: 25, totalTokens: 125, bonusPercent: 25, badge: "Popular" },
  { payAmount: 200, bonusAmount: 50, totalTokens: 250, bonusPercent: 25, badge: "Value" },
  { payAmount: 500, bonusAmount: 150, totalTokens: 650, bonusPercent: 30, badge: "Best Value", featured: true },
];

export function getTopUpOffer(payAmount: number): TopUpOffer | null {
  if (!Number.isFinite(payAmount)) return null;
  return TOPUP_OFFERS.find((offer) => offer.payAmount === payAmount) ?? null;
}
