import type { Tone, VesselKind } from "@/lib/catalog";

export const toneWash: Record<Tone, string> = {
  clay: "#f3ddd4",
  sage: "#e4eee6",
  sand: "#f4ead7",
  mist: "#e5eeee",
  ink: "#e3e7eb",
  honey: "#f7ecd4",
  rose: "#f7e6e2",
};

const toneBody: Record<Tone, string> = {
  clay: "#c4785a",
  sage: "#6d8b78",
  sand: "#d7c29a",
  mist: "#b5caca",
  ink: "#455562",
  honey: "#c99645",
  rose: "#e2b1a8",
};

const CAP = "#1b1613";

export function Vessel({
  tone,
  vessel,
  className,
}: {
  tone: Tone;
  vessel: VesselKind;
  className?: string;
}) {
  const body = toneBody[tone];
  return (
    <svg viewBox="0 0 160 220" className={className} aria-hidden="true">
      <ellipse cx="80" cy="202" rx="34" ry="6" fill="#1b1613" opacity="0.08" />
      {vessel === "jar" && <Jar body={body} />}
      {vessel === "bottle" && <Bottle body={body} />}
      {vessel === "tube" && <Tube body={body} />}
      {vessel === "pump" && <Pump body={body} />}
    </svg>
  );
}

function Jar({ body }: { body: string }) {
  return (
    <g>
      <rect x="50" y="46" width="60" height="16" rx="4" fill={CAP} />
      <rect x="46" y="64" width="68" height="104" rx="18" fill={body} />
      <path d="M62 78v72" stroke="white" strokeOpacity="0.4" strokeWidth="3" fill="none" />
    </g>
  );
}

function Bottle({ body }: { body: string }) {
  return (
    <g>
      <rect x="70" y="24" width="20" height="26" rx="5" fill={CAP} />
      <rect x="62" y="48" width="36" height="8" rx="2" fill={CAP} />
      <path
        d="M54 60h52l10 20v74a16 16 0 0 1-16 16H60a16 16 0 0 1-16-16V80l10-20z"
        fill={body}
      />
      <path d="M66 78v78" stroke="white" strokeOpacity="0.4" strokeWidth="3" fill="none" />
    </g>
  );
}

function Tube({ body }: { body: string }) {
  return (
    <g>
      <rect x="58" y="34" width="44" height="16" rx="4" fill={CAP} />
      <path d="M64 50h32l16 118a12 12 0 0 1-12 12H60a12 12 0 0 1-12-12L64 50z" fill={body} />
      <path d="M78 64v100" stroke="white" strokeOpacity="0.35" strokeWidth="3" fill="none" />
    </g>
  );
}

function Pump({ body }: { body: string }) {
  return (
    <g>
      <rect x="86" y="26" width="28" height="8" rx="2" fill={CAP} />
      <rect x="74" y="32" width="14" height="18" rx="2" fill={CAP} />
      <rect x="60" y="48" width="40" height="10" rx="2" fill={CAP} />
      <path
        d="M52 62h56l8 18v72a16 16 0 0 1-16 16H60a16 16 0 0 1-16-16V80l8-18z"
        fill={body}
      />
      <path d="M66 80v74" stroke="white" strokeOpacity="0.4" strokeWidth="3" fill="none" />
    </g>
  );
}
