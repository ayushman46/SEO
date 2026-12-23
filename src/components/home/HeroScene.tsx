import type { CSSProperties, ReactNode } from "react";
import { fire } from "./hero-fire";

/*
 * The drawing under the home headline: a map pin on a signal disc, fire behind it, clouds at
 * the page sides and, floating around it, the things a local business is found by.
 *
 * One unit throughout: the drawing is 335 units tall, x 0 is the middle of the page and y 335
 * the bottom of the first screen. `.doodle` in globals.css decides how big a unit is, so a
 * phone gets the same drawing closer up instead of a second one.
 */

/** Map pin, 242 tall, standing on the origin. */
const PIN = "M0 0C-28-58-72-112-72-170a72 72 0 1 1 144 0C72-112 28-58 0 0Z";

/** Speech bubble around the origin, tail at the lower right. */
const BUBBLE =
  "M-36-32H36A17 17 0 0 1 53-15V15A17 17 0 0 1 36 32H33C33 40 36 47 42 52C29 51 18 44 13 32H-36A17 17 0 0 1-53 15V-15A17 17 0 0 1-36-32Z";

/** Five-pointed star around the origin; `inner` is how deep the notches go. */
function star(r: number, inner = 0.5) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const reach = i % 2 ? r * inner : r;
    return `${(Math.cos(angle) * reach).toFixed(1)} ${(Math.sin(angle) * reach).toFixed(1)}`;
  });
  return `M${points.join("L")}Z`;
}

function Stops({ of }: { of: [offset: number, color: string, opacity?: number][] }) {
  return of.map(([offset, color, opacity]) => (
    <stop key={offset} offset={offset} stopColor={color} stopOpacity={opacity} />
  ));
}

/** A gradient that runs straight down from y1 to y2. */
function Down({ id, y1, y2, of }: { id: string; y1: number; y2: number; of: [number, string][] }) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={y1} y2={y2}>
      <Stops of={of} />
    </linearGradient>
  );
}

/* clouds */

type Lobe = [x: number, y: number, r: number];

/**
 * One row of cloud as a single outline: round lobes on a shared body. List them left to right:
 * the other way round, body and lobes turn in opposite directions and cut holes in each other.
 */
function cloud(lobes: Lobe[]) {
  const [[x0, y0], ...rest] = lobes;
  const body = `M${x0} ${y0}${rest.map(([x, y]) => `L${x} ${y}`).join("")}V420H${x0}Z`;
  const rounds = lobes.map(
    ([x, y, r]) => `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`,
  );
  return body + rounds.join("");
}

/** The body sits a little away from the fire, so a crescent of light stays on the side facing it. */
function CloudRow({
  lobes,
  rim,
  body,
  shift,
}: {
  lobes: Lobe[];
  rim: string;
  body: string;
  shift: number;
}) {
  const d = cloud(lobes);
  return (
    <>
      <path d={d} fill={rim} />
      <path d={d} fill={body} transform={`translate(${shift} 7)`} />
    </>
  );
}

/** Back row to front row: the rim from page side to fire side, then the body from top to base. */
const TONES = [
  { rim: ["#4335e0", "#7a6dff"], body: ["#3d2fe0", "#2a1fb0", "#1d1452"], top: 30 },
  { rim: ["#8f84ff", "#c3b8ff"], body: ["#7164ff", "#4a3cf0", "#2a1fb0"], top: 120 },
  { rim: ["#a89cff", "#d0c8ff"], body: ["#8478ff", "#5648f2", "#3527d6"], top: 230 },
] as const;

/* The banks at the page sides, back row first: x counts from the page edge inwards. */
// prettier-ignore
const LEFT: Lobe[][] = [
  [[-46, 128, 130], [70, 122, 56], [184, 232, 88], [250, 260, 50], [306, 294, 92], [374, 320, 60], [424, 344, 32]],
  [[-18, 238, 94], [94, 198, 90], [176, 222, 52], [214, 272, 60], [256, 312, 40]],
  [[6, 338, 102], [110, 326, 56]],
];
// prettier-ignore
const RIGHT: Lobe[][] = [
  [[-40, 118, 128], [82, 152, 76], [198, 246, 72], [252, 276, 46], [310, 296, 86], [376, 322, 56], [424, 346, 30]],
  [[-22, 214, 94], [128, 206, 76], [198, 262, 54], [242, 310, 42]],
  [[-8, 332, 96], [90, 332, 60]],
];

