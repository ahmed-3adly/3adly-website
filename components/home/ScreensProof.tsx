import Image from "next/image";

const SCREENS = ["riseup", "campus", "runout", "throughline"];
const PICTURE = { width: 1600, height: 1200 };

/** Products designed in this job, one behind the other. */
export function ScreensProof({ alt }: { alt: string }) {
  return (
    <div className="hm-screens" role="img" aria-label={alt}>
      {SCREENS.map((name) => <Image key={name} src={`/work/${name}/thumbnail.webp`} alt="" {...PICTURE} sizes="(max-width: 860px) 70vw, 400px" />)}
    </div>
  );
}
