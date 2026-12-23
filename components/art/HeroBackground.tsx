const blobs = [
  { id: 1, fill: "#0077FF", cx: "10%", cy: "200%", rx: "24%", ry: "42%" },
  { id: 2, fill: "#CFFF83", cx: "115%", cy: "113%", rx: "24%", ry: "42%" },
  { id: 3, fill: "#0077FF", cx: "-6%", cy: "-20%", rx: "24%", ry: "42%" },
  { id: 4, fill: "#CFFF83", cx: "20%", cy: "140%", rx: "20%", ry: "35%" },
];

function BlobField({ variant }: { variant: "desktop" | "mobile" }) {
  const mobile = variant === "mobile";
  return (
    <svg
      className={`hero-bg__svg hero-bg__${variant}`}
      viewBox={mobile ? "0 0 350 440" : "0 0 1780 800"}
      preserveAspectRatio="xMaxYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        {blobs.map((blob) => (
          <filter
            key={blob.id}
            id={`hero-blur-${variant}-${blob.id}`}
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation={mobile ? 50 : 120} />
          </filter>
        ))}
      </defs>
      {blobs.map((blob) => (
        <g key={blob.id} filter={`url(#hero-blur-${variant}-${blob.id})`}>
          <ellipse
            className={`hero-blob hero-blob--${blob.id}`}
            fill={blob.fill}
            cx={blob.cx}
            cy={blob.cy}
            rx={blob.rx}
            ry={blob.ry}
          />
        </g>
      ))}
    </svg>
  );
}

export function HeroBackground() {
  return (
    <div className="hero-bg" aria-hidden="true">
      <BlobField variant="desktop" />
      <BlobField variant="mobile" />
    </div>
  );
}
