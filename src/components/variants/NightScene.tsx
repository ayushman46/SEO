/**
 * Night preview illustration: a map pin standing on a signal dish, coral fire
 * behind it, indigo cloud banks at the sides, and the things a local business
 * is found by (review stars, questions, small pins) thrown into the air.
 * Flat shapes plus one film-grain layer. Decorative; the parent is aria-hidden.
 */

function star(cx: number, cy: number, r: number, rot = 0) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2 + (rot * Math.PI) / 180;
    const rr = i % 2 === 0 ? r : r * 0.46;
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`);
  }
  return pts.join(" ");
}

/** Teardrop pin with its tip at the origin, 240 tall. */
const PIN = "M0 0C-28-58-72-112-72-170a72 72 0 1 1 144 0C72-112 28-58 0 0Z";

const CLOUD_BACK: [number, number, number][] = [
  [-30, 430, 150],
  [150, 520, 170],
  [330, 610, 150],
  [60, 640, 200],
];
const CLOUD_FRONT: [number, number, number][] = [
  [-20, 540, 130],
  [120, 450, 105],
  [230, 560, 120],
  [380, 660, 110],
  [40, 660, 160],
];
const CLOUD_LIGHT: [number, number, number][] = [
  [95, 420, 62],
  [-40, 500, 70],
  [215, 525, 66],
];

function CloudBank({ flip = false }: { flip?: boolean }) {
  return (
    <g transform={flip ? "translate(1600 0) scale(-1 1)" : undefined}>
      {CLOUD_BACK.map(([x, y, r]) => (
        <circle key={`b${x}`} cx={x} cy={y} r={r} fill="#2a1fb0" />
      ))}
      {CLOUD_FRONT.map(([x, y, r]) => (
        <circle key={`f${x}`} cx={x} cy={y} r={r} fill="url(#ns-cloud)" />
      ))}
      {CLOUD_LIGHT.map(([x, y, r]) => (
        <circle key={`l${x}`} cx={x} cy={y} r={r} fill="#8f84ff" opacity="0.55" />
      ))}
    </g>
  );
}

export function NightScene() {
  return (
    <>
      <svg
        viewBox="0 200 1600 440"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 size-full"
        focusable="false"
      >
        <defs>
          <linearGradient id="ns-fire" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff9a76" />
            <stop offset="0.55" stopColor="#ff7d5c" />
            <stop offset="1" stopColor="#f4588a" />
          </linearGradient>
          <linearGradient id="ns-cloud" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6557ff" />
            <stop offset="1" stopColor="#3527d6" />
          </linearGradient>
          <linearGradient id="ns-pin" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4a36b8" />
            <stop offset="0.6" stopColor="#1d1452" />
            <stop offset="1" stopColor="#0d0926" />
          </linearGradient>
          <radialGradient id="ns-dish" cx="0.5" cy="0.4" r="0.6">
            <stop offset="0" stopColor="#3a2aa0" />
            <stop offset="1" stopColor="#120c33" />
          </radialGradient>
        </defs>

        {/* fire */}
        <g transform="translate(-280 128) scale(1.35 0.8)">
        <path
          fill="url(#ns-fire)"
          d="M250 640C226 520 322 474 352 372c40 76 74 56 96-16 52 62 74-56 150-132 12 92 80 104 102 22 40 52 62-70 100-142 42 84 80 176 112 134 40 80 90 62 100-18 70 82 92 180 142 130 20 80 70 92 100 30 40 92 112 152 96 260Z"
        />
        <path fill="url(#ns-fire)" d="M585 170c10-34 34-46 40-80 22 40 12 70-8 92-14 6-26 2-32-12Z" />
        <path fill="url(#ns-fire)" d="M1090 150c-6-30 10-52 12-80 26 30 28 62 12 84-10 6-20 4-24-4Z" />
        <path fill="url(#ns-fire)" d="M405 300c2-24 18-34 20-58 18 26 16 50 2 66-10 2-18 0-22-8Z" />

        </g>

        <CloudBank />
        <CloudBank flip />

        {/* signal dish */}
        <ellipse cx="800" cy="653" rx="440" ry="158" fill="#0d0926" />
        <ellipse cx="800" cy="644" rx="430" ry="152" fill="url(#ns-dish)" />
        <ellipse cx="800" cy="644" rx="372" ry="130" fill="none" stroke="#ff7d5c" strokeWidth="30" strokeDasharray="46 30" />
        <ellipse cx="800" cy="644" rx="372" ry="130" fill="none" stroke="#120c33" strokeWidth="2" />
        <ellipse cx="800" cy="644" rx="296" ry="103" fill="none" stroke="#6557ff" strokeWidth="22" strokeDasharray="30 34" />
        <ellipse cx="800" cy="644" rx="222" ry="77" fill="#150e3d" stroke="#8f84ff" strokeWidth="3" />
        <ellipse cx="800" cy="644" rx="132" ry="46" fill="#241a6b" />
        <ellipse cx="800" cy="648" rx="70" ry="20" fill="#0d0926" opacity="0.7" />

        {/* the pin */}
        <g transform="translate(800 644) scale(1.28)">
          <path d={PIN} fill="url(#ns-pin)" />
          <path d="M-52-212a72 72 0 0 0-20 42c0 40 22 78 46 116" fill="none" stroke="#b6a8ff" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
          <circle cx="0" cy="-170" r="27" fill="#ff9a76" />
          <circle cx="0" cy="-170" r="27" fill="none" stroke="#0d0926" strokeWidth="4" />
        </g>

        {/* thrown into the air */}
        <g transform="translate(0 130)">
        <g className="float-a">
          <polygon points={star(505, 330, 44, -14)} fill="#241a6b" stroke="#8f84ff" strokeWidth="4" strokeLinejoin="round" />
          <g transform="translate(1085 300) rotate(12)">
            <rect x="-66" y="-42" width="132" height="84" rx="26" fill="#241a6b" stroke="#8f84ff" strokeWidth="4" />
            <path d="M-30 40l-10 30 38-30Z" fill="#241a6b" stroke="#8f84ff" strokeWidth="4" strokeLinejoin="round" />
            <circle cx="-28" cy="0" r="8" fill="#b6a8ff" />
            <circle cx="0" cy="0" r="8" fill="#b6a8ff" />
            <circle cx="28" cy="0" r="8" fill="#b6a8ff" />
          </g>
        </g>
        <g className="float-b">
          <polygon points={star(1200, 455, 34, 18)} fill="#f6f4ef" />
          <polygon points={star(650, 190, 24, 8)} fill="#1d1452" />
          <g transform="translate(395 470) rotate(-18) scale(0.36)">
            <path d={PIN} fill="#3ddc84" />
            <circle cx="0" cy="-170" r="27" fill="#0d0926" />
          </g>
          <g transform="translate(985 165) rotate(-20)">
            <circle r="30" fill="none" stroke="#1d1452" strokeWidth="11" />
            <path d="M22 22l30 30" stroke="#1d1452" strokeWidth="13" strokeLinecap="round" />
          </g>
        </g>
        <g className="float-c">
          <polygon points={star(590, 440, 26, -24)} fill="#f6f4ef" />
          <polygon points={star(1010, 420, 22, 30)} fill="#241a6b" stroke="#8f84ff" strokeWidth="3" strokeLinejoin="round" />
          <g transform="translate(1265 300) rotate(16) scale(0.3)">
            <path d={PIN} fill="#3ddc84" />
            <circle cx="0" cy="-170" r="27" fill="#0d0926" />
          </g>
          <g transform="translate(700 300) rotate(-10)">
            <rect x="-46" y="-30" width="92" height="60" rx="20" fill="#f6f4ef" />
            <path d="M14 28l8 24-30-24Z" fill="#f6f4ef" />
            <path d="M-22 0h44" stroke="#1d1452" strokeWidth="7" strokeLinecap="round" />
          </g>
        </g>
        </g>
      </svg>
      <div className="film-grain absolute inset-0" />
      {/* the scene sinks into the page colour at the very bottom */}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-[#08080a] to-transparent" />
    </>
  );
}
