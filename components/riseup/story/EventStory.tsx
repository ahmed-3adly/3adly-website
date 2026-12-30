import Image from "next/image";

export function EventStory() {
  return (
    <section className="ru-event">
      <div>
        <h2>From the Pyramids to the Grand Egyptian Museum</h2>
        <p>I designed the app for two summits. The first was at the Pyramids of Giza in November 2021. The second was planned for 8 to 10 December 2022, then moved by a few months to prepare the museum. It opened on 16 March 2023.</p>
        <p>Big places, thousands of people and three stages at the same time. That is the problem the app had to solve.</p>
      </div>
      <figure><Image src="/work/riseup/pyramids-2021.webp" width={1600} height={960} alt="Large yellow letters, UP 21, in front of the three Pyramids of Giza, with the summit behind them" /><figcaption>RiseUp Summit 2021, Pyramids of Giza</figcaption></figure>
      <figure><Image src="/work/riseup/stand-2021.webp" width={1200} height={800} alt="Visitors at the red Extreme Solution stand, with the Pyramids behind the crowd" /><figcaption>The Extreme Solution stand in 2021</figcaption></figure>
      <figure><Image src="/work/riseup/venue-steps.webp" width={960} height={1280} alt="The grand staircase of the Grand Egyptian Museum, with statues on the steps" /><figcaption>Grand Egyptian Museum, March 2023</figcaption></figure>
    </section>
  );
}
