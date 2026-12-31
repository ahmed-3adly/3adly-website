export const REPORT_ACTIONS = ["Open", "On hold", "Takedown", "Allowed", "Done"] as const;
export type ReportAction = (typeof REPORT_ACTIONS)[number];

export const PLATFORMS = ["YouTube", "TikTok", "Instagram", "Facebook"] as const;
export const USE_KINDS = ["Full copy", "Remix", "Cover", "Film scene"] as const;

export interface Report {
  id: string;
  channel: string;
  song: string;
  platform: string;
  kind: string;
  views: number;
  action: ReportAction;
}

export const REPORTS: Report[] = [
  { id: "r1", channel: "tarab.reposts", song: "Layali El Ons Fi Vienna", platform: "YouTube", kind: "Full copy", views: 125_500, action: "Open" },
  { id: "r2", channel: "beatkitchen", song: "Balash Tebosni", platform: "TikTok", kind: "Remix", views: 842_000, action: "On hold" },
  { id: "r3", channel: "salma.sings", song: "Asmar Malak Rouhi", platform: "Instagram", kind: "Cover", views: 18_900, action: "Allowed" },
  { id: "r4", channel: "filmclips", song: "Ya Mesafer Wahdak", platform: "Facebook", kind: "Film scene", views: 56_200, action: "Takedown" },
  { id: "r5", channel: "nightdrive fm", song: "Ana Alby Dalili", platform: "YouTube", kind: "Full copy", views: 31_000, action: "Done" },
];
