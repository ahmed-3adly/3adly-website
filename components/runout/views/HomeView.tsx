"use client";

import Image from "next/image";

import { formatDate } from "../catalog";
import { Cover, isLocalPicture } from "../Cover";
import { isBlocked } from "../deliveries";
import { useDesk } from "../DeskProvider";
import type { ViewId } from "../menu";
import { ViewHead } from "../ViewHead";
import { FixList } from "./FixList";
import { MoneyByStore } from "./MoneyByStore";
import { StoreRings } from "./StoreRings";

const LATEST = 4;

/** The broken things come first. Totals and lists come after them. */
export function HomeView() {
  const { desk, openView } = useDesk();
  const { releases, videos, artists, deliveries, audit } = desk;
  const latest = [...releases].sort((first, second) => second.date.localeCompare(first.date)).slice(0, LATEST);
  const totals: { name: string; count: number; view: ViewId }[] = [
    { name: "releases", count: releases.length, view: "releases" },
    { name: "songs", count: releases.flatMap(({ tracks }) => tracks).length, view: "tracks" },
    { name: "videos", count: videos.length, view: "videos" },
    { name: "artists", count: artists.length, view: "artists" },
  ];

  return (
    <div className="ro-view">
      <div className="ro-list ro-home">
        <ViewHead title="Home" note="What needs you first, then everything else." />
        <FixList deliveries={deliveries.filter(isBlocked)} />
        <ul className="ro-totals">{totals.map(({ name, count, view }) => <li key={name}><button type="button" onClick={() => openView(view)}><strong>{count}</strong> {name}</button></li>)}</ul>
        <div className="ro-home-pair">
          <StoreRings />
          <MoneyByStore />
        </div>
        <section>
          <h4>Latest releases<button type="button" className="ro-link" onClick={() => openView("releases")}>See all</button></h4>
          <ul className="ro-latest">
            {latest.map(({ id, title, date, cover }) => (
              <li key={id}><button type="button" onClick={() => openView("releases", id)}>{cover ? <Image src={cover.src} alt="" width={cover.width} height={cover.height} sizes="220px" unoptimized={isLocalPicture(cover)} /> : <Cover />}<strong>{title}</strong><small>{formatDate(date)}</small></button></li>
            ))}
          </ul>
        </section>
        <section>
          <h4>Last changes<button type="button" className="ro-link" onClick={() => openView("audit")}>Open the audit log</button></h4>
          <ul className="ro-last">{audit.slice(0, LATEST).map(({ id, kind, what, who, when }) => <li key={id}><span className="ro-kind" data-kind={kind}>{kind}</span><strong>{what}</strong><small>{who}, {when}</small></li>)}</ul>
        </section>
      </div>
    </div>
  );
}
