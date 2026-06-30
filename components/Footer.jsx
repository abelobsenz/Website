// Footer — centered, single-row link strip.

function Footer({ onNavigate }) {
  const go = (e, r) => { e.preventDefault(); onNavigate(r); };
  return (
    <footer className="footer" aria-labelledby="footer-brand">
      <div className="big-sigma" aria-hidden="true">Σ</div>
      <div className="container footer-inner">
        <a id="footer-brand" className="brand" href="#home" onClick={(e) => go(e, "home")} aria-label="STEMbyAbe — home">
          <span className="sigma" aria-hidden="true">Σ</span>STEM<span className="by">by</span>Abe
        </a>
        <p className="footer-tagline">Research, writing, and software by Abraham Lobsenz — a Jack Byrne Scholar at Dartmouth who genuinely loves this stuff.</p>

        <div className="footer-socials">
          <SocialRow variant="footer" showLabels />
        </div>

        <nav aria-label="Footer">
          <ul className="footer-links">
            <li><a href="#home"     onClick={(e) => go(e, "home")}>Home</a></li>
            <li><a href="#about"    onClick={(e) => go(e, "about")}>About</a></li>
            <li><a href="#articles" onClick={(e) => go(e, "articles")}>Articles</a></li>
            <li><a href="#services" onClick={(e) => go(e, "services")}>Services</a></li>
            <li><a href="#contact"  onClick={(e) => go(e, "contact")}>Contact</a></li>
          </ul>
        </nav>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Abraham Lobsenz</span>
          <span>Westport, CT</span>
          <span>Σ ∈ &#123;me&#125;</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Footer });
