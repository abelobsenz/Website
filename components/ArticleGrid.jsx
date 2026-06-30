// Article card + grid + filter chips.

function ArticleCard({ article, onOpen }) {
  const coverSrc = `assets/articles/article-${article.id}.jpg`;
  const onClick = (e) => { e.preventDefault(); onOpen(article); };
  const onKey = (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen(article); }
  };
  return (
    <a className="card" href={`#article-${article.id}`} onClick={onClick} onKeyDown={onKey}
       aria-label={`${article.title} — ${article.date}`}>
      <div className="thumb thumb--image" style={{ background: topicGradient(article.topic) }}>
        <img src={coverSrc} alt="" loading="lazy" onError={(e)=>{e.currentTarget.style.display='none';}} />
        <span className="thumb-glyph" aria-hidden="true"><ConjugateGlyph glyph={article.glyph} /></span>
      </div>
      <div className="body">
        <div className="meta">
          <span>{article.date}</span>
          <span className="sep" aria-hidden="true">·</span>
          <span>{TOPICS.find(t => t.id === article.topic)?.label || article.topic}</span>
        </div>
        <h3>{article.title}</h3>
        <p>{article.dek}</p>
        <span className="read">Read article <span className="arrow" aria-hidden="true">→</span></span>
      </div>
    </a>
  );
}

function FilterBar({ active, onChange }) {
  return (
    <div className="filter-bar" role="tablist" aria-label="Filter articles by topic">
      {TOPICS.map(t => (
        <button key={t.id}
          type="button"
          role="tab"
          aria-selected={active === t.id}
          className={`chip ${active === t.id ? "on" : ""}`}
          onClick={() => onChange(t.id)}>
          {t.glyph && <span className="g" aria-hidden="true" style={{ color: active === t.id ? "var(--signal-300)" : t.color }}>{t.glyph}</span>}
          {t.label}
        </button>
      ))}
    </div>
  );
}

function ArticleGrid({ onOpen, initialFilter = "all" }) {
  const [filter, setFilter] = React.useState(initialFilter);
  const list = filter === "all" ? ARTICLES : ARTICLES.filter(a => a.topic === filter);
  return (
    <>
      <FilterBar active={filter} onChange={setFilter} />
      <div className="article-grid">
        {list.map(a => <ArticleCard key={a.id} article={a} onOpen={onOpen} />)}
      </div>
      {list.length === 0 && <p style={{color:"var(--fg-subtle)",fontFamily:"var(--font-mono)",fontSize:".85rem"}}>No articles in that topic yet.</p>}
    </>
  );
}

Object.assign(window, { ArticleCard, ArticleGrid, FilterBar });
