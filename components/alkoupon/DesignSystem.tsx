import type { ReactNode } from "react";

import { OfferCard } from "./OfferCard";
import { PALETTE, RADII, SPACES } from "./tokens";

const SPACE_ZOOM = 4;
const CONTRAST = [
  { pair: "Ink on Sun", ratio: "12.7" },
  { pair: "White on Coral ink", ratio: "6.0" },
  { pair: "Green on White", ratio: "6.8" },
];

export function DesignSystem() {
  return (
    <div className="space-y-16">
      <Part title="Colour" note="Yellow sets the stage, and coral is kept for the action. The main text pairs pass the contrast check.">
        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-8">
          {PALETTE.map(({ name, role, token }) => (
            <li key={token}>
              <span aria-hidden="true" className="block h-20 rounded-2xl border border-border-strong" style={{ background: `var(${token})` }} />
              <span className="mt-3 block text-copy font-semibold text-fg-primary">{name}</span>
              <span className="block text-sm text-fg-secondary">{role}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-10 pt-6 border-t border-border-hairline grid sm:grid-cols-3 gap-6">
          {CONTRAST.map(({ pair, ratio }) => (
            <div key={pair}><dt className="text-sm text-fg-secondary">{pair}</dt><dd className="mt-1 text-xl font-bold text-fg-primary tabular-nums">{ratio} to 1</dd></div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-fg-secondary">The accessibility standard asks for at least 4.5 to 1 for normal text.</p>
      </Part>

      <Part title="Type" note="One font family draws both languages, so neither looks like a translation. Arabic gets taller lines, because its dots and marks need room.">
        <div className="ak-board grid md:grid-cols-2 gap-10">
          <div lang="en">
            <p className="ak-label">Baloo Bhaijaan 2, titles and text</p>
            <p className="ak-type-title mt-3">Don’t pay full price</p>
            <p className="ak-type-body mt-3">Tell me the store, I’ll give you a coupon or discount code that works.</p>
            <p className="ak-label mt-8">Lalezar, season headlines only</p>
            <p className="ak-type-season mt-2">Ramadan Offers</p>
          </div>
          <div lang="ar" dir="rtl">
            <p className="ak-label"><bdi dir="ltr">Baloo Bhaijaan 2</bdi>، للعناوين والنصوص</p>
            <p className="ak-type-title mt-3">لا تدفع السعر كامل</p>
            <p className="ak-type-body mt-3">قول لي اسم المتجر، وأعطيك كوبون أو كود خصم شغّال.</p>
            <p className="ak-label mt-8"><bdi dir="ltr">Lalezar</bdi>، لعناوين المواسم فقط</p>
            <p className="ak-type-season mt-2">عروض رمضان</p>
          </div>
        </div>
      </Part>

      <Part title="Shape and space" note="A thick outline and a solid shadow make each part look like something you can press. Six spacing steps keep pages even.">
        <div className="ak-board grid md:grid-cols-2 gap-10">
          <ul className="grid grid-cols-2 gap-6">
            {RADII.map(({ name, token, value, use }) => (
              <li key={token}><span aria-hidden="true" className="ak-shape block" style={{ borderRadius: `var(${token})` }} /><p className="mt-3 font-bold">{name}, {value}</p><p className="ak-label">{use}</p></li>
            ))}
          </ul>
          <ul className="space-y-3 self-center">
            {SPACES.map((space) => (
              <li key={space} className="flex items-center gap-4"><span className="w-14 font-bold tabular-nums">{space} px</span><span aria-hidden="true" className="ak-space" style={{ width: space * SPACE_ZOOM }} /></li>
            ))}
            <li className="ak-label pt-1">Drawn at {SPACE_ZOOM} times their size</li>
          </ul>
        </div>
      </Part>

      <Part title="The offer card" note="The most important part of the site. Tap a button: the code takes the button’s place, and the card keeps its size. The store and code here are samples.">
        <div className="ak-board ak-board-sun">
          <p className="ak-label mb-3">Filter chips: selected and not selected</p>
          <ul className="flex flex-wrap gap-3 mb-8">
            <li className="ak-chip ak-chip-on">All</li><li className="ak-chip">Fashion</li><li className="ak-chip" lang="ar" dir="rtl">الجمال</li>
          </ul>
          <p className="ak-label mb-3">Offer card: English, Arabic and ended</p>
          <div className="grid lg:grid-cols-3 gap-6">
            <OfferCard lang="en" />
            <OfferCard lang="ar" />
            <OfferCard lang="en" hasEnded />
          </div>
        </div>
      </Part>
    </div>
  );
}

function Part({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="font-syne font-bold text-2xl text-fg-primary">{title}</h3>
      <p className="mt-3 mb-8 text-copy leading-[1.6] text-fg-secondary text-pretty max-w-[54ch]">{note}</p>
      {children}
    </div>
  );
}
