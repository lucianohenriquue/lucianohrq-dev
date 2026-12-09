import { useEffect, useState } from 'react';
import { CONTENT, LINKS, STACK_ITEMS } from './data/portfolio';

function SunIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('lucianohrq-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore storage errors
    }
    return 'light';
  });

  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('lucianohrq-lang');
      if (saved === 'pt' || saved === 'en') return saved;
    } catch {
      // ignore storage errors
    }
    return 'pt';
  });

  const copy = CONTENT[lang];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('lucianohrq-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = copy.htmlLang;
    document.title = copy.title;
    try {
      localStorage.setItem('lucianohrq-lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, copy.htmlLang, copy.title]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  const toggleLang = () => setLang((prev) => (prev === 'pt' ? 'en' : 'pt'));

  return (
    <div id="app" className="app" data-theme={theme}>
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#top" className="brand">
            lucianohrq<span className="brand-accent">.dev</span>
          </a>

          <div className="nav-right">
            <nav className="nav-links" aria-label="Primary navigation">
              <a href="#about" className="nav-link">
                {copy.nav.about}
              </a>
              <a href="#journey" className="nav-link">
                {copy.nav.journey}
              </a>
              <a href="#projects" className="nav-link">
                {copy.nav.projects}
              </a>
              <a href="#certs" className="nav-link">
                {copy.nav.certs}
              </a>
              <a href="#goals" className="nav-link">
                {copy.nav.goals}
              </a>
              <a href="#contact" className="nav-link">
                {copy.nav.contact}
              </a>
            </nav>

            <div className="nav-controls">
              <button
                type="button"
                className="icon-btn"
                data-action="theme"
                onClick={toggleTheme}
                aria-label={
                  theme === 'light' ? copy.nav.themeToDark : copy.nav.themeToLight
                }
                title={
                  theme === 'light' ? copy.nav.themeToDark : copy.nav.themeToLight
                }
              >
                {theme === 'light' ? <MoonIcon /> : <SunIcon />}
              </button>

              <button
                type="button"
                className="lang-btn"
                data-action="lang"
                onClick={toggleLang}
                aria-label={copy.nav.langLabel}
                title={copy.nav.langLabel}
              >
                {copy.nav.langSwitch}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Hero */}
        <section id="top" className="section section-hero">
          <div className="wrap hero-inner">
            <p className="eyebrow">{copy.hero.eyebrow}</p>
            <h1 className="display">{copy.hero.quote}</h1>
            <p className="quote-sub">{copy.hero.quoteSub}</p>
            <div className="accent-rule" aria-hidden="true" />
            <p className="hero-summary">{copy.hero.summary}</p>

            <div className="cta-row">
              <a
                href={LINKS.gmailCompose}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                {copy.hero.ctaEmail}
              </a>
              <a
                href={LINKS.cvPt}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                {copy.hero.ctaCvPt}
              </a>
              <a
                href={LINKS.cvEn}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                {copy.hero.ctaCvEn}
              </a>
            </div>

            <div className="social-row">
              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                GitHub ↗
              </a>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                LinkedIn ↗
              </a>
              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                Instagram ↗
              </a>
            </div>
          </div>
        </section>

        {/* 2. About */}
        <section id="about" className="section">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">{copy.about.eyebrow}</p>
              <h2 className="heading">{copy.about.heading}</h2>
            </div>

            <p className="about-lead">
              {copy.about.segments.map((seg, idx) => {
                if (seg.type === 'hl') {
                  return (
                    <span key={idx} className="hl">
                      {seg.value}
                    </span>
                  );
                }
                if (seg.type === 'em') {
                  return <em key={idx}>{seg.value}</em>;
                }
                return <span key={idx}>{seg.value}</span>;
              })}
            </p>
            <p className="about-secondary">{copy.about.secondary}</p>
          </div>
        </section>

        {/* 3. Stack & Tools */}
        <section id="stack" className="section">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">{copy.stack.eyebrow}</p>
              <h2 className="heading">{copy.stack.heading}</h2>
            </div>

            <div className="chip-cloud">
              {STACK_ITEMS[lang].map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>

            <div className="db-note">
              <span className="db-pill">{copy.stack.dbNoteLabel}</span>
              <p>{copy.stack.dbNoteText}</p>
            </div>
          </div>
        </section>

        {/* 4. Journey */}
        <section id="journey" className="section">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">{copy.journey.eyebrow}</p>
              <h2 className="heading">{copy.journey.heading}</h2>
            </div>

            <div className="timeline">
              {copy.journey.items.map((step) => (
                <article key={step.title} className="timeline-item">
                  <div className="timeline-badge" aria-hidden="true">
                    {step.badge}
                  </div>
                  <div className="timeline-body">
                    <span className="timeline-period">{step.period}</span>
                    <h3 className="timeline-title">{step.title}</h3>
                    <p className="timeline-org">{step.org}</p>
                    <p className="timeline-desc">{step.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Projects */}
        <section id="projects" className="section">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">{copy.projects.eyebrow}</p>
              <h2 className="heading">{copy.projects.heading}</h2>
            </div>

            <div className="grid-2">
              {copy.projects.items.map((project) => (
                <a
                  key={project.num}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card"
                >
                  <div className="project-top">
                    <div className="project-meta">
                      <span className="project-num">{project.num}</span>
                      <span className="project-badge">{project.badge}</span>
                    </div>
                    <span className="card-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                  <h3 className="card-title">{project.title}</h3>
                  <p className="card-desc">{project.desc}</p>
                  <div className="tag-row">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </div>

            <div className="section-foot-cta">
              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                {copy.projects.repoCta} ↗
              </a>
            </div>
          </div>
        </section>

        {/* 6. Certificates & Ongoing Study */}
        <section id="certs" className="section">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">{copy.certs.eyebrow}</p>
              <h2 className="heading">{copy.certs.heading}</h2>
            </div>

            <div className="cert-grid">
              {copy.certs.items.map((cert) => (
                <article key={cert.title} className="cert-card">
                  <div className="cert-top">
                    <span className="cert-issuer">{cert.issuer}</span>
                    <span className="cert-pill">{cert.tag}</span>
                  </div>
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-meta">{cert.meta}</p>
                  <p className="cert-desc">{cert.desc}</p>
                </article>
              ))}
            </div>

            <div className="ongoing-box">
              <p className="ongoing-eyebrow">{copy.certs.ongoingEyebrow}</p>
              <div className="ongoing-grid">
                {copy.certs.ongoingItems.map((item) => (
                  <div key={item.title} className="ongoing-item">
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. Goals */}
        <section id="goals" className="section">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">{copy.goals.eyebrow}</p>
              <h2 className="heading">{copy.goals.heading}</h2>
            </div>

            <div className="grid-2">
              {copy.goals.items.map((goal) => (
                <article key={goal.title} className="card">
                  <span className="goal-pill">{goal.tag}</span>
                  <h3 className="card-title">{goal.title}</h3>
                  <p className="card-desc">{goal.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Contact */}
        <section id="contact" className="section">
          <div className="wrap contact-inner">
            <p className="eyebrow">{copy.contact.eyebrow}</p>
            <h2 className="heading">{copy.contact.heading}</h2>
            <p className="contact-sub">{copy.contact.subtitle}</p>

            <div className="cta-row">
              <a
                href={LINKS.gmailCompose}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                {copy.contact.ctaEmail}
              </a>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                LinkedIn ↗
              </a>
              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                Instagram ↗
              </a>
              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                GitHub ↗
              </a>
            </div>

            <p className="copyright">{copy.contact.footer}</p>
          </div>
        </section>
      </main>
    </div>
  );
}
