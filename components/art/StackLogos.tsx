export function StackLogos() {
  return (
    <div className="stack-logos" aria-label="Технологии: MongoDB, React, Express, Node.js">
      <div className="stack-logo stack-logo--mongo" role="img" aria-label="MongoDB">
        <svg viewBox="0 0 24 34" aria-hidden="true">
          <path d="M12 1c5 6 8 11 8 17 0 5-3 9-7 11l-1 4-1-4c-4-2-7-6-7-11 0-6 3-11 8-17z" fill="currentColor" />
          <path d="M12 7v24" stroke="#111111" strokeWidth="1.2" opacity="0.35" />
        </svg>
        <span>MongoDB.</span>
      </div>
      <div className="stack-logo stack-logo--react" role="img" aria-label="React">
        <svg viewBox="0 0 72 64" aria-hidden="true">
          <circle cx="36" cy="32" r="5" fill="currentColor" />
          <g fill="none" stroke="currentColor" strokeWidth="2.2">
            <ellipse cx="36" cy="32" rx="31" ry="12" />
            <ellipse cx="36" cy="32" rx="31" ry="12" transform="rotate(60 36 32)" />
            <ellipse cx="36" cy="32" rx="31" ry="12" transform="rotate(120 36 32)" />
          </g>
        </svg>
      </div>
      <div className="stack-logo stack-logo--express" role="img" aria-label="Express">
        <span>express</span>
      </div>
      <div className="stack-logo stack-logo--node" role="img" aria-label="Node.js">
        <svg viewBox="0 0 46 52" aria-hidden="true">
          <path d="M23 2l20 12v24L23 50 3 38V14z" fill="currentColor" opacity="0.16" />
          <path d="M23 2l20 12v24L23 50 3 38V14z" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="23" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor" fontFamily="Arial, sans-serif">JS</text>
        </svg>
        <span>node</span>
      </div>
    </div>
  );
}
