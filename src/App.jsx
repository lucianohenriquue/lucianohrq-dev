import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { CONTENT, LINKS, STACK_ITEMS } from './data/portfolio';
import HeroConsole from './components/HeroConsole';
import ProjectVisual from './components/ProjectVisual';
import StackDiagram from './components/StackDiagram';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  MoonIcon,
  SunIcon,
  TechBadgeIcon,
} from './components/TechIcons';
import {
  useActiveSection,
  useScrollPresence,
  useSectionProgress,
} from './hooks/useMotion';

const SECTION_IDS = ['about', 'stack', 'journey', 'projects', 'certs', 'goals', 'contact'];

const PROJECT_CATEGORY = {
  '01': 'gamedev',
  '02': 'gamedev',
  '03': 'auto',
  '04': 'ai',
  '05': 'ai',
};

const STACK_CATEGORY_MAP = {
  Python: 'core',
  'C#': 'core',
  '.NET': 'core',
  GDScript: 'gamedev',
  'Java / JDK': 'core',
  JavaScript: 'web',
  'Node.js': 'web',
  'Godot 4': 'gamedev',
  Blender: 'gamedev',
  AccuRig: 'gamedev',
  Aseprite: 'gamedev',
  Meshy: 'gamedev',
  Figma: 'web',
  Hyperframes: 'gamedev',
  Git: 'web',
  'GitHub + GitHub CLI': 'web',
  Obsidian: 'core',
  Maestri: 'core',
  MCPs: 'core',
  n8n: 'core',
  Context7: 'core',
  Playwright: 'web',
  Vercel: 'web',
  PostgreSQL: 'core',
  Supabase: 'web',
  xUnit: 'core',
  Ghidra: 'core',
};

const FILTER_LABELS = {
  pt: {
    projects: [
      { id: 'all', label: 'Todos' },
      { id: 'ai', label: 'IA & Dados' },
      { id: 'gamedev', label: 'Game Dev' },
      { id: 'auto', label: 'Automação' },
    ],
    stack: [
      { id: 'all', label: 'Todas' },
      { id: 'core', label: 'IA, Dados & Core' },
      { id: 'gamedev', label: 'Game Dev & 3D' },
      { id: 'web', label: 'Web & Infra' },
    ],
  },
  en: {
    projects: [
      { id: 'all', label: 'All' },
      { id: 'ai', label: 'AI & Data' },
      { id: 'gamedev', label: 'Game Dev' },
      { id: 'auto', label: 'Automation' },
    ],
    stack: [
      { id: 'all', label: 'All' },
      { id: 'core', label: 'AI, Data & Core' },
      { id: 'gamedev', label: 'Game Dev & 3D' },
      { id: 'web', label: 'Web & Infra' },
    ],
  },
};

