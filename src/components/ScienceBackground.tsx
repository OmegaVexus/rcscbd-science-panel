function Atom({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g className="spin-slow" style={{ transformOrigin: `${x}px ${y}px` }}>
      <ellipse cx={x} cy={y} rx={r} ry={r * 0.36} />
      <ellipse cx={x} cy={y} rx={r} ry={r * 0.36} transform={`rotate(60 ${x} ${y})`} />
      <ellipse cx={x} cy={y} rx={r} ry={r * 0.36} transform={`rotate(-60 ${x} ${y})`} />
      <circle cx={x} cy={y} r={r * 0.075} className="fill-primary/50" stroke="none" />
      <circle cx={x + r} cy={y} r={4} className="fill-primary/60" stroke="none" />
    </g>
  );
}

function Dna({ x, y }: { x: number; y: number }) {
  const height = 340;
  const amplitude = 54;
  const strand = (direction: 1 | -1) => {
    const points = Array.from({ length: 49 }, (_, index) => {
      const progress = index / 48;
      const px = x + direction * Math.sin(progress * Math.PI * 4) * amplitude;
      const py = y + progress * height;
      return `${index === 0 ? "M" : "L"}${px.toFixed(2)} ${py.toFixed(2)}`;
    });
    return points.join(" ");
  };

  return (
    <g className="stroke-primary/25">
      <path d={strand(1)} />
      <path d={strand(-1)} />
      {Array.from({ length: 11 }, (_, index) => {
        const progress = (index + 0.5) / 11;
        const offset = Math.sin(progress * Math.PI * 4) * amplitude;
        const py = y + progress * height;
        return <line key={index} x1={x + offset} y1={py} x2={x - offset} y2={py} className="stroke-secondary/25" />;
      })}
    </g>
  );
}

function Flask({ x, y }: { x: number; y: number }) {
  return (
    <g className="stroke-primary/25" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x - 34} ${y} H${x + 34} M${x - 22} ${y} V${y + 100} L${x - 78} ${y + 245} Q${x - 88} ${y + 278} ${x - 55} ${y + 278} H${x + 55} Q${x + 88} ${y + 278} ${x + 78} ${y + 245} L${x + 22} ${y + 100} V${y}`} />
      <path d={`M${x - 55} ${y + 205} Q${x} ${y + 185} ${x + 55} ${y + 205}`} className="stroke-secondary/35" />
      <circle cx={x - 20} cy={y + 232} r={5} />
      <circle cx={x + 19} cy={y + 245} r={8} />
      <circle cx={x + 5} cy={y + 155} r={4} className="stroke-secondary/30" />
    </g>
  );
}

function CircuitChip({ x, y }: { x: number; y: number }) {
  const pins = [-30, -10, 10, 30];
  return (
    <g className="stroke-primary/25" strokeLinecap="round" strokeLinejoin="round">
      <rect x={x - 48} y={y - 48} width={96} height={96} rx={14} />
      <rect x={x - 25} y={y - 25} width={50} height={50} rx={8} className="stroke-secondary/30" />
      {pins.map((offset) => (
        <g key={offset}>
          <path d={`M${x + offset} ${y - 68} V${y - 48} M${x + offset} ${y + 48} V${y + 68} M${x - 68} ${y + offset} H${x - 48} M${x + 48} ${y + offset} H${x + 68}`} />
        </g>
      ))}
      <path d={`M${x - 25} ${y} H${x - 8} L${x + 5} ${y - 13} H${x + 25} M${x - 8} ${y} L${x + 5} ${y + 13} H${x + 25}`} />
      <circle cx={x - 8} cy={y} r={3} className="fill-primary/40" stroke="none" />
    </g>
  );
}

export function ScienceBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--bg-deep)]">
      <div className="absolute inset-0 science-glow" />
      <svg
        className="absolute inset-0 h-full w-full stroke-primary/20"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        strokeWidth={1.35}
        aria-hidden="true"
      >
        <g className="stroke-primary/10">
          <circle cx={500} cy={485} r={225} />
          <circle cx={500} cy={485} r={310} strokeDasharray="3 12" />
          <path d="M500 120 V190 M500 780 V865" strokeDasharray="2 9" />
        </g>

        <text
          x={500}
          y={250}
          textAnchor="middle"
          className="fill-primary/25 font-geist"
          stroke="none"
          fontSize={32}
          letterSpacing={12}
        >
          ∑ π ∫ √x
        </text>

        <Dna x={185} y={315} />
        <Atom x={500} y={485} r={142} />
        <Flask x={815} y={330} />
        <CircuitChip x={500} y={805} />

        <g className="fill-primary/35" stroke="none">
          <circle cx={320} cy={210} r={3} />
          <circle cx={680} cy={210} r={3} />
          <circle cx={245} cy={790} r={3} />
          <circle cx={755} cy={790} r={3} />
        </g>
      </svg>
      <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
    </div>
  );
}
