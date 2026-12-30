import Image from "next/image";

import { MUSEUM } from "../sessions";

export function HomeHeader() {
  return (
    <header className="ru-home-head">
      <Image src="/work/riseup/venue-hall.webp" width={960} height={1280} alt="" className="ru-home-photo" />
      <Image src="/work/riseup/logo-white.webp" width={720} height={327} alt="RiseUp Summit" />
      <p>16 to 18 March 2023<br />{MUSEUM}</p>
    </header>
  );
}
