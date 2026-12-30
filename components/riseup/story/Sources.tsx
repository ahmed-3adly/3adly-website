const PROGRAM = [
  { name: "Day one", url: "https://www.menabytes.com/talks-day-1-riseup-summit-23/" },
  { name: "Day two", url: "https://www.menabytes.com/talks-day-2-riseup-summit-23/" },
  { name: "Speakers’ circles", url: "https://www.menabytes.com/riseup-summit-23-need-to-know/" },
  { name: "Pyramids summit", url: "https://egyptianstreets.com/2021/11/21/egypts-landmark-riseup-summit-2021-coming-to-the-pyramids/" },
  { name: "New dates", url: "https://www.menabytes.com/history-of-riseup/" },
];
const PHOTOS = [
  { name: "Museum hall", url: "https://commons.wikimedia.org/wiki/File:%D8%A7%D9%84%D9%85%D8%AA%D8%AD%D9%81_%D8%A7%D9%84%D9%85%D8%B5%D8%B1%D9%8A_%D8%A7%D9%84%D9%83%D8%A8%D9%8A%D8%B1_16.jpg" },
  { name: "Museum stairs", url: "https://commons.wikimedia.org/wiki/File:%D8%A7%D9%84%D9%85%D8%AA%D8%AD%D9%81_%D8%A7%D9%84%D9%85%D8%B5%D8%B1%D9%8A_%D8%A7%D9%84%D9%83%D8%A8%D9%8A%D8%B1_13.jpg" },
];
const LICENSE = { name: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" };

function Links({ items }: { items: { name: string; url: string }[] }) {
  return items.map(({ name, url }) => <a key={name} href={url} target="_blank" rel="noopener noreferrer">{name}</a>);
}

export function Sources() {
  return (
    <section className="ru-sources" aria-label="Sources">
      <p>What is real in the app: the titles, speakers, stages, days and times come from the published program (MENAbytes). I shortened the descriptions. The seat counts and codes are samples, and day three is not shown because its program is no longer public.</p>
      <p><Links items={PROGRAM} /></p>
      <p>Museum photos by John.GGVV, resized, cropped and tinted <Links items={[...PHOTOS, LICENSE]} /></p>
    </section>
  );
}
