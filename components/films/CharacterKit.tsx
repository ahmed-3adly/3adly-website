"use client";

import Image from "next/image";
import { useState } from "react";

import { type Character, CHARACTERS, SHEETS } from "./content";

export function CharacterKit() {
  const [character, setCharacter] = useState<Character>("Dana");

  return (
    <div className="vf-kit">
      <div className="vf-kinds" role="group" aria-label="Character">
        {CHARACTERS.map((name) => <button key={name} type="button" aria-pressed={name === character} onClick={() => setCharacter(name)}>{name}</button>)}
      </div>
      <ul>
        {SHEETS.map(({ id, label }) => (
          <li key={id} data-sheet={id}>
            <Image src={`/work/short-video/kit/${character.toLowerCase()}-${id}.webp`} alt={`${character}, ${label.toLowerCase()}`} width={1100} height={825} sizes="(min-width: 1024px) 600px, 90vw" />
            <p>{label}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