/* The low clouds between the banks and the disc, in page units: they hide the foot of the fire. */
// prettier-ignore
const LOW_LEFT: Lobe[] = [
  [-760, 318, 60], [-680, 330, 48], [-606, 312, 62], [-530, 322, 48], [-462, 304, 58],
  [-394, 308, 48], [-338, 298, 44], [-288, 304, 42], [-236, 322, 42], [-186, 330, 42],
];
// prettier-ignore
const LOW_RIGHT: Lobe[] = [
  [186, 330, 42], [238, 322, 42], [290, 302, 44], [346, 304, 42], [410, 300, 52],
  [472, 318, 46], [540, 312, 58], [612, 328, 46], [684, 316, 58], [760, 322, 58],
];

function Bank({ side, rows }: { side: "left" | "right"; rows: Lobe[][] }) {
  const id = `doodle-${side}`;
  return (
    <svg className={`doodle-bank doodle-bank-${side}`} viewBox="0 0 440 335">
      <defs>
        {TONES.map(({ rim, body, top }, i) => (
          <g key={top}>
            <linearGradient id={`${id}-rim-${i}`} gradientUnits="userSpaceOnUse" x1="0" x2="300">
              <Stops
                of={[
                  [0, rim[0]],
                  [1, rim[1]],
                ]}
              />
            </linearGradient>
            <linearGradient
              id={`${id}-body-${i}`}
              gradientUnits="userSpaceOnUse"
              x1="260"
              y1={top}
              x2="190"
              y2="335"
            >
              <Stops
                of={[
                  [0, body[0]],
                  [0.55, body[1]],
                  [1, body[2]],
                ]}
              />
            </linearGradient>
          </g>
        ))}
      </defs>
      <g transform={side === "right" ? "matrix(-1 0 0 1 440 0)" : undefined}>
        {rows.map((lobes, i) => (
          <CloudRow
            key={i}
            lobes={lobes}
            rim={`url(#${id}-rim-${i})`}
            body={`url(#${id}-body-${i})`}
            shift={-7}
          />
        ))}
      </g>
    </svg>
  );
}

/* the disc and the pin */

/** Drawn as true circles, then laid flat, so every dash is evenly spaced. */
function Disc() {
  return (
    <>
      <path d="M-300 0V11A300 66 0 0 0 300 11V0Z" fill="url(#doodle-side)" />
      <g transform="scale(1 .22)" fill="none">
        <circle r="300" fill="url(#doodle-face)" />
        <circle
          r="262"
          stroke="#ff7d5c"
          strokeWidth="20"
          pathLength="30"
          strokeDasharray=".66 .34"
          strokeDashoffset=".33"
        />
        <circle
          r="222"
          stroke="#6557ff"
          strokeWidth="13"
          pathLength="60"
          strokeDasharray=".5 .5"
          strokeDashoffset=".25"
        />
        <circle r="190" fill="#1d1452" stroke="#8f84ff" strokeWidth="4" />
        <g clipPath="url(#doodle-map)" stroke="#33268c">
          <path d="M-200 44L200-34M-86-200L-34 200" strokeWidth="13" />
          <path
            d="M-200 118L200 40M-200-28L200-106M-200-98L200-176M-158-200L-106 200M4-200L56 200M76-200L128 200"
            strokeWidth="6"
          />
        </g>
        <circle r="60" stroke="#ff7d5c" strokeWidth="6" />
      </g>
      <ellipse rx="299" ry="65.6" fill="none" stroke="#6557ff" strokeWidth="1.6" />
      <ellipse cy="2" rx="40" ry="9" fill="url(#doodle-shadow)" />
    </>
  );
}

function Pin() {
  return (
    <g transform="scale(.88)">
      <path d={PIN} fill="url(#doodle-pin-rim)" />
      <path d={PIN} transform="translate(0 -2) scale(.915 .972)" fill="url(#doodle-pin)" />
      <circle cy="-168" r="31" fill="#0d0926" />
      <circle cy="-168" r="25" fill="url(#doodle-pin-eye)" />
    </g>
  );
}

/* the things in the air */

