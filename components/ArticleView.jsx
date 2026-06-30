// Article reader — renders a full long-form article with math, figures, code, and references.

function InlineMath({ tex }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (window.MathJax && window.MathJax.typesetPromise && ref.current) {
      window.MathJax.typesetPromise([ref.current]).catch(()=>{});
    }
  }, [tex]);
  return <span ref={ref} className="inline-math">{`\\(${tex}\\)`}</span>;
}

function RichText({ text }) {
  const parts = [];
  const re = /\$([^$]+)\$/g;
  let last = 0, m;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push({ kind: "t", value: text.slice(last, m.index) });
    parts.push({ kind: "m", value: m[1] });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ kind: "t", value: text.slice(last) });

  const renderText = (s, i) => {
    // Split on **bold** AND on [label](url) links.
    const tokens = s.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
    return tokens.map((seg, j) => {
      if (seg.startsWith("**") && seg.endsWith("**")) {
        return <strong key={`${i}-${j}`}>{seg.slice(2, -2)}</strong>;
      }
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(seg);
      if (linkMatch) {
        return <a key={`${i}-${j}`} href={linkMatch[2]} target="_blank" rel="noopener noreferrer">{linkMatch[1]}</a>;
      }
      return <React.Fragment key={`${i}-${j}`}>{seg}</React.Fragment>;
    });
  };

  return <>{parts.map((p, i) => p.kind === "t" ? renderText(p.value, i) : <InlineMath key={i} tex={p.value} />)}</>;
}

function DisplayMath({ tex }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (window.MathJax && window.MathJax.typesetPromise && ref.current) {
      window.MathJax.typesetPromise([ref.current]).catch(()=>{});
    }
  }, [tex]);
  return <div ref={ref} className="display-math" role="math">{`\\[${tex}\\]`}</div>;
}

function ArticleFigure({ block, topic, index }) {
  const [broken, setBroken] = React.useState(false);
  if (!block.src || broken) {
    return (
      <figure className="article-figure">
        <div className="figure-placeholder" style={{ background: topicGradient(topic) }}>
          <span className="fig-label">Fig.</span>
          <span className="fig-num">{index}</span>
        </div>
        <figcaption><RichText text={block.caption || ""} /></figcaption>
      </figure>
    );
  }
  return (
    <figure className="article-figure">
      <img src={block.src} alt={block.caption || ""} loading="lazy" onError={() => setBroken(true)} />
      <figcaption><RichText text={block.caption || ""} /></figcaption>
    </figure>
  );
}

function ArticleView({ article, onBack }) {
  const content = ARTICLE_CONTENT[article.id];
  const topic = TOPICS.find(t => t.id === article.topic);

  React.useEffect(() => {
    if (window.MathJax && window.MathJax.typesetPromise) window.MathJax.typesetPromise().catch(()=>{});
  }, [article.id]);

  let figIndex = 0;

  return (
    <article className="section article-view" aria-labelledby="article-heading">
      <div className="container" style={{ maxWidth: 800 }}>
        <button className="btn btn-ghost" type="button" onClick={onBack} style={{ marginBottom: "var(--space-4)", paddingLeft: 0 }}>
          <span aria-hidden="true">←</span> All articles
        </button>
        <p className="eyebrow" style={{ marginBottom: "var(--space-3)" }}>
          {article.date} · {topic?.label}
        </p>
        <h1 id="article-heading" className="article-title">{article.title}</h1>

        {content?.heroSrc ? (
          <div className="article-hero">
            <img src={content.heroSrc} alt="" />
          </div>
        ) : (
          <div className="article-hero article-hero--glyph" style={{ background: topicGradient(article.topic) }} aria-hidden="true">
            <span>{article.glyph}</span>
          </div>
        )}

        <p className="lede">{article.dek}</p>

        {content?.topActions?.length ? (
          <div className="article-actions" role="group" aria-label="External links">
            {content.topActions.map((a, i) => (
              <a key={i}
                 className={`btn ${a.primary ? "btn-primary" : "btn-secondary"}`}
                 href={a.href}
                 target="_blank"
                 rel="noopener noreferrer">
                <span>{a.label}</span>
                <span className="arrow" aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        ) : null}

        <div className="prose">
          {content?.blocks.map((b, i) => {
            if (b.k === "p")    return <p key={i}><RichText text={b.t} /></p>;
            if (b.k === "h")    return <h3 key={i}>{b.t}</h3>;
            if (b.k === "h3")   return <h4 key={i}>{b.t}</h4>;
            if (b.k === "math") return <DisplayMath key={i} tex={b.t} />;
            if (b.k === "list") return <ul key={i}>{b.items.map((it, j) => <li key={j}><RichText text={it} /></li>)}</ul>;
            if (b.k === "fig")  {
              figIndex += 1;
              return <ArticleFigure key={i} block={b} topic={article.topic} index={figIndex} />;
            }
            if (b.k === "code") return (
              <pre key={i} className="article-code" aria-label={`Code sample${b.lang ? " (" + b.lang + ")" : ""}`}><code>{b.t}</code></pre>
            );
            return null;
          })}

          {content?.codeDownload ? (
            <div className="code-download">
              <a className="btn btn-secondary" href={`code/${content.codeDownload}`} download>
                <span>Download Python source — {content.codeDownload}</span>
                <span className="arrow" aria-hidden="true">↓</span>
              </a>
            </div>
          ) : null}

          {content?.refs?.length ? (
            <>
              <h3>References</h3>
              <ol className="article-refs">
                {content.refs.map(([text, href], i) => (
                  <li key={i}><a href={href} target="_blank" rel="noopener noreferrer">{text}</a></li>
                ))}
              </ol>
            </>
          ) : null}

          {!content && (
            <p style={{ fontStyle: "italic", color: "var(--fg-muted)" }}>
              Full content for this article is still being ported. <a href="#" onClick={(e)=>{e.preventDefault();onBack();}}>Back to articles</a>.
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

Object.assign(window, { ArticleView });
