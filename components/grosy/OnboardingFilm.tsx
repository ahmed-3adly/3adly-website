"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { type Lang, DELIVERY_FILS, getProduct, toDinar } from "./catalog";
import { COPY } from "./copy";
import { G_PATH, LEAF_PATH } from "./GrosyMark";
import { ProductArt } from "./ProductArt";

const SCENE_MS = [2600, 2500, 2700, 2700];
const LAST_SCENE = SCENE_MS.length - 1;
const FALL = [0.5, 0, 0.9, 0.5] as const;
const SETTLE = [0.16, 1, 0.3, 1] as const;
const RECEIPT_IDS = ["tomato", "milk", "bread"];
const BASKET_DROPS = [
  { id: "tomato", x: 64, delay: 0.1, tilt: -14 },
  { id: "milk", x: 128, delay: 0.34, tilt: 8 },
  { id: "bread", x: 190, delay: 0.62, tilt: 16 },
];

function LogoScene() {
  return (
    <svg viewBox="0 0 320 300" className="g-film-art">
      <motion.ellipse cx="160" cy="246" fill="var(--g-aubergine-deep)" initial={{ rx: 18, ry: 2, opacity: 0.15 }} animate={{ rx: 58, ry: 7, opacity: 0.55 }} transition={{ duration: 0.45, ease: FALL }} />
      <motion.g initial={{ y: -260 }} animate={{ y: [-260, 0, -16, 0] }} transition={{ duration: 0.95, times: [0, 0.47, 0.72, 1], ease: [FALL, "easeOut", "easeIn"] }}>
        <g transform="translate(35 5) scale(2.5)">
          <motion.circle cx="50" cy="66" r="29" fill="var(--g-lemon)" initial={{ scale: 1 }} animate={{ scale: 0 }} transition={{ delay: 1.05, duration: 0.5, ease: SETTLE }} />
          <g transform="translate(0 12)">
            <motion.path d={G_PATH} stroke="var(--g-lemon)" strokeWidth="13" strokeLinejoin="round" fill="none" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ pathLength: { delay: 0.95, duration: 0.7, ease: SETTLE }, opacity: { delay: 0.95, duration: 0.01 } }} />
            <motion.path d={LEAF_PATH} fill="var(--g-sprout)" style={{ transformBox: "fill-box", transformOrigin: "0% 100%" }} initial={{ rotate: -38 }} animate={{ rotate: [-38, -38, 24, -10, 0] }} transition={{ duration: 1.7, times: [0, 0.26, 0.48, 0.74, 1], ease: "easeInOut" }} />
          </g>
        </g>
      </motion.g>
    </svg>
  );
}

function BasketScene() {
  return (
    <div className="g-film-art g-film-basket" dir="ltr">
      {BASKET_DROPS.map(({ id, x, delay, tilt }) => (
        <motion.div key={id} className="g-film-drop" style={{ left: x }} initial={{ y: -230, rotate: tilt * 2 }} animate={{ y: [-230, 34, 22], rotate: [tilt * 2, tilt, tilt] }} transition={{ delay, duration: 0.62, times: [0, 0.72, 1], ease: [FALL, "easeOut"] }}>
          <ProductArt name={getProduct(id).art} size={84} />
        </motion.div>
      ))}
      <motion.svg viewBox="0 0 220 120" className="g-film-tray" animate={{ y: [0, 0, 5, 0, 5, 0, 5, 0] }} transition={{ duration: 1.25, times: [0, 0.43, 0.46, 0.55, 0.63, 0.72, 0.85, 1] }}>
        <path d="M8 10H212L192 104a10 10 0 0 1-10 8H38a10 10 0 0 1-10-8Z" fill="var(--g-lemon)" />
        <path d="M0 6h220v16H0z" fill="var(--g-lemon-deep)" />
        <path d="M58 40l7 52M110 40v52M162 40l-7 52" stroke="var(--g-aubergine)" strokeWidth="8" strokeLinecap="round" />
      </motion.svg>
    </div>
  );
}

