import Image from "next/image";

const SITES = ["akhbar", "koora", "fann", "hayah", "business", "khaleej", "tabkha", "belbalady", "quiz", "tv"];
const LOGO = { width: 480, height: 300 };

/** The ten sites that came out of one, with their own logos. */
export function SitesProof({ alt }: { alt: string }) {
  return (
    <div className="hm-sites" role="img" aria-label={alt}>
      <Image src="/work/dotmsr/dotmsr.webp" alt="" width={1200} height={456} sizes="320px" className="hm-first-site" />
      {SITES.map((name) => <Image key={name} src={`/work/dotmsr/${name}.webp`} alt="" {...LOGO} sizes="160px" />)}
    </div>
  );
}
