import type { CarKind } from "./data/cars";

interface Props {
  kind: CarKind;
  color: string;
}

interface Shape {
  /** Нижняя точка кузова */
  bottom: number;
  /** Радиус колеса */
  r: number;
  lower: string;
  cabin: string;
  glass: string;
}

const sedan: Shape = {
  bottom: 80,
  r: 13,
  lower: "M10 72Q10 62 22 60H170Q192 62 192 72V80H10Z",
  cabin: "M52 60L68 38Q71 34 77 34H120Q126 34 130 38L150 60Z",
  glass: "M60 58L72 41H97V58ZM102 58V41H120L127 44L141 58Z",
};

const shapes: Record<CarKind, Shape> = {
  sedan,
  electric: sedan,
  compact: {
    bottom: 80,
    r: 13,
    lower: "M14 72Q14 62 26 60H168Q188 62 188 72V80H14Z",
    cabin: "M44 60L58 36Q61 32 67 32H128Q136 32 140 38L158 60Z",
    glass: "M52 58L63 39H96V58ZM101 58V39H127L135 43L148 58Z",
  },
  suv: {
    bottom: 82,
    r: 15,
    lower: "M10 70Q10 56 24 54H172Q192 56 192 70V82H10Z",
    cabin: "M40 54L52 30Q55 26 61 26H146Q152 26 156 32L170 54Z",
    glass: "M48 52L58 33H92V52ZM97 52V33H144L152 38L161 52Z",
  },
  van: {
    bottom: 82,
    r: 15,
    lower: "M10 70Q10 52 24 50H172Q192 52 192 70V82H10Z",
    cabin: "M30 50L38 24Q40 20 46 20H150Q158 20 162 28L176 50Z",
    glass: "M36 48L43 27H72V48ZM77 48V27H108V48ZM113 48V27H148L156 31L168 48Z",
  },
};

const WHEELS_X = [50, 152];

// Колёса, тени и «арки» красятся через CSS (.tire, .arch, .illustration-shadow),
// чтобы рисунок читался и в светлой, и в тёмной теме.
export default function CarIllustration({ kind, color }: Props) {
  const { bottom, r, lower, cabin, glass } = shapes[kind];

  return (
    <svg viewBox="0 0 200 110" role="img" aria-hidden="true">
      <ellipse className="illustration-shadow" cx="100" cy={bottom + r} rx="84" ry="5" />
      <path d={cabin} fill={color} />
      <path d={glass} fill="#cfe0ea" />
      <path d={lower} fill={color} />
      <rect x="184" y="63" width="8" height="5" rx="2" fill="#ffe9a8" />
      <rect x="10" y="63" width="6" height="5" rx="2" fill="#e0443a" />
      {kind === "electric" && <path d="M101 63L93 73H99L96 79L106 68H100Z" fill="#fff" />}
      {WHEELS_X.map((x) => (
        <g key={x}>
          <circle className="arch" cx={x} cy={bottom} r={r + 3} />
          <circle className="tire" cx={x} cy={bottom} r={r} />
          <circle cx={x} cy={bottom} r={r * 0.45} fill="#cfd3d6" />
        </g>
      ))}
    </svg>
  );
}
