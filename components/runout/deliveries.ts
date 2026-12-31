import { toUpc } from "./codes";

export type DeliveryStatus = "delivered" | "sending" | "refused" | "stopped" | "changed" | "removed";

export interface Attempt {
  what: string;
  who: string;
  when: string;
  isFailed?: boolean;
}

/** What a person has to do before the release can be sent again. */
export type Fix =
  | { kind: "code"; field: string; current: string }
  | { kind: "file"; field: string; current: string; options: { name: string; detail: string; isAccepted: boolean }[] }
  | { kind: "none" };

export interface Delivery {
  id: string;
  releaseId: string;
  store: string;
  territory: string;
  when: string;
  size: string;
  format: string;
  status: DeliveryStatus;
  /** The status before the last send. Empty the first time. */
  was?: DeliveryStatus;
  progress: number;
  reason?: string;
  todo?: string;
  fix?: Fix;
  attempts: Attempt[];
}

export const STATUS_NAMES: Record<DeliveryStatus, string> = {
  delivered: "Delivered",
  sending: "Sending",
  refused: "Refused",
  stopped: "Stopped",
  changed: "Old version live",
  removed: "Taken down",
};

const BLOCKED: DeliveryStatus[] = ["refused", "stopped"];
const LIVE: DeliveryStatus[] = ["delivered", "changed"];

const FIRST_SENT: Attempt = { what: "Sent", who: "Sara M.", when: "8 Jun, 10:00" };

export const DELIVERIES: Delivery[] = [
  {
    id: "d1", releaseId: "warda", store: "Apple Music", territory: "Middle East", when: "10 Jun, 09:14", size: "128 MB", format: "Dolby Atmos, stereo", status: "refused", progress: 60,
    reason: "The store already has this release code on a different album.",
    todo: "Give the release a new code. The rest of the package is fine.",
    fix: { kind: "code", field: "UPC", current: toUpc(9) },
    attempts: [{ what: "Details updated", who: "Omar K.", when: "10 Jun, 09:12", isFailed: true }, { what: "Audio replaced", who: "Omar K.", when: "9 Jun, 15:30" }, FIRST_SENT],
  },
  {
    id: "d2", releaseId: "mamnou", store: "Spotify", territory: "Worldwide", when: "1 Jul, 11:20", size: "96 MB", format: "Stereo", status: "refused", progress: 35,
    reason: "The cover is 1400 pixels wide. This store asks for 3000.",
    todo: "Choose a larger cover. The songs do not need to be sent again.",
    fix: { kind: "file", field: "Cover", current: "mamnoua_web.jpg", options: [{ name: "mamnoua_web.jpg", detail: "1400 × 1400", isAccepted: false }, { name: "mamnoua_master.tif", detail: "4000 × 4000", isAccepted: true }] },
    attempts: [{ what: "Sent", who: "Sara M.", when: "1 Jul, 11:20", isFailed: true }],
  },
  {
    id: "d3", releaseId: "dalili", store: "Anghami", territory: "Middle East", when: "15 Jul, 16:02", size: "74 MB", format: "Stereo", status: "stopped", progress: 53,
    reason: "The connection dropped at 53%.",
    todo: "Nothing is wrong with the release. Send it again.",
    fix: { kind: "none" },
    attempts: [{ what: "Sent", who: "Youmna A.", when: "15 Jul, 16:02", isFailed: true }],
  },
  { id: "d4", releaseId: "warda", store: "Spotify", territory: "Worldwide", when: "8 Jun, 10:04", size: "128 MB", format: "Stereo", status: "delivered", progress: 100, attempts: [FIRST_SENT] },
  { id: "d5", releaseId: "gharam", store: "Apple Music", territory: "Worldwide", when: "22 Jun, 13:40", size: "38 MB", format: "Stereo", status: "delivered", progress: 100, attempts: [{ what: "Sent", who: "Omar K.", when: "22 Jun, 13:40" }] },
  { id: "d6", releaseId: "asmar", store: "Deezer", territory: "Europe", when: "6 Jul, 09:31", size: "41 MB", format: "Stereo", status: "delivered", progress: 100, attempts: [{ what: "Sent", who: "Youmna A.", when: "6 Jul, 09:31" }] },
  { id: "d7", releaseId: "gharam", store: "Anghami", territory: "Middle East", when: "22 Jun, 13:44", size: "38 MB", format: "Stereo", status: "delivered", progress: 100, attempts: [{ what: "Sent", who: "Omar K.", when: "22 Jun, 13:44" }] },
];

type HasStatus = Pick<Delivery, "status">;

export function isBlocked({ status }: HasStatus) {
  return BLOCKED.includes(status);
}

/** People can find the release in this store now. */
export function isLive({ status }: HasStatus) {
  return LIVE.includes(status);
}
