import { STAYED } from "./content";

const SCALE_END = 42;

export function StayedChart() {
  return (
    <figure className="vf-stayed">
      <table>
        <caption className="sr-only">Share of YouTube viewers who stayed to watch, by kind of film</caption>
        <thead className="sr-only"><tr><th scope="col">Kind of film</th><th scope="col">Stayed to watch</th></tr></thead>
        <tbody>
          {STAYED.map(({ label, detail, percent }) => (
            <tr key={detail}>
              <th scope="row">{label}<small>{detail}</small></th>
              <td><i aria-hidden="true" style={{ "--share": percent / SCALE_END } as React.CSSProperties} /><span>{percent}%</span></td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption>YouTube Shorts, November and December 2026: how many people stayed and did not swipe away. One code card broke the pattern with 32%, and all of these numbers are small. I read them as a hint.</figcaption>
    </figure>
  );
}
