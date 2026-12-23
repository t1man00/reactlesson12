import type { TableKind } from "./data/products";

interface Props {
  kind: TableKind;
  color: string;
}

const leg = "#2b2b2b";

export default function TableIllustration({ kind, color }: Props) {
  return (
    <svg viewBox="0 0 200 140" role="img" aria-hidden="true">
      <ellipse cx="100" cy="126" rx="70" ry="6" fill="rgba(0,0,0,.08)" />
      {kind === "dining" && (
        <>
          <rect x="34" y="62" width="7" height="58" fill={leg} />
          <rect x="159" y="62" width="7" height="58" fill={leg} />
          <rect x="22" y="48" width="156" height="16" rx="3" fill={color} />
        </>
      )}
      {kind === "desk" && (
        <>
          <rect x="40" y="62" width="6" height="58" fill={leg} />
          <rect x="154" y="62" width="6" height="58" fill={leg} />
          <rect x="108" y="64" width="46" height="26" rx="2" fill={color} stroke={leg} strokeWidth="2" />
          <rect x="125" y="74" width="12" height="3" rx="1.5" fill={leg} />
          <rect x="30" y="48" width="140" height="16" rx="3" fill={color} />
        </>
      )}
      {kind === "round" && (
        <>
          <rect x="97" y="64" width="6" height="52" fill={leg} />
          <ellipse cx="100" cy="118" rx="26" ry="5" fill={leg} />
          <ellipse cx="100" cy="58" rx="62" ry="14" fill={color} />
          <ellipse cx="100" cy="54" rx="62" ry="14" fill={color} stroke="#fff" strokeOpacity=".6" />
        </>
      )}
      {kind === "corner" && (
        <>
          <rect x="30" y="64" width="6" height="56" fill={leg} />
          <rect x="164" y="64" width="6" height="56" fill={leg} />
          <rect x="94" y="84" width="6" height="36" fill={leg} />
          <path d="M20 50h160v14H100v22H78V64H20z" fill={color} />
          <rect x="112" y="30" width="44" height="18" rx="2" fill="#111" />
          <rect x="130" y="48" width="8" height="4" fill="#111" />
        </>
      )}
      {kind === "folding" && (
        <>
          <path d="M52 62l48 56M148 62l-48 56" stroke={leg} strokeWidth="6" strokeLinecap="round" />
          <path d="M60 118h80" stroke={leg} strokeWidth="5" strokeLinecap="round" />
          <rect x="34" y="48" width="132" height="14" rx="3" fill={color} />
        </>
      )}
    </svg>
  );
}
