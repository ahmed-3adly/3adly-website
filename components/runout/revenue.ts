export interface RevenueRow {
  song: string;
  artist: string;
  store: string;
  plays: number;
  amount: number;
}

export const REVENUE: RevenueRow[] = [
  { song: "Ya Wardet El Hob El Safi", artist: "Mohammed Abdel Wahab", store: "Spotify", plays: 412_300, amount: 1236.9 },
  { song: "Layali El Ons Fi Vienna", artist: "Asmahan", store: "Apple Music", plays: 98_450, amount: 689.15 },
  { song: "Layali El Ons Fi Vienna", artist: "Asmahan", store: "Anghami", plays: 251_700, amount: 503.4 },
  { song: "Asmar Malak Rouhi", artist: "Mounira El Mahdeya", store: "Deezer", plays: 64_020, amount: 256.08 },
  { song: "Ana Alby Dalili", artist: "Laila Mourad", store: "Spotify", plays: 187_640, amount: 562.92 },
];

export function getRevenueByStore() {
  const totals = new Map<string, number>();
  REVENUE.forEach(({ store, amount }) => totals.set(store, (totals.get(store) ?? 0) + amount));
  return [...totals].map(([store, amount]) => ({ store, amount })).sort((first, second) => second.amount - first.amount);
}
