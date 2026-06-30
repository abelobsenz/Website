// Stat strip — animated counters.

function useCountUp(to, duration = 900) {
  const [v, setV] = React.useState(0);
  React.useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setV(to); return; }
    const start = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(Math.round(eased * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, duration]);
  return v;
}

function Stat({ n, suffix, label }) {
  const v = useCountUp(n, 1100);
  return (
    <div className="stat">
      <div className="n" aria-label={`${n}${suffix || ""}`}>{v}{suffix ? <sup>{suffix}</sup> : null}</div>
      <div className="lbl">{label}</div>
    </div>
  );
}

function Stats() {
  return (
    <div className="container">
      <div className="stats" role="list">
        <div role="listitem"><Stat n={8}   label="Long-form articles" /></div>
        <div role="listitem"><Stat n={100} suffix="+" label="CAP paper downloads" /></div>
        <div role="listitem"><Stat n={4}   label="Domains: math, CS, bio, ML" /></div>
        <div role="listitem"><Stat n={1}   label="Published paper (USC lab)" /></div>
      </div>
    </div>
  );
}

Object.assign(window, { Stats, Stat });
