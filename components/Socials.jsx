// Inline SVG socials row. Used by Hero, Nav, and Footer.

const SOCIAL_ICONS = {
  github: (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M12 0.5C5.65 0.5 0.5 5.65 0.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.78-.25.78-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.27-1.69-1.27-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.68 1.25 3.33.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.06 0 0 .97-.31 3.18 1.18.92-.26 1.91-.39 2.89-.39.98 0 1.97.13 2.89.39 2.21-1.49 3.18-1.18 3.18-1.18.62 1.59.23 2.77.11 3.06.74.81 1.18 1.84 1.18 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.05.78 2.12v3.14c0 .31.21.67.79.56C20.21 21.38 23.5 17.08 23.5 12 23.5 5.65 18.35 0.5 12 0.5z"/>
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.65-1.85 3.39-1.85 3.63 0 4.3 2.39 4.3 5.5v6.24zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46C23.21 24 24 23.23 24 22.28V1.72C24 .77 23.21 0 22.23 0z"/>
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"
            d="M3 6.2v11.6A1.2 1.2 0 0 0 4.2 19h15.6a1.2 1.2 0 0 0 1.2-1.2V6.2A1.2 1.2 0 0 0 19.8 5H4.2A1.2 1.2 0 0 0 3 6.2z"/>
      <path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
            d="M3.5 6.5l8.5 7 8.5-7"/>
    </svg>
  ),
  resume: (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"
            d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8l-5-5z"/>
      <path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"
            d="M14 3v5h5"/>
      <path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"
            d="M12 11v6m0 0l-2.2-2.2M12 17l2.2-2.2"/>
    </svg>
  ),
};

function SocialRow({ variant = "default", compact = false, showLabels = false }) {
  const cls = `socials socials--${variant}${compact ? " socials--compact" : ""}`;
  return (
    <ul className={cls} aria-label="External links">
      {SOCIALS.map((s) => (
        <li key={s.id}>
          <a
            className="social"
            href={s.href}
            {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            {...(s.download ? { download: s.download } : {})}
            aria-label={s.label}
            title={s.label}
          >
            <span className="social-icon" aria-hidden="true">{SOCIAL_ICONS[s.id]}</span>
            {showLabels ? <span className="social-label">{s.label}</span> : null}
          </a>
        </li>
      ))}
    </ul>
  );
}

Object.assign(window, { SocialRow, SOCIAL_ICONS });