/** An outline that lies outside the shape, so inner corners stay crisp. */
const RIM = {
  stroke: "#8f84ff",
  strokeWidth: 6.8,
  strokeLinejoin: "round",
  paintOrder: "stroke",
} as const;

const review = (
  <>
    <path d={BUBBLE} fill="#f6f4ef" />
    {[-33.6, -16.8, 0, 16.8, 33.6].map((x) => (
      <path
        key={x}
        d={star(7)}
        transform={`translate(${x} -11)`}
        fill="#ff7d5c"
        stroke="#ff7d5c"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    ))}
    <path d="M-34 6H32M-34 17H6" stroke="#8f84ff" strokeWidth="4.2" strokeLinecap="round" />
  </>
);
const chat = (
  <>
    <path d={BUBBLE} transform="scale(-1 1)" fill="#241a6b" {...RIM} />
    {[-22, 0, 22].map((x) => (
      <circle key={x} cx={x} r="6.4" fill="#b6a8ff" />
    ))}
  </>
);
const lens = (
  <>
    <path d="M20 20L40 40" stroke="#6557ff" strokeWidth="10.5" strokeLinecap="round" />
    <circle r="24" fill="#241a6b" stroke="#b6a8ff" strokeWidth="6.8" />
    <path
      d="M-12-3A13 13 0 0 1-2-12"
      fill="none"
      stroke="#f6f4ef"
      strokeWidth="3.4"
      strokeLinecap="round"
    />
  </>
);
const place = (
  <g transform="translate(0 35) scale(.29)">
    <path d={PIN} fill="#3ddc84" />
    <circle cy="-170" r="28" fill="#0d0926" />
  </g>
);
const spark = (
  <>
    <path
      d="M8-31C5-19 16-9 15 5C14 16 6 23-2 23C-12 23-17 15-15 5C-12-9 4-14 8-31Z"
      fill="#ff7d5c"
    />
    <path d="M3-4C1 3 8 6 7 13C6 18 2 21-2 21C-7 21-9 17-8 12C-7 6 1 4 3-4Z" fill="#ffb79d" />
  </>
);

type Spot = [x: number, y: number, scale: number];

/** `bob` picks one of three slow rhythms. Without a `narrow` spot the thing stays off narrow pages. */
type Thing = {
  name: string;
  wide: Spot;
  narrow?: Spot;
  tilt: number;
  bob: 1 | 2 | 3;
  art: ReactNode;
};

const THINGS: Thing[] = [
  {
    name: "review",
    wide: [-196, 122, 1],
    narrow: [-142, 100, 0.92],
    tilt: -8,
    bob: 1,
    art: review,
  },
  { name: "chat", wide: [208, 116, 1], narrow: [146, 92, 0.92], tilt: 8, bob: 2, art: chat },
  {
    name: "star",
    wide: [-338, 178, 1],
    tilt: -14,
    bob: 3,
    art: <path d={star(31)} fill="#241a6b" {...RIM} />,
  },
  { name: "lens", wide: [366, 18, 1], narrow: [160, 12, 0.8], tilt: -8, bob: 3, art: lens },
  { name: "place-right", wide: [476, 104, 1], tilt: 12, bob: 1, art: place },
  {
    name: "place-left",
    wide: [-476, 212, 0.9],
    narrow: [-196, 190, 0.74],
    tilt: -10,
    bob: 2,
    art: place,
  },
  {
    name: "award",
    wide: [420, 232, 1],
    narrow: [200, 176, 0.74],
    tilt: 14,
    bob: 2,
    art: (
      <path
        d={star(20, 0.52)}
        fill="#f6f4ef"
        stroke="#f6f4ef"
        strokeWidth="5"
        strokeLinejoin="round"
      />
    ),
  },
  { name: "spark-big", wide: [-356, 24, 1], narrow: [-176, 18, 0.86], tilt: 6, bob: 2, art: spark },
  { name: "spark-small", wide: [-470, 96, 0.72], tilt: -8, bob: 1, art: spark },
];

/** Each thing is its own small picture, so only these few pixels move, never the big drawing. */
function Floating({ wide, narrow, tilt, bob, art }: Thing) {
  const style = {
    "--wide-x": wide[0],
    "--wide-y": wide[1],
    "--wide-k": wide[2],
    "--narrow-x": narrow?.[0],
    "--narrow-y": narrow?.[1],
    "--narrow-k": narrow?.[2],
    "--tilt": `${tilt}deg`,
  } as CSSProperties;
  return (
    <svg
      className={`doodle-thing doodle-bob-${bob}${narrow ? "" : " doodle-wide-only"}`}
      style={style}
      viewBox="-64 -64 128 128"
    >
      {art}
    </svg>
  );
}

