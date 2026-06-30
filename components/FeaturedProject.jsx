// Featured project — surfaces the most recent GitHub repo on the home page.

function FeaturedProject() {
  return (
    <section className="section featured-section" aria-labelledby="featured-heading">
      <div className="container">
        <div className="section-head">
          <div className="title">
            <p className="eyebrow">Code · GitHub</p>
            <h2 id="featured-heading">Latest project.</h2>
          </div>
          <p className="side">What I'm currently shipping on <a href="https://github.com/abelobsenz" target="_blank" rel="noopener noreferrer">github.com/abelobsenz</a>. Updated whenever I push something I'm not embarrassed by.</p>
        </div>

        <article className="featured-project" aria-labelledby="fp-name">
          <div className="fp-grid">
            <div className="fp-body">
              <p className="fp-meta">
                <span className="fp-lang-dot" aria-hidden="true" />
                {FEATURED_PROJECT.language} · pushed {FEATURED_PROJECT.updated}
              </p>
              <h3 id="fp-name" className="fp-name">
                <span className="fp-slash" aria-hidden="true">abelobsenz / </span>{FEATURED_PROJECT.name}
              </h3>
              <p className="fp-blurb">{FEATURED_PROJECT.blurb}</p>
              <ul className="fp-tags" aria-label="Tags">
                {FEATURED_PROJECT.tags.map((t) => (
                  <li key={t} className="fp-tag">{t}</li>
                ))}
              </ul>
              <div className="fp-actions">
                <a className="btn btn-primary" href={FEATURED_PROJECT.url} target="_blank" rel="noopener noreferrer">
                  View on GitHub <span className="arrow" aria-hidden="true">→</span>
                </a>
                <a className="btn btn-secondary fp-btn-on-dark" href="https://github.com/abelobsenz?tab=repositories" target="_blank" rel="noopener noreferrer">
                  All repositories
                </a>
              </div>
            </div>

            <div className="fp-deco" aria-hidden="true">
              <svg viewBox="0 0 200 200" className="fp-mark" focusable="false">
                <defs>
                  <linearGradient id="fpGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#F2953A" stopOpacity="0.55"/>
                    <stop offset="100%" stopColor="#5CC8D7" stopOpacity="0.25"/>
                  </linearGradient>
                </defs>
                <g fill="none" stroke="url(#fpGrad)" strokeWidth="1.2">
                  {Array.from({length: 14}).map((_, i) => {
                    const r = 18 + i * 6;
                    return <circle key={i} cx="100" cy="100" r={r} opacity={0.6 - i*0.03} />;
                  })}
                </g>
                <g fill="#F2953A">
                  {Array.from({length: 12}).map((_, i) => {
                    const a = (i / 12) * Math.PI * 2;
                    const r = 78;
                    return <circle key={i} cx={100 + r * Math.cos(a)} cy={100 + r * Math.sin(a)} r="2.4" opacity="0.85"/>;
                  })}
                </g>
                <text x="100" y="108" textAnchor="middle" fontFamily="'JetBrains Mono', monospace"
                      fontSize="14" fontWeight="700" fill="#FBF8F3" letterSpacing="2">
                  {"</>"}
                </text>
              </svg>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

Object.assign(window, { FeaturedProject });
