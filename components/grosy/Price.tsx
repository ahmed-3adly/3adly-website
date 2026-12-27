import { type Lang, toDinar } from "./catalog";

export function Price({ fils, wasFils, lang }: { fils: number; wasFils?: number; lang: Lang }) {
  const amount = <bdi dir="ltr">{toDinar(fils)}</bdi>;
  return (
    <span className="g-price" data-offer={wasFils !== undefined}>
      {lang === "ar" ? <>{amount} <small>د.ك</small></> : <><small>KD</small> {amount}</>}
      {wasFils !== undefined && <s><bdi dir="ltr">{toDinar(wasFils)}</bdi></s>}
    </span>
  );
}
