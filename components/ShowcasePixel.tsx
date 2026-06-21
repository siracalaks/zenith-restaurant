export default function ShowcasePixel() {
  const slug = process.env.NEXT_PUBLIC_SHOWCASE_SLUG;
  const cc   = process.env.NEXT_PUBLIC_CC_URL ?? "https://cc.siracai.de";
  if (!slug) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${cc}/api/showcase/pixel?slug=${encodeURIComponent(slug)}`}
      width="1"
      height="1"
      style={{ position: "absolute", opacity: 0, pointerEvents: "none" }}
      alt=""
    />
  );
}
