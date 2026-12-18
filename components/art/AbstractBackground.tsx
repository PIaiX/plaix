export function AbstractBackground({
  id,
  tone = "dark",
}: {
  id: string;
  tone?: "dark" | "cta";
}) {
  const prefix = `abstract-${id}`;
  const bright = tone === "cta";

  return (
    <div className="abstract-bg" aria-hidden="true">
      <svg viewBox="0 0 1600 800" preserveAspectRatio="xMidYMid slice" role="presentation">
        <defs>
          <linearGradient id={`${prefix}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#05070b" />
            <stop offset="0.55" stopColor="#070a11" />
            <stop offset="1" stopColor="#0a1420" />
          </linearGradient>
          <radialGradient id={`${prefix}-blue`} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#1c54ff" stopOpacity="0.72" />
            <stop offset="0.55" stopColor="#0d2f79" stopOpacity="0.36" />
            <stop offset="1" stopColor="#05070b" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${prefix}-violet`} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#7448ff" stopOpacity="0.56" />
            <stop offset="0.6" stopColor="#32206c" stopOpacity="0.25" />
            <stop offset="1" stopColor="#05070b" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${prefix}-teal`} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#14a899" stopOpacity="0.42" />
            <stop offset="0.6" stopColor="#0b4d4e" stopOpacity="0.16" />
            <stop offset="1" stopColor="#05070b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${prefix}-ribbon-blue`} x1="0" y1="0" x2="1" y2="0.6">
            <stop offset="0" stopColor="#2a55ff" stopOpacity="0" />
            <stop offset="0.28" stopColor="#3f6dff" stopOpacity="0.9" />
            <stop offset="0.6" stopColor="#1bc5d9" stopOpacity="0.8" />
            <stop offset="1" stopColor="#b9e95f" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${prefix}-ribbon-violet`} x1="0.1" y1="0" x2="1" y2="0.8">
            <stop offset="0" stopColor="#b66dff" stopOpacity="0" />
            <stop offset="0.35" stopColor="#9b60ff" stopOpacity="0.8" />
            <stop offset="0.7" stopColor="#4f9dff" stopOpacity="0.7" />
            <stop offset="1" stopColor="#3dffd0" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${prefix}-ribbon-lime`} x1="0" y1="0.8" x2="1" y2="0">
            <stop offset="0" stopColor="#8fdc5a" stopOpacity="0" />
            <stop offset="0.4" stopColor="#a8f56e" stopOpacity="0.8" />
            <stop offset="0.75" stopColor="#5b7dff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#5b7dff" stopOpacity="0" />
          </linearGradient>
          <pattern id={`${prefix}-dots`} width="72" height="72" patternUnits="userSpaceOnUse">
            <circle cx="1.3" cy="1.3" r="1.1" fill="#ffffff" fillOpacity="0.18" />
          </pattern>
          <filter id={`${prefix}-blur-lg`} x="-30%" y="-60%" width="160%" height="220%">
            <feGaussianBlur stdDeviation="24" />
          </filter>
          <filter id={`${prefix}-blur-md`} x="-30%" y="-60%" width="160%" height="220%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>

        <rect width="1600" height="800" fill={`url(#${prefix}-bg)`} />
        <rect width="1600" height="800" fill={`url(#${prefix}-dots)`} opacity="0.5" />

        <ellipse cx="120" cy="120" rx="520" ry="430" fill={`url(#${prefix}-blue)`} opacity={bright ? 0.92 : 0.8} />
        <ellipse cx="1320" cy="540" rx="470" ry="370" fill={`url(#${prefix}-blue)`} opacity={bright ? 0.72 : 0.52} />
        <ellipse cx="770" cy="120" rx="400" ry="260" fill={`url(#${prefix}-violet)`} opacity={bright ? 0.52 : 0.36} />
        <ellipse cx="1180" cy="140" rx="300" ry="250" fill={`url(#${prefix}-teal)`} opacity={bright ? 0.64 : 0.44} />

        <g fill="none" strokeLinecap="round" filter={`url(#${prefix}-blur-lg)`}>
          <path d="M-80 610C200 440 310 690 540 520S880 170 1120 340s330 310 590 110" stroke={`url(#${prefix}-ribbon-blue)`} strokeWidth="84" opacity="0.5" />
          <path d="M-40 180C270 30 430 300 690 180S1090 20 1270 230s250 340 450 220" stroke={`url(#${prefix}-ribbon-violet)`} strokeWidth="66" opacity="0.42" />
          <path d="M340 860C470 560 640 760 850 530s330-120 550 20 330 230 500 70" stroke={`url(#${prefix}-ribbon-lime)`} strokeWidth="46" opacity="0.38" />
        </g>

        <g fill="none" strokeLinecap="round">
          <path d="M-80 610C200 440 310 690 540 520S880 170 1120 340s330 310 590 110" stroke={`url(#${prefix}-ribbon-blue)`} strokeWidth="2.4" opacity="0.7" />
          <path d="M-70 650C210 500 330 730 570 570S920 240 1160 390s320 270 570 80" stroke="#2072ff" strokeWidth="1" opacity="0.38" />
          <path d="M-40 180C270 30 430 300 690 180S1090 20 1270 230s250 340 450 220" stroke={`url(#${prefix}-ribbon-violet)`} strokeWidth="2" opacity="0.6" />
          <path d="M-30 140C280 0 450 260 710 140S1100-20 1290 190s260 360 460 240" stroke="#8d6aff" strokeWidth="1" opacity="0.34" />
          <path d="M340 860C470 560 640 760 850 530s330-120 550 20 330 230 500 70" stroke={`url(#${prefix}-ribbon-lime)`} strokeWidth="1.8" opacity="0.6" />
          <path d="M80 760C250 610 360 560 490 610s160 160 330 70" stroke="#5e75ff" strokeWidth="1.2" opacity="0.5" />
          <path d="M960 640c92-95 193-133 300-87s90 116 188 100" stroke="#a8f56e" strokeWidth="1" opacity="0.42" />
        </g>

        <g fill="none" strokeLinecap="round" filter={`url(#${prefix}-blur-md)`}>
          <path d="M500 520c100-150 190-240 300-290" stroke="#2c52ff" strokeWidth="12" opacity="0.35" />
          <path d="M1110 340c110 65 180 180 228 300" stroke="#1ac3d0" strokeWidth="9" opacity="0.3" />
        </g>
      </svg>
    </div>
  );
}