export function HeroScene() {
  return (
    <div aria-hidden className="doodle print:hidden">
      <div className="doodle-box">
        <div className="doodle-art">
          <svg className="doodle-middle" viewBox="-505 0 1010 335">
            <defs>
              <Down
                id="doodle-fire-back"
                y1={20}
                y2={250}
                of={[
                  [0, "#f2607a"],
                  [1, "#dc4a80"],
                ]}
              />
              <Down
                id="doodle-fire-middle"
                y1={0}
                y2={260}
                of={[
                  [0, "#ff9a76"],
                  [0.45, "#ff7d5c"],
                  [1, "#f8637c"],
                ]}
              />
              <Down
                id="doodle-fire-heart"
                y1={40}
                y2={260}
                of={[
                  [0, "#ffc4a6"],
                  [0.5, "#ffa883"],
                  [1, "#ff8a68"],
                ]}
              />
              <Down
                id="doodle-low"
                y1={255}
                y2={335}
                of={[
                  [0, "#5648f2"],
                  [1, "#2a1fb0"],
                ]}
              />
            </defs>
            <path d={fire.back} fill="url(#doodle-fire-back)" />
            <path d={fire.middle} fill="url(#doodle-fire-middle)" />
            <path d={fire.heart} fill="url(#doodle-fire-heart)" />
            <path d="M-150 298H150V345H-150Z" />
            <CloudRow lobes={LOW_LEFT} rim="#a89cff" body="url(#doodle-low)" shift={-6} />
            <CloudRow lobes={LOW_RIGHT} rim="#a89cff" body="url(#doodle-low)" shift={6} />
          </svg>
          <Bank side="left" rows={LEFT} />
          <Bank side="right" rows={RIGHT} />
          <div className="doodle-fade" />
          <svg className="doodle-middle" viewBox="-505 0 1010 335">
            <defs>
              <linearGradient id="doodle-side" gradientUnits="userSpaceOnUse" x1="-300" x2="300">
                <Stops
                  of={[
                    [0, "#4a36b8"],
                    [0.5, "#1d1452"],
                    [1, "#4a36b8"],
                  ]}
                />
              </linearGradient>
              <linearGradient id="doodle-face" x1="0" y1="0" x2="0" y2="1">
                <Stops
                  of={[
                    [0, "#3a2aa0"],
                    [0.5, "#241a6b"],
                    [1, "#150e3d"],
                  ]}
                />
              </linearGradient>
              <radialGradient id="doodle-shadow">
                <Stops
                  of={[
                    [0, "#0d0926"],
                    [0.45, "#0d0926", 0.85],
                    [1, "#0d0926", 0],
                  ]}
                />
              </radialGradient>
              <clipPath id="doodle-map">
                <circle r="188" />
              </clipPath>
              <linearGradient id="doodle-pin" x1="0" y1="0" x2="1" y2="1">
                <Stops
                  of={[
                    [0, "#4a36b8"],
                    [0.6, "#1d1452"],
                    [1, "#0d0926"],
                  ]}
                />
              </linearGradient>
              <linearGradient id="doodle-pin-rim">
                <Stops
                  of={[
                    [0, "#b6a8ff"],
                    [0.4, "#8f84ff"],
                    [0.7, "#f4588a"],
                    [1, "#ff9a76"],
                  ]}
                />
              </linearGradient>
              <linearGradient id="doodle-pin-eye" x1="0" y1="0" x2="0" y2="1">
                <Stops
                  of={[
                    [0, "#ffb79d"],
                    [1, "#ff7d5c"],
                  ]}
                />
              </linearGradient>
            </defs>
            <g className="doodle-stand">
              <g className="doodle-disc">
                <Disc />
              </g>
              <Pin />
            </g>
          </svg>
          <div className="doodle-grain" />
        </div>
        <div className="doodle-things">
          {THINGS.map((thing) => (
            <Floating key={thing.name} {...thing} />
          ))}
        </div>
      </div>
    </div>
  );
}
