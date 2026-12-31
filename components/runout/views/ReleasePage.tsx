"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, FileCode2, Pencil, Send } from "lucide-react";

import { AskDelete } from "../AskDelete";
import { formatDate, getTotalLength, type Release } from "../catalog";
import { Cover, isLocalPicture } from "../Cover";
import { useDesk } from "../DeskProvider";
import { saveReleaseXml } from "../files";
import { Tabs } from "../Tabs";
import { toCount } from "../words";
import { ReleaseForm } from "./ReleaseForm";
import { ReleaseTab, RELEASE_TABS, type ReleaseTabName } from "./ReleaseTab";
import { SendForm } from "./SendForm";
import { TrackForm } from "./TrackForm";

type Task = { name: "edit" } | { name: "send" } | { name: "track"; trackId?: string };

interface ReleasePageProps {
  release: Release;
  onBack: () => void;
}

const ICON_SIZE = 17;

export function ReleasePage({ release, onBack }: ReleasePageProps) {
  const { desk, dispatch } = useDesk();
  const [tab, setTab] = useState<ReleaseTabName>("Songs");
  const [task, setTask] = useState<Task | null>(null);
  const { id, title, titleAr, artist, kind, genre, rights, upc, date, cover, tracks, documents, notes, custom } = release;
  const deliveries = desk.deliveries.filter(({ releaseId }) => releaseId === id);
  const close = () => setTask(null);
  const facts = [["UPC", upc], ["Type", kind], ["Genre", genre], ["Release date", formatDate(date)], ["Length", getTotalLength(tracks)], ["Rights", rights], ...desk.fields.filter(({ entity }) => entity === "Releases").map((field) => [field.name, custom[field.id] ?? "Empty"])];

  return (
    <div className="ro-view" data-open={Boolean(task)}>
      <div className="ro-list">
        <button type="button" className="ro-back" onClick={onBack}><ArrowLeft size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" />All releases</button>
        <header className="ro-release">
          {cover ? <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} sizes="240px" unoptimized={isLocalPicture(cover)} /> : <Cover />}
          <div>
            <h3>{title}</h3>
            <p><span lang="ar" dir="rtl">{titleAr}</span><span>{artist}</span></p>
            <div className="ro-tools">
              <button type="button" className="ro-button" onClick={() => setTask({ name: "send" })}><Send size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" />Send to stores</button>
              <button type="button" className="ro-button" data-quiet onClick={() => setTask({ name: "edit" })}><Pencil size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" />Edit</button>
              <button type="button" className="ro-button" data-quiet onClick={() => saveReleaseXml(release)}><FileCode2 size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" />XML</button>
            </div>
          </div>
        </header>
        <dl className="ro-fact-grid">{facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd className="ro-code">{value}</dd></div>)}</dl>
        <Tabs label="Details" names={RELEASE_TABS} active={tab} counts={{ Songs: tracks.length, Videos: desk.videos.filter(({ releaseId }) => releaseId === id).length, Stores: deliveries.length, Papers: documents.length, Notes: notes.length }} onPick={setTab} />
        <ReleaseTab key={tab} name={tab} release={release} deliveries={deliveries} onTrack={(trackId) => setTask({ name: "track", trackId })} onSend={() => setTask({ name: "send" })} />
        <div className="ro-release-end">
          {deliveries.length
            ? <p className="ro-small">This release went to a store, so its history stays. To remove it from a store, open Stores.</p>
            : <AskDelete label="Delete this release" confirm="Delete release" warning={`${title} leaves the catalog with ${toCount(tracks.length, "songs")}.`} onConfirm={() => { onBack(); dispatch({ type: "delete-release", id }); }} />}
        </div>
      </div>
      {task?.name === "edit" && <ReleaseForm release={release} onSaved={close} onClose={close} />}
      {task?.name === "send" && <SendForm releases={[release]} onSent={() => { close(); setTab("Stores"); }} onClose={close} />}
      {task?.name === "track" && <TrackForm key={task.trackId ?? "new"} releaseId={id} track={tracks.find((track) => track.id === task.trackId)} onClose={close} />}
    </div>
  );
}
