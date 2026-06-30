// Service cards — dark numbered cards with math-glyph decoration.

function ServiceCard({ svc, onContact }) {
  const onKey = (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onContact(); }
  };
  return (
    <div className="svc" role="button" tabIndex={0} onClick={onContact} onKeyDown={onKey}
         aria-label={`${svc.title} — ${svc.price}${svc.unit}`}>
      <div className="deco" aria-hidden="true">{svc.glyph}</div>
      <div className="num">{svc.num}</div>
      <h3>{svc.title}</h3>
      <p>{svc.body}</p>
      <div className="price"><b>{svc.price}</b>{svc.unit}</div>
      <span className="cta">{svc.cta} <span className="arrow" aria-hidden="true">→</span></span>
    </div>
  );
}

function ServicesSection({ onContact }) {
  return (
    <section className="section services" aria-labelledby="services-heading">
      <div className="container">
        <div className="section-head">
          <div className="title">
            <p className="eyebrow">Services</p>
            <h2 id="services-heading">Let's work on something together.</h2>
          </div>
          <p className="side">
            I tutor math, CS, and physics, prep students for the SAT and ACT, build custom scientific Python tools, and help businesses fold AI into the systems they already run on. If there's something you're stuck on, let's work on it.
          </p>
        </div>
        <div className="service-grid">
          {SERVICES.map((s, i) => <ServiceCard key={i} svc={s} onContact={onContact} />)}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { ServiceCard, ServicesSection });
