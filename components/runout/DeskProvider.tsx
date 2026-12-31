"use client";

import { createContext, useContext, useReducer, useState, type ReactNode } from "react";

import { createDeliveries, type Order } from "./actions/deliveryActions";
import { FIRST_DESK, type Desk } from "./desk";
import type { ViewId } from "./menu";
import { reduceDesk, type DeskAction } from "./reduceDesk";

interface Place {
  view: ViewId;
  /** The record to open on that screen. */
  itemId?: string;
  /** Goes up on every visit, so picking the same screen again starts it fresh. */
  visit: number;
}

interface DeskValue {
  desk: Desk;
  dispatch: (action: DeskAction) => void;
  /** Sends a release again, with the corrected value when there is one. */
  sendAgain: (id: string, newValue?: string) => void;
  sendToStores: (order: Order) => void;
  place: Place;
  openView: (view: ViewId, itemId?: string) => void;
}

const TRAVEL_TIME_MS = 1600;
const DeskContext = createContext<DeskValue | null>(null);

export function DeskProvider({ children }: { children: ReactNode }) {
  const [desk, dispatch] = useReducer(reduceDesk, FIRST_DESK);
  const [place, setPlace] = useState<Place>({ view: "home", visit: 0 });
  const arriveLater = (id: string) => window.setTimeout(() => dispatch({ type: "arrive", id }), TRAVEL_TIME_MS);
  const sendAgain = (id: string, newValue?: string) => {
    dispatch({ type: "send", id, newValue });
    arriveLater(id);
  };
  const sendToStores = (order: Order) => {
    const deliveries = createDeliveries(desk, order);
    dispatch({ type: "send-new", deliveries });
    deliveries.forEach(({ id }) => arriveLater(id));
  };
  const openView = (view: ViewId, itemId?: string) => setPlace(({ visit }) => ({ view, itemId, visit: visit + 1 }));
  return <DeskContext value={{ desk, dispatch, sendAgain, sendToStores, place, openView }}>{children}</DeskContext>;
}

export function useDesk() {
  const value = useContext(DeskContext);
  if (!value) throw new Error("useDesk needs a DeskProvider above it");
  return value;
}
