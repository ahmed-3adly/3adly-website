import { Fragment, type ReactNode } from "react";

import { getJobs } from "./content";

const DEVELOPER = 3;

const Tag = ({ children }: { children: ReactNode }) => <span className="hm-tag">{children}</span>;

/** These years were about writing code, so this chapter shows the code of its own card. */
export function CodeProof() {
  const { role, company } = getJobs("en")[DEVELOPER];

  return (
    <pre className="hm-code" dir="ltr" lang="en" aria-hidden="true">
      <Tag>{'<li class="chapter">'}</Tag>{"\n"}
      {"  "}<Tag>{"<h4>"}</Tag>{role}<Tag>{"</h4>"}</Tag>{"\n"}
      {company.split(", ").map((name) => (
        <Fragment key={name}>
          {"  "}<Tag>{"<p>"}</Tag>{name}<Tag>{"</p>"}</Tag>{"\n"}
        </Fragment>
      ))}
      <Tag>{"</li>"}</Tag><span className="hm-caret" />
    </pre>
  );
}
