"use client";

import { useState } from "react";

import { CampusPhone } from "../CampusPhone";

/** Color matrices from Machado, Oliveira and Fernandes (2009), full strength. They work on linear light. */
const EYES = [
  { id: "most", name: "Most people", matrix: null },
  { id: "red", name: "Red blind", matrix: "0.152286 1.052583 -0.204868 0 0 0.114503 0.786281 0.099216 0 0 -0.003882 -0.048116 1.051998 0 0 0 0 0 1 0" },
  { id: "green", name: "Green blind", matrix: "0.367322 0.860646 -0.227968 0 0 0.280085 0.672501 0.047413 0 0 -0.011820 0.042940 0.968881 0 0 0 0 0 1 0" },
  { id: "blue", name: "Blue blind", matrix: "1.255528 -0.076749 -0.178779 0 0 -0.078411 0.930809 0.147602 0 0 0.004733 0.691367 0.303900 0 0 0 0 0 1 0" },
  { id: "none", name: "No color", matrix: "0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0 0 0 1 0" },
] as const;

const toFilterId = (id: string) => `cp-eye-${id}`;

export function EyeTest() {
  const [eye, setEye] = useState<(typeof EYES)[number]>(EYES[0]);
  return (
    <div className="cp-eyes">
      <div role="group" aria-label="See the app as">{EYES.map((item) => <button key={item.id} type="button" aria-pressed={item === eye} onClick={() => setEye(item)}>{item.name}</button>)}</div>
      <svg width="0" height="0" className="absolute" aria-hidden="true">{EYES.map(({ id, matrix }) => matrix && <filter key={id} id={toFilterId(id)} colorInterpolationFilters="linearRGB"><feColorMatrix type="matrix" values={matrix} /></filter>)}</svg>
      <div style={eye.matrix ? { filter: `url(#${toFilterId(eye.id)})` } : undefined}><CampusPhone moment="lunch" place={{ view: "map", id: "food" }} label="Campus app, seen with different eyes" /></div>
    </div>
  );
}