function RevealBlock({
  as: Tag = 'div',
  variant = 'text',
  delay = 0,
  className = '',
  children,
  ...rest
}) {
  const [ref, visible] = useScrollPresence();
  return (
    <Tag
      ref={ref}
      data-reveal={variant}
      data-visible={visible ? 'true' : 'false'}
      className={`reveal-block ${className}`.trim()}
      style={{ '--r-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function SlidingTabs({ items, activeId, onChange, ariaLabel }) {
  const btnRefs = useRef([]);
  const [pill, setPill] = useState({ width: 0, x: 0, ready: false });
  const activeIdx = Math.max(
    0,
    items.findIndex((it) => it.id === activeId)
  );

  useLayoutEffect(() => {
    const el = btnRefs.current[activeIdx];
    if (!el) return;
    setPill({ width: el.offsetWidth, x: el.offsetLeft, ready: true });
  }, [activeIdx, items]);

  useEffect(() => {
    const onResize = () => {
      const el = btnRefs.current[activeIdx];
      if (!el) return;
      setPill({ width: el.offsetWidth, x: el.offsetLeft, ready: true });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeIdx]);

  return (
    <div className="filter-tabs" role="tablist" aria-label={ariaLabel}>
      <span
        className={`filter-pill${pill.ready ? ' is-ready' : ''}`}
        style={{
          width: `${pill.width}px`,
          transform: `translateX(${pill.x}px)`,
        }}
        aria-hidden="true"
      />
      {items.map((item, idx) => (
        <button
          key={item.id}
          ref={(el) => {
            btnRefs.current[idx] = el;
          }}
          type="button"
          role="tab"
          aria-selected={item.id === activeId}
          className={`filter-tab-btn${item.id === activeId ? ' is-active' : ''}`}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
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

  const [entered, setEntered] = useState(false);
  const [projectFilter, setProjectFilter] = useState('all');
  const [stackFilter, setStackFilter] = useState('all');
  const [copiedContact, setCopiedContact] = useState(false);

  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const journeyRef = useRef(null);

  const copy = CONTENT[lang];
  const activeSection = useActiveSection(SECTION_IDS);
  const aboutProgress = useSectionProgress(aboutRef);
  const journeyProgress = useSectionProgress(journeyRef);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setEntered(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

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

  const handleHeroPointerMove = (e) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--mx', `${x.toFixed(1)}%`);
    el.style.setProperty('--my', `${y.toFixed(1)}%`);
  };

  const handleCopyContact = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopiedContact(true);
      setTimeout(() => setCopiedContact(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  // Palavras do H1 para a entrada linha/palavra com máscara (taste-skill motion.md)
  const heroWords = useMemo(() => copy.hero.quote.split(' '), [copy.hero.quote]);

  // Segmentos do Sobre tokenizados para o momento word-highlight no scroll
  const aboutTokens = useMemo(() => {
    const list = [];
    copy.about.segments.forEach((seg, sIdx) => {
      if (seg.type === 'hl' || seg.type === 'em') {
        list.push({ key: `${sIdx}`, type: seg.type, value: seg.value });
      } else {
        const parts = seg.value.split(/(\s+)/);
        parts.forEach((part, pIdx) => {
          if (!part) return;
          list.push({
            key: `${sIdx}-${pIdx}`,
            type: /^\s+$/.test(part) ? 'space' : 'text',
            value: part,
          });
        });
      }
    });
    return list;
  }, [copy.about.segments]);

  const litTokenCount = useMemo(() => {
    const wordTokens = aboutTokens.filter((t) => t.type !== 'space').length;
    const adjusted = Math.min(1, Math.max(0, (aboutProgress - 0.08) / 0.62));
    return Math.round(adjusted * wordTokens);
  }, [aboutTokens, aboutProgress]);

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'all') return copy.projects.items;
    return copy.projects.items.filter(
      (item) => PROJECT_CATEGORY[item.num] === projectFilter
    );
  }, [copy.projects.items, projectFilter]);

  const filteredStack = useMemo(() => {
    const items = STACK_ITEMS[lang];
    if (stackFilter === 'all') return items;
    return items.filter((item) => STACK_CATEGORY_MAP[item] === stackFilter);
  }, [lang, stackFilter]);

  let wordCursor = 0;

  return (
    <div id="app" className="app" data-theme={theme} data-motion="on">
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#top" className="brand">
            lucianohrq<span className="brand-accent">.dev</span>
          </a>

          <div className="nav-right">
            <nav className="nav-links" aria-label="Primary navigation">
              {[
                ['about', copy.nav.about],
                ['stack', 'Stack'],
                ['journey', copy.nav.journey],
                ['projects', copy.nav.projects],
                ['certs', copy.nav.certs],
                ['goals', copy.nav.goals],
                ['contact', copy.nav.contact],
              ].map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="nav-link"
                  aria-current={activeSection === id ? 'page' : undefined}
                >
                  {label}
                </a>
              ))}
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
        {/* 1. Hero (Split editorial + entrada com máscara de palavras + spotlight sutil) */}
        <section
          id="top"
          ref={heroRef}
          onPointerMove={handleHeroPointerMove}
          className={`section section-hero${entered ? ' is-entered' : ''}`}
          data-enter
        >
          <div className="hero-spotlight" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="hero-col-text">
              <p className="eyebrow hero-stagger" style={{ '--st': 0 }}>
                {copy.hero.eyebrow}
              </p>

              <h1 className="display" aria-label={copy.hero.quote}>
                {heroWords.map((word, idx) => (
                  <span key={`${lang}-${idx}`} className="word-mask">
                    <span
                      className="word-inner"
                      style={{ '--wi': idx }}
                    >
                      {word}
                      {idx < heroWords.length - 1 ? '\u00A0' : ''}
                    </span>
                  </span>
                ))}
              </h1>

              <p className="quote-sub hero-stagger" style={{ '--st': 1 }}>
                {copy.hero.quoteSub}
              </p>

              <div className="accent-rule hero-stagger" style={{ '--st': 2 }} aria-hidden="true" />

              <p className="hero-summary hero-stagger" style={{ '--st': 3 }}>
                {copy.hero.summary}
              </p>

              <div className="cta-row hero-stagger" style={{ '--st': 4 }}>
                <a
                  href={LINKS.gmailCompose}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <span>{copy.hero.ctaEmail}</span>
                  <ArrowUpRightIcon />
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

              <div className="social-row hero-stagger" style={{ '--st': 5 }}>
                <a
                  href={LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <span>GitHub</span>
                  <ArrowUpRightIcon />
                </a>
                <a
                  href={LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRightIcon />
                </a>
                <a
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <span>Instagram</span>
                  <ArrowUpRightIcon />
                </a>
              </div>
            </div>

            <div className="hero-col-visual">
              <HeroConsole lang={lang} email={LINKS.email} />
            </div>
          </div>
        </section>

        {/* 2. About (Momento 1: word-highlight no scroll) */}
        <section id="about" ref={aboutRef} className="section section-alt">
          <div className="wrap">
            <RevealBlock className="section-head section-head-left">
              <p className="eyebrow">{copy.about.eyebrow}</p>
              <h2 className="heading">{copy.about.heading}</h2>
            </RevealBlock>

            <p className="about-lead about-highlight">
              {aboutTokens.map((tok) => {
                if (tok.type === 'space') {
                  return <span key={tok.key}>{tok.value}</span>;
                }
                const isLit = wordCursor < litTokenCount;
                wordCursor += 1;

                if (tok.type === 'hl') {
                  return (
                    <span
                      key={tok.key}
                      className={`hl wh-token${isLit ? ' is-lit' : ''}`}
                    >
                      {tok.value}
                    </span>
                  );
                }
                if (tok.type === 'em') {
                  return (
                    <em
                      key={tok.key}
                      className={`wh-token${isLit ? ' is-lit' : ''}`}
                    >
                      {tok.value}
                    </em>
                  );
                }
                return (
                  <span
                    key={tok.key}
                    className={`wh-token${isLit ? ' is-lit' : ''}`}
                  >
                    {tok.value}
                  </span>
                );
              })}
            </p>

            <RevealBlock as="p" className="about-secondary" delay={80}>
              {copy.about.secondary}
            </RevealBlock>
          </div>
        </section>

        {/* 3. Stack & Tools (Diagrama com pulsos + abas deslizantes + ícones reais) */}
        <section id="stack" className="section">
          <div className="wrap">
            <div className="section-top-bar">
              <RevealBlock className="section-head section-head-left">
                <p className="eyebrow">{copy.stack.eyebrow}</p>
                <h2 className="heading">{copy.stack.heading}</h2>
              </RevealBlock>

              <SlidingTabs
                items={FILTER_LABELS[lang].stack}
                activeId={stackFilter}
                onChange={setStackFilter}
                ariaLabel={lang === 'pt' ? 'Filtrar stack' : 'Filter stack'}
              />
            </div>

            <RevealBlock variant="visual" className="diagram-wrap">
              <StackDiagram lang={lang} />
            </RevealBlock>

            <div key={`stack-${stackFilter}-${lang}`} className="chip-cloud">
              {filteredStack.map((item, idx) => (
                <span
                  key={item}
                  className="chip chip-enter"
                  style={{ '--ci': idx }}
                >
                  <TechBadgeIcon name={item} />
                  <span>{item}</span>
                </span>
              ))}
            </div>

            <RevealBlock className="db-note" delay={60}>
              <span className="db-pill">{copy.stack.dbNoteLabel}</span>
              <p>{copy.stack.dbNoteText}</p>
            </RevealBlock>
          </div>
        </section>

        {/* 4. Journey (Timeline com linha de progresso no scroll + entrada/saída por item) */}
        <section id="journey" ref={journeyRef} className="section section-alt">
          <div className="wrap">
            <RevealBlock className="section-head section-head-left">
              <p className="eyebrow">{copy.journey.eyebrow}</p>
              <h2 className="heading">{copy.journey.heading}</h2>
            </RevealBlock>

            <div
              className="timeline"
              style={{ '--tl-progress': journeyProgress.toFixed(3) }}
            >
              <div className="timeline-track" aria-hidden="true">
                <div className="timeline-fill" />
              </div>

              {copy.journey.items.map((step, idx) => (
                <RevealBlock
                  key={step.title}
                  as="article"
                  className="timeline-item"
                  delay={idx * 45}
                >
                  <div className="timeline-badge" aria-hidden="true">
                    {step.badge}
                  </div>
                  <div className="timeline-body">
                    <span className="timeline-period">{step.period}</span>
                    <h3 className="timeline-title">{step.title}</h3>
                    <p className="timeline-org">{step.org}</p>
                    <p className="timeline-desc">{step.desc}</p>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Projects (Abas deslizantes + previews visuais com entrada/saída + zoom 1.03) */}
        <section id="projects" className="section">
          <div className="wrap">
            <div className="section-top-bar">
              <RevealBlock className="section-head section-head-left">
                <p className="eyebrow">{copy.projects.eyebrow}</p>
                <h2 className="heading">{copy.projects.heading}</h2>
              </RevealBlock>

              <SlidingTabs
                items={FILTER_LABELS[lang].projects}
                activeId={projectFilter}
                onChange={setProjectFilter}
                ariaLabel={lang === 'pt' ? 'Filtrar projetos' : 'Filter projects'}
              />
            </div>

            <div key={`proj-${projectFilter}-${lang}`} className="grid-2">
              {filteredProjects.map((project, idx) => (
                <RevealBlock
                  key={project.num}
                  as="a"
                  variant="visual"
                  delay={idx * 55}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-project"
                >
                  <ProjectVisual num={project.num} />

                  <div className="card-project-body">
                    <div className="project-top">
                      <div className="project-meta">
                        <span className="project-num">{project.num}</span>
                        <span className="project-badge">{project.badge}</span>
                      </div>
                      <span className="card-arrow" aria-hidden="true">
                        <ArrowUpRightIcon />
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
                  </div>
                </RevealBlock>
              ))}
            </div>

            <RevealBlock className="section-foot-cta">
              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                <span>{copy.projects.repoCta}</span>
                <ArrowUpRightIcon />
              </a>
            </RevealBlock>
          </div>
        </section>

        {/* 6. Certificates & Ongoing Study */}
        <section id="certs" className="section section-alt">
          <div className="wrap">
            <RevealBlock className="section-head section-head-left">
              <p className="eyebrow">{copy.certs.eyebrow}</p>
              <h2 className="heading">{copy.certs.heading}</h2>
            </RevealBlock>

            <div className="cert-grid">
              {copy.certs.items.map((cert, idx) => (
                <RevealBlock
                  key={cert.title}
                  as="article"
                  variant="visual"
                  delay={idx * 70}
                  className="cert-card"
                >
                  <div className="cert-top">
                    <span className="cert-issuer">{cert.issuer}</span>
                    <span className="cert-pill">{cert.tag}</span>
                  </div>
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-meta">{cert.meta}</p>
                  <p className="cert-desc">{cert.desc}</p>
                </RevealBlock>
              ))}
            </div>

            <RevealBlock className="ongoing-box" delay={60}>
              <p className="ongoing-eyebrow">{copy.certs.ongoingEyebrow}</p>
              <div className="ongoing-grid">
                {copy.certs.ongoingItems.map((item) => (
                  <div key={item.title} className="ongoing-item">
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </div>
                ))}
              </div>
            </RevealBlock>
          </div>
        </section>

        {/* 7. Goals */}
        <section id="goals" className="section">
          <div className="wrap">
            <RevealBlock className="section-head section-head-left">
              <p className="eyebrow">{copy.goals.eyebrow}</p>
              <h2 className="heading">{copy.goals.heading}</h2>
            </RevealBlock>

            <div className="grid-2">
              {copy.goals.items.map((goal, idx) => (
                <RevealBlock
                  key={goal.title}
                  as="article"
                  delay={idx * 50}
                  className="card card-goal"
                >
                  <span className="goal-pill">{goal.tag}</span>
                  <h3 className="card-title">{goal.title}</h3>
                  <p className="card-desc">{goal.desc}</p>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Contact */}
        <section id="contact" className="section section-alt section-contact">
          <div className="wrap contact-inner">
            <RevealBlock>
              <p className="eyebrow">{copy.contact.eyebrow}</p>
              <h2 className="heading">{copy.contact.heading}</h2>
              <p className="contact-sub">{copy.contact.subtitle}</p>
            </RevealBlock>

            <RevealBlock className="cta-row cta-row-center" delay={70}>
              <a
                href={LINKS.gmailCompose}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <span>{copy.contact.ctaEmail}</span>
                <ArrowUpRightIcon />
              </a>
              <button
                type="button"
                className={`btn${copiedContact ? ' is-copied-btn' : ''}`}
                onClick={handleCopyContact}
              >
                {copiedContact ? <CheckIcon /> : <CopyIcon />}
                <span>
                  {copiedContact
                    ? lang === 'pt'
                      ? 'E-mail copiado'
                      : 'E-mail copied'
                    : LINKS.email}
                </span>
              </button>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                <span>LinkedIn</span>
                <ArrowUpRightIcon />
              </a>
              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                <span>GitHub</span>
                <ArrowUpRightIcon />
              </a>
            </RevealBlock>

            <p className="copyright">{copy.contact.footer}</p>
          </div>
        </section>
      </main>
    </div>
  );
}
