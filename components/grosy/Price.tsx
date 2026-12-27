import { type Lang, toDinar } from "./catalog";

export function Price({ fils, lang }: { fils: number; lang: Lang }) {
  const amount = <bdi dir="ltr">{toDinar(fils)}</bdi>;
  return (
    <span className="g-price">
      {lang === "ar" ? <>{amount} <small>د.ك</small></> : <><small>KD</small> {amount}</>}
    </span>
  );
}
