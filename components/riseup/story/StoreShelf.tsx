"use client";

import { useState } from "react";
import Image from "next/image";

const DEVICES = [
  { id: "iphone", name: "iPhone", width: 560, height: 1212 },
  { id: "android", name: "Android", width: 560, height: 1212 },
  { id: "ipad", name: "iPad", width: 700, height: 934 },
];
const PAGES = [1, 2, 3, 4, 5, 6];
const ICONS = [
  { src: "/work/riseup/icon-blue.webp", alt: "RiseUp Summit app icon on blue" },
  { src: "/work/riseup/icon-yellow.webp", alt: "RiseUp app icon on yellow" },
  { src: "/work/riseup/icon-white.webp", alt: "RiseUp app icon on white" },
];

export function StoreShelf() {
  const [id, setId] = useState(DEVICES[0].id);
  const { name, width, height } = DEVICES.find((device) => device.id === id) ?? DEVICES[0];
  return (
    <div className="ru-store" role="group" aria-label="Store pictures">
      <div className="ru-icons">{ICONS.map(({ src, alt }) => <Image key={src} src={src} alt={alt} width={512} height={512} />)}</div>
      <div className="ru-switch" role="group" aria-label="Device">
        {DEVICES.map((device) => <button key={device.id} type="button" aria-pressed={device.id === id} onClick={() => setId(device.id)}>{device.name}</button>)}
      </div>
      <div className="ru-shelf">{PAGES.map((page) => <Image key={page} src={`/work/riseup/store-${id}-${page}.webp`} width={width} height={height} alt={`${name} store picture ${page} of ${PAGES.length}`} />)}</div>
    </div>
  );
}
