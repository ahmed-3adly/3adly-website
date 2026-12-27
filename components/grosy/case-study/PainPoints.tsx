import { COMPLAINTS, CRITICAL_TOTAL } from "./content";

export function PainPoints() {
  return (
    <>
      <p className="text-fg-secondary text-[13px] leading-relaxed mb-6 max-w-[68ch]">
        Quotes are copied from public reviews, spelling included. Percentages are the share of {CRITICAL_TOTAL} critical reviews (three stars or less). One review can count in more than one theme.
      </p>
      <ol>
        {COMPLAINTS.map(({ theme, count, answer, quote, translation, place }) => (
          <li key={theme} className="grid md:grid-cols-[1.35fr_1fr] gap-6 md:gap-14 py-10 border-t border-border-hairline">
            <figure>
              <blockquote lang={translation ? "ar" : "en"} dir={translation ? "rtl" : "ltr"} className={`text-fg-primary text-xl md:text-2xl text-pretty ${translation ? "grosy-type leading-[1.7] text-right" : "font-syne font-bold leading-[1.4]"}`}>
                {translation ? `«${quote}»` : `“${quote}”`}
              </blockquote>
              {translation && <p className="mt-3 text-fg-primary text-[15px] leading-relaxed">“{translation}”</p>}
              <figcaption className="mt-4 text-fg-secondary text-[13px]">App Store review, {place}</figcaption>
            </figure>
            <div>
              <h3 className="text-fg-primary font-medium text-[15px] leading-relaxed">{theme}</h3>
              <p className="mt-2 flex items-center gap-3 tabular-nums text-fg-primary text-[15px]">
                <span className="h-3 bg-(--g-lemon)" style={{ width: `${(count / COMPLAINTS[0].count) * 65}%` }} aria-hidden="true" />
                {Math.round((count / CRITICAL_TOTAL) * 100)}%
              </p>
              <p className="mt-4 text-fg-secondary text-[15px] leading-[1.7]">{answer}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
