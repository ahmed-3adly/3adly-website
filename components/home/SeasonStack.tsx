import Image from "next/image";

const SEASONS = ["season-ramadan", "white-friday", "year-end"];
const PICTURE = { width: 1600, height: 1000 };

/** The same store in three seasons, from the live website. */
export function SeasonStack({ alt }: { alt: string }) {
  return (
    <div className="hm-seasons" role="img" aria-label={alt}>
      {SEASONS.map((name) => <Image key={name} src={`/work/alkoupon/${name}.webp`} alt="" {...PICTURE} sizes="(max-width: 860px) 80vw, 520px" />)}
    </div>
  );
}
