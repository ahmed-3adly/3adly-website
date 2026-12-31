import { Check, Plus } from "lucide-react";

import { Ring } from "../Ring";
import { BRANDS, COLORS, RESULTS, STATUSES } from "./system";

const ICON_SIZE = 17;

/** The brand radios need no script: the stylesheet reads which one is checked. */
export function SystemBoard() {
  return (
    <div className="ro ro-system">
      <fieldset className="ro-brands">
        <legend>Change the brand color</legend>
        <p>One value changes here. The menu, the tabs, the forms and the product at the top of this page follow it.</p>
        <div>{BRANDS.map((name, index) => <label key={name} data-brand={name.toLowerCase()}><input type="radio" name="ro-brand" id={`ro-brand-${name.toLowerCase()}`} defaultChecked={index === 0} />{name}</label>)}</div>
      </fieldset>

      <section>
        <h3>Color, by the job it does</h3>
        <ul className="ro-colors">{COLORS.map(({ name, token, use, contrast }) => <li key={name}><span style={{ background: `var(${token})` }} /><strong>{name}</strong><p>{use}</p>{contrast && <small>Contrast {contrast}</small>}</li>)}</ul>
      </section>

      <section className="ro-type">
        <h3>One family, two scripts</h3>
        <p><span>Every song has two names</span><span lang="ar" dir="rtl">لكل أغنية اسمين</span></p>
        <small>IBM Plex Sans and IBM Plex Sans Arabic have the same weight and height, so a mixed row stays straight.</small>
      </section>

      <section>
        <h3>Status you can read without color</h3>
        <ul className="ro-meanings">{STATUSES.map(({ status, meaning }) => <li key={status}><Ring status={status} /><p>{meaning}</p></li>)}</ul>
      </section>

      <section>
        <h3>The same parts on every screen</h3>
        <div className="ro-parts">
          <div><button type="button" className="ro-button"><Plus size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" />Add release</button><button type="button" className="ro-button" data-quiet>Export</button><button type="button" className="ro-button" data-danger>Take it down</button><button type="button" className="ro-button" disabled>Not ready</button></div>
          <div className="ro-input"><label htmlFor="ro-part-good">A field</label><input id="ro-part-good" defaultValue="Ya Mesafer Wahdak" /><p>The help is always in this place.</p></div>
          <div className="ro-input"><label htmlFor="ro-part-bad">A field with a problem</label><input id="ro-part-bad" aria-invalid="true" defaultValue="4:75" /><p data-bad="true">Write it as minutes and seconds, like 4:09.</p></div>
        </div>
      </section>

      <section>
        <h3>Before and after</h3>
        <table className="ro-results">
          <thead><tr><th scope="col">On the real project</th><th scope="col">Before</th><th scope="col">After</th></tr></thead>
          <tbody>{RESULTS.map(({ what, before, after }) => <tr key={what}><th scope="row">{what}</th><td>{before}</td><td><Check size={ICON_SIZE} strokeWidth={2} aria-hidden="true" />{after}</td></tr>)}</tbody>
        </table>
      </section>
    </div>
  );
}
