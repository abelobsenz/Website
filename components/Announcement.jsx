// Site-wide slim announcement banner — currently the arXiv paper.
// Sits at the very top of the page, above the sticky nav. The user can dismiss
// it; the dismissal is remembered in localStorage so it does not nag.

const ANNOUNCE_KEY = "sba.announce.v1";

function Announcement({ onOpenArticle }) {
  const [dismissed, setDismissed] = React.useState(() => {
    try { return localStorage.getItem(ANNOUNCE_KEY) === "1"; } catch (e) { return false; }
  });
  if (dismissed) return null;

  const dismiss = () => {
    setDismissed(true);
    try { localStorage.setItem(ANNOUNCE_KEY, "1"); } catch (e) {}
  };

  const openArticle = (e) => {
    if (!ANNOUNCEMENT.articleId) return;
    e.preventDefault();
    if (typeof onOpenArticle === "function") onOpenArticle(ANNOUNCEMENT.articleId);
  };

  return (
    <aside className="announce" role="region" aria-label="Site announcement">
      <div className="announce-inner">
        <span className="announce-pill" aria-hidden="true">
          <span className="announce-dot" />
          {ANNOUNCEMENT.pill}
        </span>
        <span className="announce-text">
          <a href={`#article-${ANNOUNCEMENT.articleId}`} className="announce-title" onClick={openArticle}>
            {ANNOUNCEMENT.title}
          </a>
          <span className="announce-meta" aria-hidden="true">{ANNOUNCEMENT.meta}</span>
        </span>
        <a className="announce-cta" href={ANNOUNCEMENT.href} target="_blank" rel="noopener noreferrer">
          Read on arXiv <span className="arrow" aria-hidden="true">→</span>
        </a>
      </div>
      <button type="button" className="announce-close" onClick={dismiss} aria-label="Dismiss announcement">✕</button>
    </aside>
  );
}

Object.assign(window, { Announcement });
