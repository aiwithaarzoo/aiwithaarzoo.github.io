/** Emerald "AJ" insignia with a slowly rotating ring of text (replaces the reference's watermark image). */
export const Emblem: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 200 200" className={className} aria-label="AJ insignia">
    <defs>
      <linearGradient id="goldG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#D9FBE8" />
        <stop offset="0.5" stopColor="#2FBF71" />
        <stop offset="1" stopColor="#0F4A2B" />
      </linearGradient>
      <path id="ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
    </defs>
    <circle cx="100" cy="100" r="92" fill="none" stroke="url(#goldG)" strokeWidth="1" opacity="0.6" />
    <circle cx="100" cy="100" r="56" fill="none" stroke="url(#goldG)" strokeWidth="0.75" opacity="0.5" />
    <g style={{ transformOrigin: '100px 100px', animation: 'spin 30s linear infinite' }}>
      <text fill="#2FBF71" fontSize="11" letterSpacing="4.2" fontFamily="Montserrat, sans-serif" fontWeight="500">
        <textPath href="#ring">ONE PROMPT AT A TIME ✦ AI WITH AARZOO ✦ </textPath>
      </text>
    </g>
    <text
      x="100"
      y="117"
      textAnchor="middle"
      fill="url(#goldG)"
      fontSize="52"
      fontFamily="'Bebas Neue', sans-serif"
      letterSpacing="2"
    >
      AJ
    </text>
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </svg>
);
