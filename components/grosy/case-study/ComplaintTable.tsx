import { COMPLAINTS, CRITICAL_TOTAL } from "./content";

export function ComplaintTable() {
  return (
    <table className="w-full text-start block md:table">
      <caption className="text-start text-fg-secondary text-[13px] leading-relaxed mb-6 block md:table-caption">
        Themes in {CRITICAL_TOTAL} critical reviews (three stars or less). One review can count in more than one theme.
      </caption>
      <thead className="sr-only"><tr><th>Complaint</th><th>Reviews</th><th>Design answer</th></tr></thead>
      <tbody className="block md:table-row-group">
        {COMPLAINTS.map(({ theme, count, answer }) => (
          <tr key={theme} className="block md:table-row border-t border-border-hairline">
            <th scope="row" className="block md:table-cell md:w-[34%] pt-5 md:py-5 md:pe-6 text-start align-top font-medium text-fg-primary text-[15px] leading-relaxed">{theme}</th>
            <td className="block md:table-cell md:w-[24%] py-3 md:py-5 md:pe-6 align-top">
              <span className="flex items-center gap-3 tabular-nums text-fg-primary text-[15px]">
                <span className="h-3 bg-(--g-lemon)" style={{ width: `${(count / COMPLAINTS[0].count) * 65}%` }} aria-hidden="true" />
                {Math.round((count / CRITICAL_TOTAL) * 100)}%
              </span>
            </td>
            <td className="block md:table-cell pb-5 md:py-5 align-top text-fg-secondary text-[15px] leading-relaxed">{answer}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