function ReceiptScene({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  const items = RECEIPT_IDS.map(getProduct);
  const total = items.reduce((sum, item) => sum + item.fils, DELIVERY_FILS);
  const rows = [...items.map((item) => ({ label: item.name[lang], fils: item.fils })), { label: copy.delivery, fils: DELIVERY_FILS }];
  return (
    <div className="g-film-art g-film-receipt">
      <div className="g-film-slot" />
      <div className="g-film-mask">
        <motion.div className="g-film-paper" initial={{ y: "-100%" }} animate={{ y: ["-100%", "-68%", "-68%", "-36%", "-36%", "0%"] }} transition={{ duration: 1.5, times: [0, 0.2, 0.34, 0.54, 0.68, 1], ease: "easeOut" }}>
          {rows.map((row) => <p key={row.label}><span>{row.label}</span><bdi dir="ltr">{toDinar(row.fils)}</bdi></p>)}
          <p className="g-film-sum"><span>{copy.total}</span><bdi dir="ltr">{toDinar(total)}</bdi></p>
        </motion.div>
      </div>
    </div>
  );
}

function RouteScene() {
  const route = "M44 226C120 236 96 128 168 142S232 92 268 82";
  return (
    <svg viewBox="0 0 320 300" className="g-film-art g-flip">
      <path d={route} stroke="var(--g-aubergine-soft)" strokeWidth="10" strokeLinecap="round" fill="none" />
      <motion.path d={route} stroke="var(--g-lemon)" strokeWidth="10" strokeLinecap="round" fill="none" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.15, duration: 1.25, ease: [0.45, 0, 0.2, 1] }} />
      <rect x="18" y="200" width="52" height="52" rx="14" fill="var(--g-lemon)" />
      <path d="M31 219h26l-4 20H35z" fill="var(--g-aubergine)" />
      <path d="M228 82l40-36 40 36v46a6 6 0 0 1-6 6h-68a6 6 0 0 1-6-6z" fill="var(--g-shelf)" />
      <path d="M256 134v-28a12 12 0 0 1 24 0v28z" fill="var(--g-outline)" />
      <motion.path d="M256 134v-28a12 12 0 0 1 24 0v28z" fill="var(--g-lemon)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.2 }} />
      <motion.g initial={{ scale: 0 }} animate={{ scale: [0, 1.15, 1] }} transition={{ delay: 1.4, duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
        <circle cx="300" cy="46" r="17" fill="var(--g-sprout)" />
      </motion.g>
      <motion.path d="M292 46l6 6 11-12" stroke="var(--g-on-dark)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ delay: 1.6, duration: 0.25 }} />
    </svg>
  );
}

export function OnboardingFilm({ lang, isStill = false }: { lang: Lang; isStill?: boolean }) {
  const shouldReduceMotion = useReducedMotion();
  const [scene, setScene] = useState(0);
  const isAnimated = !isStill && !shouldReduceMotion;

  useEffect(() => {
    if (!isAnimated || scene === LAST_SCENE) return;
    const timer = setTimeout(() => setScene(scene + 1), SCENE_MS[scene]);
    return () => clearTimeout(timer);
  }, [scene, isAnimated]);

  const { title, body } = COPY[lang].onboarding[scene];
  const scenes = [<LogoScene key="logo" />, <BasketScene key="basket" />, <ReceiptScene key="receipt" lang={lang} />, <RouteScene key="route" />];

  return (
    <div className="g-film">
      <AnimatePresence mode="wait" initial={isAnimated}>
        <motion.div key={scene} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: isAnimated ? 0.2 : 0 }}>
          {scenes[scene]}
          <motion.div initial={isAnimated ? { y: 14 } : false} animate={{ y: 0 }} transition={{ duration: 0.45, ease: SETTLE }}>
            <h4>{title}</h4>
            <p>{body}</p>
          </motion.div>
        </motion.div>
      </AnimatePresence>
      <div className="g-film-dots">
        {scenes.map((item, index) => (
          <button key={item.key} type="button" aria-label={COPY[lang].onboarding[index].title} aria-current={index === scene} onClick={() => setScene(index)} />
        ))}
      </div>
    </div>
  );
}
