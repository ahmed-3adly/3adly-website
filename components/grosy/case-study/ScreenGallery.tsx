import type { Lang } from "../catalog";
import { GrosyPhone } from "../GrosyPhone";
import { SCREEN_STORIES } from "./content";

const LANGS: { value: Lang; name: string }[] = [{ value: "en", name: "English" }, { value: "ar", name: "Arabic" }];

export function ScreenGallery() {
  return (
    <div className="space-y-24">
      {SCREEN_STORIES.map(({ title, body, ...start }) => (
        <article key={start.screen} className="grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-12 items-center">
          <div className="max-w-[38ch]">
            <h3 className="text-fg-primary font-syne font-bold text-2xl leading-snug text-balance">{title}</h3>
            <p className="mt-3 text-fg-secondary text-[15px] leading-[1.7] text-pretty">{body}</p>
          </div>
          <div className="grosy-pair" tabIndex={0} role="group" aria-label={`${title}, in English and Arabic`}>
            {LANGS.map(({ value, name }) => <GrosyPhone key={value} lang={value} stillLabel={`Grosy ${start.screen} screen in ${name}`} {...start} />)}
          </div>
        </article>
      ))}
    </div>
  );
}
