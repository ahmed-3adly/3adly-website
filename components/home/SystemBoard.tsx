import { alkouponTheme, PALETTE, RADII } from "@/components/alkoupon/tokens";

/** Real colours and corners of AlKoupon, read from the same file as its own page. */
export function SystemBoard({ alt }: { alt: string }) {
  return (
    <div className="hm-system" role="img" aria-label={alt} style={alkouponTheme}>
      <span className="hm-shapes">{RADII.map(({ token }) => <span key={token} style={{ borderRadius: `var(${token})` }} />)}</span>
      <span className="hm-colours">{PALETTE.map(({ token }) => <span key={token} style={{ background: `var(${token})` }} />)}</span>
    </div>
  );
}
