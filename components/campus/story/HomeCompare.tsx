"use client";

import { useState } from "react";

import { CampusPhone } from "../CampusPhone";
import { SERVICES } from "../services";

const VERSIONS = [{ id: "before", name: "Twelve icons" }, { id: "after", name: "The next step" }] as const;
type VersionId = (typeof VERSIONS)[number]["id"];

export function HomeCompare() {
  const [version, setVersion] = useState<VersionId>("before");
  return (
    <div className="cp-compare">
      <div className="cp-switch" role="group" aria-label="First page">{VERSIONS.map(({ id, name }) => <button key={id} type="button" aria-pressed={id === version} onClick={() => setVersion(id)}>{name}</button>)}</div>
      {version === "after" ? <CampusPhone moment="lunch" label="New first page, working" /> : (
        <div className="cp-phone cp-before" role="img" aria-label="Sketch of the first idea: a banner and twelve equal icons">
          <div className="cp-before-banner" />
          <p>Services</p>
          <ul>{SERVICES.map(({ id, name, icon: Icon }) => <li key={id}><Icon size={26} strokeWidth={1.5} aria-hidden="true" />{name}</li>)}</ul>
        </div>
      )}
    </div>
  );
}
