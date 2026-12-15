const motifPosition = "absolute -translate-x-1/2 -translate-y-1/2";

function MathSymbol() {
  return (
    <svg
      viewBox="0 0 120 120"
      className={`${motifPosition} size-24 fill-primary/25 font-geist sm:size-28`}
      style={{ left: "50%", top: "14%" }}
      aria-hidden="true"
    >
      <text x="60" y="82" textAnchor="middle" fontSize="82">
        π
      </text>
    </svg>
  );
}

function AtomSymbol() {
  return (
    <svg
      viewBox="0 0 200 200"
      className={`${motifPosition} size-44 overflow-visible stroke-primary/25 sm:size-56`}
      style={{ left: "50%", top: "50%" }}
      fill="none"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <g className="spin-slow" style={{ transformOrigin: "100px 100px" }}>
        <ellipse cx="100" cy="100" rx="82" ry="29" />
        <ellipse cx="100" cy="100" rx="82" ry="29" transform="rotate(60 100 100)" />
        <ellipse cx="100" cy="100" rx="82" ry="29" transform="rotate(-60 100 100)" />
        <circle cx="100" cy="100" r="7" className="fill-primary/40" stroke="none" />
        <circle cx="182" cy="100" r="4" className="fill-primary/45" stroke="none" />
        <circle cx="59" cy="171" r="4" className="fill-primary/45" stroke="none" />
        <circle cx="59" cy="29" r="4" className="fill-primary/45" stroke="none" />
      </g>
    </svg>
  );
}

function BiologySymbol() {
  return (
    <svg
      viewBox="0 0 140 220"
      className={`${motifPosition} size-28 overflow-visible stroke-primary/25 sm:size-36`}
      style={{ left: "max(12%, calc(50% - 220px))", top: "50%" }}
      fill="none"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M35 10 C125 55 15 95 105 140 C125 150 120 185 105 210" />
      <path d="M105 10 C15 55 125 95 35 140 C15 150 20 185 35 210" />
      <g className="stroke-secondary/30">
        <path d="M51 24 H89 M38 48 H102 M32 74 H108 M43 101 H97 M61 127 H79 M42 153 H98 M29 181 H111 M35 205 H105" />
      </g>
    </svg>
  );
}

function ChemistrySymbol() {
  return (
    <svg
      viewBox="0 0 180 220"
      className={`${motifPosition} size-28 overflow-visible stroke-primary/25 sm:size-36`}
      style={{ left: "min(88%, calc(50% + 220px))", top: "50%" }}
      fill="none"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M57 18 H123 M68 18 V78 L28 177 Q20 201 46 201 H134 Q160 201 152 177 L112 78 V18" />
      <path d="M43 145 Q90 126 137 145" className="stroke-secondary/35" />
      <circle cx="72" cy="166" r="5" />
      <circle cx="108" cy="177" r="7" />
      <circle cx="94" cy="110" r="4" className="stroke-secondary/35" />
    </svg>
  );
}

function ComputerScienceSymbol() {
  const pins = [-30, -10, 10, 30];
  return (
    <svg
      viewBox="0 0 160 160"
      className={`${motifPosition} size-32 stroke-primary/25 sm:size-40`}
      style={{ left: "50%", top: "85%" }}
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="40" y="40" width="80" height="80" rx="13" />
      <rect x="61" y="61" width="38" height="38" rx="7" className="stroke-secondary/30" />
      {pins.map((offset) => (
        <path
          key={offset}
          d={`M${80 + offset} 24 V40 M${80 + offset} 120 V136 M24 ${80 + offset} H40 M120 ${80 + offset} H136`}
        />
      ))}
      <path d="M61 80 H76 L85 69 H99 M76 80 L85 91 H99" />
    </svg>
  );
}

export function ScienceBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--bg-deep)]">
      <div className="absolute inset-0 science-glow" />
      <MathSymbol />
      <AtomSymbol />
      <BiologySymbol />
      <ChemistrySymbol />
      <ComputerScienceSymbol />
      <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
    </div>
  );
}
