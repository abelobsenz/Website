// Hero — dark surface with grid bg, roots-of-unity constellation, and headline.

function Hero({ onNavigate }) {
  const go = (e, r) => { e.preventDefault(); onNavigate(r); };
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="grid-bg" aria-hidden="true" />

      <div className="hero-constellation hero-constellation--behind" aria-hidden="true">
        <RootsConstellation n={17} size={720} />
      </div>

      <div className="container hero-inner">
        <p className="eyebrow hero-eyebrow">Dartmouth College · Jack Byrne Scholar</p>
        <h1 id="hero-heading" className="hero-head" style={{letterSpacing:'0'}}>
          I <em>love</em> the things I don't yet understand.
        </h1>
        <p className="lede hero-lede" style={{letterSpacing:'0'}}>
          I'm Abraham Lobsenz, a Jack Byrne Scholar at Dartmouth studying math and computer science.
          This site is where I share what I've figured out, and where I offer help to students and teams trying to figure things out too.
        </p>
        <div className="cta-row hero-ctas">
          <a className="btn btn-primary btn-lg" style={{letterSpacing:'0'}} href="#articles" onClick={(e) => go(e, "articles")}>
            Read the articles <span className="arrow" aria-hidden="true">→</span>
          </a>
          <a className="btn btn-secondary btn-lg" style={{letterSpacing:'0'}} href="#services" onClick={(e) => go(e, "services")}>
            Hire me
          </a>
          <a className="btn btn-ghost btn-lg hero-resume" style={{letterSpacing:'0'}}
             href="assets/Abraham_Lobsenz_Resume.pdf" download="Abraham_Lobsenz_Resume.pdf">
            Download résumé <span className="arrow" aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="hero-socials">
          <SocialRow variant="on-dark" compact />
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Hero });
