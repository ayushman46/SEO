import { cx } from "@/components/ui/cx";

/**
 * Blue preview illustration: a map drawn as a floor in perspective, a
 * magnifying glass that has found a review star on the left, and a map pin
 * standing on the right. White only: crisp outlines in one SVG, shading in a
 * second SVG seen through a stipple mask, which gives the printed, grainy look.
 * Rendered twice: the full width from md, and a crop around the pin on phones.
 */

const W = 1600;
const H = 520;
/** The drawing starts here; nothing sits above it. */
const TOP = 100;
const HORIZON = 215;
const VP = { x: 800, y: 40 };
const ROWS = [HORIZON, 262, 345, H];
const STEP = 250;

/** x of grid line k at height y (lines fan out from the vanishing point). */
function gx(k: number, y: number) {
  const xh = VP.x + (k - 0.5) * STEP;
  return VP.x + ((xh - VP.x) * (y - VP.y)) / (HORIZON - VP.y);
}
function tile(k: number, row: number) {
  const y1 = ROWS[row];
  const y2 = ROWS[row + 1];
  return [
    [gx(k, y1), y1],
    [gx(k + 1, y1), y1],
    [gx(k + 1, y2), y2],
    [gx(k, y2), y2],
  ]
    .map(([x, y]) => `${x.toFixed(1)},${y}`)
    .join(" ");
}
function star(cx: number, cy: number, r: number, rot = 0) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2 + (rot * Math.PI) / 180;
    const rr = i % 2 === 0 ? r : r * 0.46;
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`);
  }
  return pts.join(" ");
}

const PIN = "M0 0C-28-58-72-112-72-170a72 72 0 1 1 144 0C72-112 28-58 0 0Z";
const LINES = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6];
/** [line index, row] of the tiles that are filled in. */
const TILES: [number, number][] = [
  [0, 0],
  [-1, 1],
  [1, 1],
  [0, 2],
  [-2, 2],
  [2, 2],
  [-3, 1],
  [3, 0],
];
const PIN_AT = "translate(1330 420) scale(1.28)";
const GLASS_AT = "translate(285 250)";

/** `id` prefixes the gradient ids: the two copies must not share them (one copy is display:none). */
function Layers({ id, viewBox, className }: { id: string; viewBox: string; className?: string }) {
  const svg = { viewBox, preserveAspectRatio: "xMidYMax slice", focusable: "false" as const };
  return (
    <div className={cx("absolute inset-0", className)}>
      {/* shading, through the stipple mask */}
      <div className="stipple absolute inset-0">
        <svg {...svg} className="absolute inset-0 size-full">
          <defs>
            <linearGradient id={`${id}-lit`} x1="0" y1="0" x2="1" y2="0.3">
              <stop offset="0" stopColor="#fff" stopOpacity="1" />
              <stop offset="0.55" stopColor="#fff" stopOpacity="0.55" />
              <stop offset="1" stopColor="#fff" stopOpacity="0.12" />
            </linearGradient>
            <linearGradient id={`${id}-floor`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.75" />
              <stop offset="1" stopColor="#fff" stopOpacity="0.2" />
            </linearGradient>
            <radialGradient id={`${id}-lens`} cx="0.32" cy="0.3" r="0.8">
              <stop offset="0" stopColor="#fff" stopOpacity="0.7" />
              <stop offset="1" stopColor="#fff" stopOpacity="0.08" />
            </radialGradient>
          </defs>
          {TILES.map(([k, row]) => (
            <polygon key={`${k}-${row}`} points={tile(k, row)} fill={`url(#${id}-floor)`} />
          ))}
          {/* shadows on the floor */}
          <ellipse cx="1390" cy="428" rx="150" ry="26" fill="#fff" opacity="0.5" />
          <ellipse cx="190" cy="468" rx="170" ry="24" fill="#fff" opacity="0.4" />
          <g transform={PIN_AT}>
            <path d={PIN} fill={`url(#${id}-lit)`} />
          </g>
          <g transform={GLASS_AT}>
            <circle r="112" fill={`url(#${id}-lens)`} />
            <circle r="125" fill="none" stroke={`url(#${id}-lit)`} strokeWidth="30" />
            <path d="M-98 98L-205 205" stroke={`url(#${id}-lit)`} strokeWidth="46" strokeLinecap="round" />
            <polygon points={star(8, 4, 58, -10)} fill="#fff" />
          </g>
        </svg>
      </div>
      {/* outlines */}
      <svg {...svg} className="absolute inset-0 size-full">
        <g stroke="#fff" strokeOpacity="0.5" strokeWidth="1.5" fill="none">
          {ROWS.slice(0, 3).map((y) => (
            <path key={y} d={`M0 ${y}H${W}`} />
          ))}
          {LINES.map((k) => (
            <path key={k} d={`M${gx(k, HORIZON).toFixed(1)} ${HORIZON}L${gx(k, H).toFixed(1)} ${H}`} />
          ))}
        </g>
        <g transform={PIN_AT}>
          <path d={PIN} fill="#fff" fillOpacity="0.16" stroke="#fff" strokeWidth="2.5" />
          <circle cx="0" cy="-170" r="27" fill="#0a5cff" stroke="#fff" strokeWidth="2.5" />
          <path d="M-50-214a72 72 0 0 0-22 44" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        </g>
        <g transform={GLASS_AT}>
          <circle r="140" fill="none" stroke="#fff" strokeWidth="2.5" />
          <circle r="110" fill="none" stroke="#fff" strokeWidth="2.5" />
          <path d="M-70-62a96 96 0 0 1 60-32" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
          <polygon points={star(8, 4, 58, -10)} fill="#fff" fillOpacity="0.35" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

export function BlueScene() {
  return (
    <>
      <Layers id="bsw" viewBox={`0 ${TOP} ${W} ${H - TOP}`} className="max-md:hidden" />
      <Layers id="bsn" viewBox={`940 ${TOP} 660 ${H - TOP}`} className="md:hidden" />
    </>
  );
}
