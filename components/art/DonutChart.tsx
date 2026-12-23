const legend = [
  { label: "За сложной технической разработкой", color: "#d596e7" },
  { label: "За реализацией оригинальной идеи", color: "#0b78ff" },
  { label: "Повторно", color: "#39b961" },
  { label: "По рекомендации", color: "#b0d4fd" },
];

export function DonutChart() {
  return (
    <div
      className="stats-chart"
      role="img"
      aria-label="100+ реализованных проектов. К нам обращаются: за сложной технической разработкой, за реализацией оригинальной идеи, повторно, по рекомендации."
    >
      <div className="stats-chart__canvas" aria-hidden="true">
        <svg
          className="stats-chart__rings"
          viewBox="0 0 605 314"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M503.518 156.659C503.518 134.139 498.001 111.962 487.449 92.0668C476.898 72.1715 461.633 55.1641 442.99 42.5316C424.346 29.899 402.892 22.026 380.503 19.601C358.114 17.1759 335.472 20.2726 314.556 28.6203L365.658 156.659H503.518Z"
            fill="url(#stats-grad-green)"
          />
          <path
            d="M375.205 283.019C405.918 280.698 434.734 267.271 456.267 245.248C477.799 223.225 490.573 194.113 492.201 163.356L365.658 156.659L375.205 283.019Z"
            fill="url(#stats-grad-lightblue)"
          />
          <path
            d="M217.619 183.168C223.881 218.135 242.318 249.757 269.663 272.431C297.009 295.105 331.498 307.367 367.019 307.045L365.657 156.659L217.619 183.168Z"
            fill="url(#stats-grad-blue)"
          />
          <path
            d="M300.485 14.2008C269.885 28.1999 244.607 51.6794 228.391 81.1638C212.175 110.648 205.884 144.57 210.448 177.909L365.659 156.659L300.485 14.2008Z"
            fill="url(#stats-grad-pink)"
          />
          <circle cx="365.658" cy="156.659" r="93.5" fill="var(--bg)" />
          <g fill="currentColor">
            <path d="M157.108 136.048C157.108 138.994 159.496 141.382 162.441 141.382C165.387 141.382 167.775 138.994 167.775 136.048C167.775 133.103 165.387 130.715 162.441 130.715C159.496 130.715 157.108 133.103 157.108 136.048ZM225.754 135.048H162.441V137.048H225.754V135.048Z" />
            <path d="M188.667 267.544C188.667 270.49 191.054 272.878 194 272.878C196.946 272.878 199.333 270.49 199.333 267.544C199.333 264.599 196.946 262.211 194 262.211C191.054 262.211 188.667 264.599 188.667 267.544ZM281 266.544H194V268.544H281V266.544Z" />
            <path d="M470.002 265.768C467.745 267.661 467.451 271.025 469.344 273.282C471.238 275.538 474.602 275.832 476.858 273.939C479.115 272.046 479.409 268.682 477.516 266.425C475.622 264.169 472.258 263.875 470.002 265.768ZM474.196 269.211L443.413 232.524L441.881 233.81L472.664 270.496L474.196 269.211Z" />
            <path d="M502.667 86C502.667 88.9455 505.054 91.3333 508 91.3333C510.946 91.3333 513.333 88.9455 513.333 86C513.333 83.0545 510.946 80.6667 508 80.6667C505.054 80.6667 502.667 83.0545 502.667 86ZM508 85H448V87H508V85Z" />
          </g>
          <defs>
            <linearGradient id="stats-grad-green" x1="365.658" y1="18.7993" x2="365.658" y2="294.519" gradientUnits="userSpaceOnUse">
              <stop stopColor="#25d765" />
              <stop offset="1" stopColor="#1c8d40" />
            </linearGradient>
            <linearGradient id="stats-grad-lightblue" x1="365.658" y1="29.9395" x2="365.658" y2="283.379" gradientUnits="userSpaceOnUse">
              <stop stopColor="#c0dcff" />
              <stop offset="0.76" stopColor="#8fb7ff" />
              <stop offset="1" stopColor="#2c63ff" />
            </linearGradient>
            <linearGradient id="stats-grad-blue" x1="365.657" y1="6.26636" x2="365.657" y2="307.052" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0a7cff" />
              <stop offset="1" stopColor="#1749e8" />
            </linearGradient>
            <linearGradient id="stats-grad-pink" x1="365.659" y1="0" x2="365.659" y2="313.318" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ffb1f3" />
              <stop offset="1" stopColor="#c87de5" />
            </linearGradient>
          </defs>
        </svg>

        <span className="stats-chart__label stats-chart__label--tl">
          За сложной технической разработкой
        </span>
        <span className="stats-chart__label stats-chart__label--bl">
          За реализацией оригинальной идеи
        </span>
        <span className="stats-chart__label stats-chart__label--tr">Повторно</span>
        <span className="stats-chart__label stats-chart__label--br">По рекомендации</span>
        <span className="stats-chart__center">
          <strong>100+</strong>
          <span>реализованных проектов</span>
        </span>
      </div>

      <ul className="stats-chart__legend" aria-hidden="true">
        {legend.map((item) => (
          <li key={item.label}>
            <i style={{ background: item.color }} />
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
