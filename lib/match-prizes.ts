export type PlacementPrizesMap = Record<string, number>;

export type MatchPrizeSpec = {
  winnerPrize: number;
  runnerUpPrize: number;
  prizePerFinish: number;
  prizePool?: number;
  placementPrizes?: unknown;
};

/** Parse an optional JSON placement-to-tokens map stored on a Match row. */
export function parsePlacementPrizes(value: unknown): PlacementPrizesMap | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const parsed: PlacementPrizesMap = {};
  for (const [rank, amount] of Object.entries(value)) {
    const numericRank = Number(rank);
    const numericAmount = Number(amount);
    if (Number.isInteger(numericRank) && numericRank >= 1 && Number.isFinite(numericAmount) && numericAmount >= 0) {
      parsed[String(numericRank)] = numericAmount;
    }
  }
  return Object.keys(parsed).length > 0 ? parsed : null;
}

/** Calculate total token payout for a player's placement and finishes in a match. */
export function calculatePlacementPrize(
  match: MatchPrizeSpec,
  placement: number | null | undefined,
  finishes: number = 0,
): number {
  let prize = 0;
  if (placement && placement >= 1) {
    const map = parsePlacementPrizes(match.placementPrizes);
    if (map) {
      prize += map[String(placement)] ?? 0;
    } else if (placement === 1) {
      prize += match.winnerPrize;
    } else if (placement === 2) {
      prize += match.runnerUpPrize;
    }
  }
  if (finishes > 0 && match.prizePerFinish > 0) {
    prize += finishes * match.prizePerFinish;
  }
  return prize;
}

/** Return the total prize pool to display on cards (prefers explicit multi-placement sum or prizePool). */
export function getDisplayPrizePool(match: {
  prizePool: number;
  winnerPrize: number;
  runnerUpPrize?: number;
  placementPrizes?: unknown;
}): number {
  const map = parsePlacementPrizes(match.placementPrizes);
  if (map) {
    const sum = Object.values(map).reduce((acc, v) => acc + v, 0);
    if (sum > 0) return sum;
  }
  if (match.prizePool > 0) return match.prizePool;
  return match.winnerPrize + (match.runnerUpPrize ?? 0);
}
