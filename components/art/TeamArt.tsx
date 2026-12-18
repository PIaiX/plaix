export function TeamArt() {
  return (
    <div className="team-art" aria-hidden="true">
      <svg viewBox="0 0 80 80" role="presentation">
        <defs>
          <linearGradient id="team-bg-one" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#223148" />
            <stop offset="1" stopColor="#0b111a" />
          </linearGradient>
          <linearGradient id="team-bg-two" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#cfff83" />
            <stop offset="1" stopColor="#7fc863" />
          </linearGradient>
        </defs>
        <circle cx="40" cy="40" r="40" fill="url(#team-bg-one)" />
        <circle cx="40" cy="33" r="13" fill="#d9b89f" />
        <path d="M27 31c0-10 6-16 13-16s13 6 13 16c-2-3-6-5-13-5s-11 2-13 5z" fill="#141820" />
        <path d="M13 80c2-18 12-27 27-27s25 9 27 27z" fill="#325eff" />
        <path d="M33 53l7 12 7-12" fill="none" stroke="#d9b89f" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 80 80" role="presentation">
        <circle cx="40" cy="40" r="40" fill="url(#team-bg-two)" />
        <path d="M19 36c0-17 9-24 21-24s21 7 21 24c-5-8-12-10-21-10s-16 2-21 10z" fill="#111111" />
        <circle cx="40" cy="34" r="13" fill="#e2bda4" />
        <path d="M22 33c3-11 11-15 19-15 11 0 17 7 18 17-4-5-8-9-17-9-10 0-16 3-20 7z" fill="#111111" />
        <path d="M13 80c2-18 12-27 27-27s25 9 27 27z" fill="#111111" />
      </svg>
    </div>
  );
}
