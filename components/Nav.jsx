// Nav component — sticky top nav with wordmark + links + CTA.

function Nav({ route, onNavigate }) {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const root = document.querySelector(".page");
    const onScroll = () => setScrolled((root?.scrollTop ?? window.scrollY) > 20);
    const el = root || window;
    el.addEventListener("scroll", onScroll);
    onScroll();
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (e, r) => { e.preventDefault(); setOpen(false); onNavigate(r); };

  const link = (id, label) => (
    <a href={`#${id}`} className={route === id ? "active" : ""} onClick={(e) => go(e, id)}
       aria-current={route === id ? "page" : undefined}>{label}</a>
  );

  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""} ${open ? "open" : ""}`} aria-label="Primary">
      <div className="container nav-inner">
        <a className="brand" href="#home" onClick={(e) => go(e, "home")} aria-label="STEMbyAbe — home">
          <span className="sigma" aria-hidden="true">Σ</span>STEM<span className="by">by</span>Abe
        </a>
        <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="nav-primary-links"
          onClick={() => setOpen(o => !o)} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? "✕" : "≡"}
        </button>
        <div id="nav-primary-links" className="nav-links">
          {link("home", "Home")}
          {link("about", "About")}
          {link("articles", "Articles")}
          {link("services", "Services")}
        </div>
        <div className="nav-socials" aria-hidden={open ? "true" : undefined}>
          <SocialRow variant="nav" compact />
        </div>
        <a href="#contact" className="nav-cta" onClick={(e) => go(e, "contact")}>Get in touch →</a>
      </div>
    </nav>
  );
}

Object.assign(window, { Nav });
