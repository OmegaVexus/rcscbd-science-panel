// Science-themed geometric backdrop: hexagonal rings, atom orbits, molecule chains and waves.
function Hex({ x, y, r }: { x: number; y: number; r: number }) {
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    return `${x + r * Math.cos(a)},${y + r * Math.sin(a)}`;
  }).join(" ");
  return <polygon points={pts} />;
}

function Benzene({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <Hex x={x} y={y} r={r} />
      <circle cx={x} cy={y} r={r * 0.55} strokeDasharray="4 6" />
    </g>
  );
}

function Atom({ x, y, r, cls }: { x: number; y: number; r: number; cls: string }) {
  return (
    <g className={cls} style={{ transformOrigin: `${x}px ${y}px` }}>
      <ellipse cx={x} cy={y} rx={r} ry={r * 0.36} />
      <ellipse cx={x} cy={y} rx={r} ry={r * 0.36} transform={`rotate(60 ${x} ${y})`} />
      <ellipse cx={x} cy={y} rx={r} ry={r * 0.36} transform={`rotate(-60 ${x} ${y})`} />
      <circle cx={x} cy={y} r={r * 0.09} className="fill-primary/60" stroke="none" />
      <circle cx={x + r} cy={y} r={3} className="fill-primary" stroke="none" />
    </g>
  );
}

export function ScienceBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--bg-deep)]">
      <div className="absolute inset-0 science-glow" />
      <svg
        className="absolute inset-0 h-full w-full stroke-primary/20"
        viewBox="0 0 1440 1000"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        strokeWidth={1.2}
        aria-hidden="true"
      >
        {/* hexagon lattice fragment, top left */}
        <g className="stroke-primary/15">
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <Hex key={`${row}-${col}`} x={60 + col * 52 + (row % 2) * 26} y={70 + row * 45} r={30} />
            )),
          )}
        </g>
        <Benzene x={1290} y={160} r={70} />
        <Benzene x={1350} y={265} r={40} />
        <Atom x={210} y={760} r={120} cls="spin-slow" />
        <Atom x={1230} y={780} r={80} cls="spin-slower" />
        {/* molecule chain */}
        <g className="stroke-primary/25">
          <path d="M520 120 L600 80 L680 120 L760 80 L840 120" />
          {[[520, 120], [600, 80], [680, 120], [760, 80], [840, 120]].map(([x, y]) => (
            <circle key={`${x}`} cx={x} cy={y} r={6} className="fill-[var(--bg-deep)]" />
          ))}
        </g>
        {/* sine wave */}
        <path
          className="stroke-secondary/30"
          d="M0 520 Q 90 460 180 520 T 360 520 T 540 520 T 720 520 T 900 520 T 1080 520 T 1260 520 T 1440 520"
        />
        {/* concentric rings */}
        <g className="stroke-primary/10">
          <circle cx={720} cy={560} r={260} />
          <circle cx={720} cy={560} r={380} strokeDasharray="2 10" />
          <circle cx={720} cy={560} r={500} />
        </g>
        {/* triangle / tetrahedron */}
        <g className="stroke-primary/20 float-slow">
          <path d="M1040 420 L1110 540 L970 540 Z" />
          <path d="M1040 420 L1060 510 L1110 540 M1060 510 L970 540" strokeDasharray="3 5" />
        </g>
        <g className="stroke-primary/20 float-slow">
          <Hex x={380} y={330} r={22} />
          <Hex x={418} y={352} r={22} />
        </g>
      </svg>
      <div className="absolute top-0 left-1/4 h-96 w-96 animate-pulse rounded-full bg-secondary/20 blur-[120px]" />
      <div className="absolute right-1/4 bottom-0 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
    </div>
  );
}
