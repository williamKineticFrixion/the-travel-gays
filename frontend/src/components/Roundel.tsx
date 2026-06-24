interface RoundelProps {
  size?: number;
  id?: string;
}

const PLANE =
  "M50,8 C53,8 54.5,12 55,18 L55.5,40 C55.5,42 56,43 58,44 L90,62 C92,63 92.5,64 92.5,66 L92.5,69 " +
  "C92.5,71 91,71.5 89,71 L58,63 C56.5,62.7 56,63.5 56,65 L55.5,82 C55.5,83 56,83.5 57.5,84.3 " +
  "L70,91 C71,91.6 71.5,92.2 71.5,93.5 L71.5,95 C71.5,96.3 70.5,96.7 69,96.2 L53,91.5 " +
  "C51.5,91 51,91.8 51,93 L50.7,98 C50.6,99 50.3,99.5 50,99.5 C49.7,99.5 49.4,99 49.3,98 " +
  "L49,93 C49,91.8 48.5,91 47,91.5 L31,96.2 C29.5,96.7 28.5,96.3 28.5,95 L28.5,93.5 " +
  "C28.5,92.2 29,91.6 30,91 L42.5,84.3 C44,83.5 44.5,83 44.5,82 L44,65 C44,63.5 43.5,62.7 42,63 " +
  "L11,71 C9,71.5 7.5,71 7.5,69 L7.5,66 C7.5,64 8,63 10,62 L42,44 C44,43 44.5,42 44.5,40 " +
  "L45,18 C45.5,12 47,8 50,8 Z";

const SPARKLE =
  "M0,-6 C0.7,-2 2,-0.7 6,0 C2,0.7 0.7,2 0,6 C-0.7,2 -2,0.7 -6,0 C-2,-0.7 -0.7,-2 0,-6 Z";

export default function Roundel({ size = 200, id = "a" }: RoundelProps) {
  const top = `${id}-top`;
  const bot = `${id}-bot`;
  const clip = `${id}-clip`;

  return (
    <svg
      className="roundel"
      width={size}
      height={size}
      viewBox="0 0 240 240"
      role="img"
      aria-label="The Travel Gays emblem"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <clipPath id={clip}>
          <circle cx="120" cy="120" r="70" />
        </clipPath>
        <path id={top} d="M 34 120 A 86 86 0 0 1 206 120" fill="none" />
        <path id={bot} d="M 28 120 A 92 92 0 0 0 212 120" fill="none" />
      </defs>

      <circle cx="120" cy="120" r="112" fill="#FBF6EA" stroke="#14323D" strokeWidth="3.5" />
      <circle cx="120" cy="120" r="103" fill="none" stroke="#14323D" strokeWidth="1.5" />

      <text fontFamily="Fraunces, serif" fontWeight="600" fontSize="20.5" letterSpacing="1.2" fill="#14323D">
        <textPath href={`#${top}`} startOffset="50%" textAnchor="middle">
          THE TRAVEL GAYS
        </textPath>
      </text>
      <text fontFamily="Figtree, sans-serif" fontWeight="700" fontSize="11.5" letterSpacing="3.2" fill="#14323D">
        <textPath href={`#${bot}`} startOffset="50%" textAnchor="middle">
          TIPS · TRIPS · COMMUNITY
        </textPath>
      </text>

      <path d={SPARKLE} transform="translate(27,120) scale(0.9)" fill="#CB5E37" />
      <path d={SPARKLE} transform="translate(213,120) scale(0.9)" fill="#CB5E37" />

      <g clipPath={`url(#${clip})`}>
        <circle cx="120" cy="120" r="70" fill="#FBF6EA" />
        <g transform="rotate(-20 120 120)">
          <rect x="6" y="116" width="228" height="13" fill="#E9A427" />
          <rect x="6" y="131" width="228" height="13" fill="#CB5E37" />
          <rect x="6" y="146" width="228" height="13" fill="#A8412A" />
          <rect x="6" y="161" width="228" height="18" fill="#2E7F71" />
        </g>
        <g transform="translate(73,72) scale(0.95) rotate(-16 50 52)">
          <path d={PLANE} fill="#FBF6EA" stroke="#14323D" strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="50" y1="17" x2="50" y2="58" stroke="#14323D" strokeWidth="1.4" opacity="0.5" />
        </g>
      </g>
    </svg>
  );
}
