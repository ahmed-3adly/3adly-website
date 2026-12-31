import { YOU } from "../audit";
import { findRelease } from "../catalog";
import { STATUS_NAMES, type Delivery } from "../deliveries";
import { find, JUST_NOW, withEntry, type Desk } from "../desk";
import type { DeskAction } from "../reduceDesk";

export type DeliveryAction =
  | { type: "send"; id: string; newValue?: string }
  | { type: "send-new"; deliveries: Delivery[] }
  | { type: "arrive"; id: string }
  | { type: "take-down"; id: string };

export interface Order {
  releaseIds: string[];
  stores: string[];
  territory: string;
  format: string;
}

const NEW_PACKAGE_SIZE = "64 MB";

function updateDelivery(desk: Desk, id: string, update: (delivery: Delivery) => Delivery): Desk {
  return { ...desk, deliveries: desk.deliveries.map((delivery) => (delivery.id === id ? update(delivery) : delivery)) };
}

function toTitle(desk: Desk, { releaseId, store }: Delivery) {
  return `${findRelease(desk.releases, releaseId).title} to ${store}`;
}

/** After an edit, the stores still show what they got before it. */
export function withOldVersions(desk: Desk, releaseId: string): Desk {
  return { ...desk, deliveries: desk.deliveries.map((delivery) => (delivery.releaseId === releaseId && delivery.status === "delivered" ? { ...delivery, status: "changed" } : delivery)) };
}

/** A store that already has the release is skipped: it gets an update from its own delivery. */
export function createDeliveries({ deliveries }: Desk, { releaseIds, stores, territory, format }: Order): Delivery[] {
  return releaseIds
    .flatMap((releaseId) => stores.map((store) => ({ releaseId, store })))
    .filter(({ releaseId, store }) => !deliveries.some((delivery) => delivery.releaseId === releaseId && delivery.store === store))
    .map(({ releaseId, store }, index) => ({ id: `d${deliveries.length + index + 1}`, releaseId, store, territory, format, when: JUST_NOW, size: NEW_PACKAGE_SIZE, status: "sending", progress: 0, attempts: [] }));
}

function getAttemptName({ was }: Delivery) {
  if (!was) return "Sent";
  return was === "changed" ? "Update sent" : "Sent again";
}

export function reduceDeliveries(desk: Desk, action: DeskAction): Desk {
  switch (action.type) {
    case "send": {
      const { fix, releaseId } = find(desk.deliveries, action.id);
      const { newValue } = action;
      const sending = updateDelivery(desk, action.id, (delivery) => ({ ...delivery, was: delivery.status, status: "sending" }));
      if (!newValue || !fix || fix.kind === "none") return sending;
      const isCode = fix.kind === "code";
      const releases = isCode ? desk.releases.map((release) => (release.id === releaseId ? { ...release, upc: newValue } : release)) : desk.releases;
      const saved = { ...sending, releases };
      return withEntry(isCode ? withOldVersions(saved, releaseId) : saved, { kind: "Edit", what: findRelease(desk.releases, releaseId).title, place: "Releases", changes: [{ field: fix.field, before: fix.current, after: newValue }] });
    }
    case "send-new":
      return { ...desk, deliveries: [...action.deliveries, ...desk.deliveries] };
    case "arrive": {
      const delivery = find(desk.deliveries, action.id);
      const attempt = { what: getAttemptName(delivery), who: YOU, when: JUST_NOW };
      const arrived = updateDelivery(desk, action.id, (current) => ({ ...current, status: "delivered", progress: 100, when: JUST_NOW, reason: undefined, todo: undefined, fix: undefined, attempts: [attempt, ...current.attempts] }));
      return withEntry(arrived, { kind: "Send", what: toTitle(desk, delivery), place: "Deliveries", changes: [{ field: "Status", before: delivery.was ? STATUS_NAMES[delivery.was] : "Not sent", after: STATUS_NAMES.delivered }] });
    }
    case "take-down": {
      const delivery = find(desk.deliveries, action.id);
      const removed = updateDelivery(desk, action.id, (current) => ({ ...current, status: "removed", when: JUST_NOW, attempts: [{ what: "Taken down", who: YOU, when: JUST_NOW }, ...current.attempts] }));
      return withEntry(removed, { kind: "Take down", what: toTitle(desk, delivery), place: "Deliveries", changes: [{ field: "Status", before: STATUS_NAMES[delivery.status], after: STATUS_NAMES.removed }] });
    }
    default:
      return desk;
  }
}
