"use client";

import { useState, type ChangeEvent } from "react";
import Image from "next/image";
import { ImagePlus } from "lucide-react";

import type { Picture } from "../catalog";
import { isLocalPicture } from "../Cover";

interface CoverPickerProps {
  picture?: Picture;
  onPick: (picture: Picture, fileName: string) => void;
}

const BEST_WIDTH = 3000;
const ICON_SIZE = 22;

/** The size is checked here, not days later when a store refuses it. */
export function CoverPicker({ picture, onPick }: CoverPickerProps) {
  const [message, setMessage] = useState(`Any picture from your computer. It stays in your browser.`);
  const handleChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const { width, height } = await createImageBitmap(file);
      onPick({ src: URL.createObjectURL(file), width, height, alt: `Cover from ${file.name}` }, file.name);
      setMessage(width < BEST_WIDTH ? `${width} pixels wide. Apple Music and Spotify ask for ${BEST_WIDTH}, so they would refuse this one.` : `${width} pixels wide. Every store takes this size.`);
    } catch {
      setMessage("This file is not a picture we can read. Try JPG or PNG.");
    }
  };

  return (
    <div className="ro-cover-picker">
      <label>
        {picture ? <Image src={picture.src} alt={picture.alt} width={picture.width} height={picture.height} sizes="96px" unoptimized={isLocalPicture(picture)} /> : <ImagePlus size={ICON_SIZE} strokeWidth={1.5} aria-hidden="true" />}
        <span>{picture ? "Change the cover" : "Choose a cover"}</span>
        <input type="file" accept="image/*" onChange={handleChange} />
      </label>
      <p role="status">{message}</p>
    </div>
  );
}
