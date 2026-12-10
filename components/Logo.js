// Renders the real Saurinku logo files from /public/Saurinku-Logos.
// Every logo is the transparent version made for dark backgrounds.

const SOURCES = {
  symbol: "/Saurinku-Logos/transparent-for-dark/svg/Saurinku-Symbol-transparent-for-dark.svg",
  master: "/Saurinku-Logos/transparent-for-dark/svg/Saurinku-Master-transparent-for-dark.svg",
  logistics:
    "/Saurinku-Logos/transparent-for-dark/svg/Saurinku-Logistics-transparent-for-dark.svg",
  data: "/Saurinku-Logos/transparent-for-dark/svg/Saurinku-Data-transparent-for-dark.svg",
  autos: "/Saurinku-Logos/transparent-for-dark/svg/Saurinku-Autos-transparent-for-dark.svg",
  foods: "/Saurinku-Logos/transparent-for-dark/svg/Saurinku-Foods-transparent-for-dark.svg",
  properties:
    "/Saurinku-Logos/transparent-for-dark/svg/Saurinku-Properties-transparent-for-dark.svg",
};

export default function Logo({ name = "symbol", className = "", alt = "" }) {
  return (
    <img
      className={`logo ${className}`.trim()}
      src={SOURCES[name] ?? SOURCES.symbol}
      alt={alt}
      width={name === "symbol" ? 258 : 352}
      height={name === "symbol" ? 188 : 282}
      loading={name === "master" || name === "symbol" ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
