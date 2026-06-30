// Math-flavored animations for STEMbyAbe.
// RootsConstellation: SVG roots of unity drawn in the hero, a visual reference to Article 1.
// ConjugateGlyph:     article-card glyph that splits on hover (the two complex conjugates).

function RootsConstellation({ n = 17, size = 420 }) {
  const prefersReduced = React.useMemo(
    () => typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );
  const r = size * 0.38;
  const cx = size / 2, cy = size / 2;

  const roots = React.useMemo(() => {
    const arr = [];
    for (let k = 0; k < n; k++) {
      const theta = (2 * Math.PI * k) / n - Math.PI / 2;
      const x = Math.round((cx + r * Math.cos(theta)) * 100) / 100;
      const y = Math.round((cy + r * Math.sin(theta)) * 100) / 100;
      arr.push({ k, x, y });
    }
    return arr;
  }, [n, r, cx, cy]);

  const chords = [];
  for (let k = 1; k <= Math.floor((n - 1) / 2); k++) {
    const p1 = roots[k], p2 = roots[n - k];
    chords.push({ from: roots[0], to: p1, pair: p2, k });
  }

  return (
    <svg
      className={`roots-svg ${prefersReduced ? "rsvg-still" : ""}`}
      viewBox={`0 0 ${size} ${size}`}
      width={size} height={size}
      role="presentation"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="rootsGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(242,149,58,0.12)" />
          <stop offset="100%" stopColor="rgba(242,149,58,0)" />
        </radialGradient>
      </defs>

      <circle cx={cx} cy={cy} r={r}
              fill="url(#rootsGlow)"
              stroke="rgba(236,238,246,0.14)" strokeWidth="0.8" />

      <g className="rsvg-chords">
        {chords.flatMap(({ from, to, pair, k }) => {
          const upLen = Math.hypot(to.x - from.x, to.y - from.y);
          const loLen = Math.hypot(pair.x - from.x, pair.y - from.y);
          return [
            <line key={`u${k}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                  className="rsvg-chord"
                  stroke="rgba(242,149,58,0.55)" strokeWidth="0.9"
                  style={{
                    strokeDasharray: upLen, strokeDashoffset: upLen,
                    animationDelay: `${120 + k * 60}ms`,
                  }} />,
            <line key={`l${k}`} x1={from.x} y1={from.y} x2={pair.x} y2={pair.y}
                  className="rsvg-chord"
                  stroke="rgba(92,200,215,0.45)" strokeWidth="0.9"
                  style={{
                    strokeDasharray: loLen, strokeDashoffset: loLen,
                    animationDelay: `${140 + k * 60}ms`,
                  }} />,
          ];
        })}
      </g>

      <g className="rsvg-roots">
        {roots.map(({ k, x, y }) => (
          <circle key={k} cx={x} cy={y} r={k === 0 ? 3.4 : 2.1}
                  className="rsvg-root"
                  fill={k === 0 ? "var(--signal-500)" : "rgba(236,238,246,0.75)"}
                  style={{ animationDelay: `${k * 40}ms` }} />
        ))}
      </g>
    </svg>
  );
}

function ConjugateGlyph({ glyph, className = "" }) {
  return (
    <span className={`cg ${className}`} aria-hidden="true">
      <span className="cg-a">{glyph}</span>
      <span className="cg-b">{glyph}</span>
    </span>
  );
}

Object.assign(window, { RootsConstellation, ConjugateGlyph });
