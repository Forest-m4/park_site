const CX = 210;
const CY = 196;
const R = 164;
const CABINS = 12;

type Cabin = {
  index: number;
  x: number;
  y: number;
  tone: 'cream' | 'red' | 'green';
  color: string;
};

const cabins: Cabin[] = Array.from({ length: CABINS }, (_, index) => {
  const angle = (index / CABINS) * Math.PI * 2 - Math.PI / 2;
  const tone: Cabin['tone'] = index % 6 === 0 ? 'red' : index % 6 === 3 ? 'green' : 'cream';
  return {
    index,
    x: CX + Math.cos(angle) * R,
    y: CY + Math.sin(angle) * R,
    tone,
    color: tone === 'red' ? '#d41f21' : tone === 'green' ? '#289305' : '#f5efe3',
  };
});

const spokes = Array.from({ length: CABINS }, (_, index) => {
  const angle = (index / CABINS) * Math.PI * 2 - Math.PI / 2;
  return {
    index,
    x1: CX + Math.cos(angle) * 16,
    y1: CY + Math.sin(angle) * 16,
    x2: CX + Math.cos(angle) * (R - 10),
    y2: CY + Math.sin(angle) * (R - 10),
  };
});

type FerrisWheelProps = {
  className?: string;
};

/**
 * Линейное «колесо обозрения» для hero.
 * Вращается от прокрутки страницы через CSS-переменную --fw-angle
 * (её выставляет Hero в scroll-обработчике), кабинки при этом
 * остаются вертикальными.
 */
export function FerrisWheel({ className = '' }: FerrisWheelProps) {
  return (
    <svg
      viewBox="0 0 420 420"
      className={className}
      role="presentation"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
    >
      <defs>
        <radialGradient id="fw-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f5efe3" stopOpacity="0.16" />
          <stop offset="52%" stopColor="#f5efe3" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#f5efe3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={CX} cy={CY} r="214" fill="url(#fw-glow)" stroke="none" />

      {/* опоры и основание */}
      <g opacity="0.55" strokeLinecap="round">
        <path d={`M${CX} ${CY} L140 392`} strokeWidth="1.4" />
        <path d={`M${CX} ${CY} L280 392`} strokeWidth="1.4" />
        <path d="M150 318 L270 318" strokeWidth="1" opacity="0.7" />
        <path d="M126 392 L294 392" strokeWidth="1.6" />
        <path d="M154 392 L146 402" strokeWidth="1" opacity="0.5" />
        <path d="M266 392 L274 402" strokeWidth="1" opacity="0.5" />
      </g>

      {/* орбита */}
      <circle
        cx={CX}
        cy={CY}
        r="184"
        strokeWidth="0.8"
        strokeDasharray="1 9"
        opacity="0.35"
      />

      {/* вращающаяся часть */}
      <g className="fw-rotor">
        <circle cx={CX} cy={CY} r={R} strokeWidth="1.3" />
        <circle cx={CX} cy={CY} r={R - 9} strokeWidth="0.8" opacity="0.45" />

        {spokes.map((spoke) => (
          <line
            key={`spoke-${spoke.index}`}
            x1={spoke.x1}
            y1={spoke.y1}
            x2={spoke.x2}
            y2={spoke.y2}
            strokeWidth="0.8"
            opacity="0.55"
          />
        ))}

        {cabins.map((cabin) => (
          <g key={`cabin-${cabin.index}`} transform={`translate(${cabin.x} ${cabin.y})`}>
            <g className="fw-cabin">
              <line x1="0" y1="0" x2="0" y2="7" strokeWidth="1" opacity="0.6" />
              {cabin.tone === 'cream' ? (
                <>
                  <rect
                    x="-8.5"
                    y="7"
                    width="17"
                    height="15"
                    rx="4"
                    fill="rgba(20,22,17,0.35)"
                    strokeWidth="0.9"
                  />
                  <line x1="-4" y1="14" x2="4" y2="14" strokeWidth="0.7" opacity="0.4" />
                </>
              ) : (
                <>
                  <rect x="-8.5" y="7" width="17" height="15" rx="4" fill={cabin.color} stroke="none" />
                  <rect
                    x="-6"
                    y="9.5"
                    width="12"
                    height="3"
                    rx="1.5"
                    fill="#f5efe3"
                    opacity="0.28"
                    stroke="none"
                  />
                </>
              )}
            </g>
          </g>
        ))}

        {/* огоньки на ободе */}
        {cabins.map((cabin) => (
          <circle
            key={`light-${cabin.index}`}
            cx={cabin.x}
            cy={cabin.y}
            r="2.1"
            fill={cabin.color}
            stroke="none"
            className="fw-light"
            style={{ animationDelay: `${cabin.index * 0.32}s` }}
          />
        ))}
      </g>

      {/* ступица */}
      <circle cx={CX} cy={CY} r="17" strokeWidth="1.2" fill="rgba(20,22,17,0.4)" />
      <circle cx={CX} cy={CY} r="8" strokeWidth="0.8" opacity="0.7" />
      <circle cx={CX} cy={CY} r="3" fill="#d41f21" stroke="none" />
    </svg>
  );
}
