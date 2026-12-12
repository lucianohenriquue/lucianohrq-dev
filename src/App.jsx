import { useEffect, useMemo, useRef, useState } from 'react';
import { CONTENT, LINKS, STACK_ITEMS } from './data/portfolio';
import SmokeCanvas from './components/SmokeCanvas';
import LanyardBadge from './components/LanyardBadge';
import AnimatedCounter from './components/AnimatedCounter';
import ProjectVisual from './components/ProjectVisual';
import StackDiagram from './components/StackDiagram';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  TechBadgeIcon,
} from './components/TechIcons';
import {
  useActiveSection,
  useScrollPresence,
  useSectionProgress,
} from './hooks/useMotion';

const SECTION_IDS = [
  'projects',
  'specialties',
  'about',
  'stack',
  'journey',
  'certs',
  'goals',
  'contact',
];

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

function SpecialtyIcon({ kind }) {
  if (kind === 'ai') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="4" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3v18M3 12h18" />
    </svg>
  );
}

function PillarIcon({ kind }) {
  if (kind === 'arch') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
        <path d="M6.5 14v3.5A2.5 2.5 0 0 0 9 20h1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === 'clarity') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 3v18M3 12h18M6.5 6.5l11 11M17.5 6.5l-11 11" strokeLinecap="round" />
    </svg>
  );
}

function ChevronIcon({ dir = 'right' }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {dir === 'left' ? <path d="m15 18-6-6 6-6" /> : <path d="m9 18 6-6-6-6" />}
    </svg>
  );
}

export default function App() {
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
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState('all');
  const [stackFilter, setStackFilter] = useState('all');
  const [copiedContact, setCopiedContact] = useState(false);

  const railRef = useRef(null);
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
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.lang = copy.htmlLang;
    document.title = copy.title;
    try {
      localStorage.setItem('lucianohrq-lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, copy.htmlLang, copy.title]);

  const toggleLang = () => setLang((prev) => (prev === 'pt' ? 'en' : 'pt'));

  const handleCopyContact = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopiedContact(true);
      setTimeout(() => setCopiedContact(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  // Spotlight sutil que segue o ponteiro nos cards dark gallery
  const handleCardSpotlight = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--cx', `${x.toFixed(1)}px`);
    el.style.setProperty('--cy', `${y.toFixed(1)}px`);
  };

  const scrollProjectsRail = (direction) => {
    const rail = railRef.current;
    if (!rail) return;
    const step = Math.min(rail.clientWidth * 0.8, 420);
    rail.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const headlineWords = useMemo(
    () => copy.hero.headlineLead.split(' '),
    [copy.hero.headlineLead]
  );

  // Tokenização da bio para word-highlight progressivo no scroll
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
    const adjusted = Math.min(1, Math.max(0, (aboutProgress - 0.04) / 0.56));
    return Math.round(adjusted * wordTokens);
  }, [aboutTokens, aboutProgress]);

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'all') return copy.projects.items;
    return copy.projects.items.filter(
      (item) => item.category === projectFilter
    );
  }, [copy.projects.items, projectFilter]);

  const filteredStack = useMemo(() => {
    const items = STACK_ITEMS[lang];
    if (stackFilter === 'all') return items;
    return items.filter((item) => STACK_CATEGORY_MAP[item] === stackFilter);
  }, [lang, stackFilter]);

  let wordCursor = 0;

  const navItems = [
    ['projects', copy.nav.projects],
    ['specialties', copy.nav.specialties],
    ['about', copy.nav.about],
    ['stack', copy.nav.stack],
    ['journey', copy.nav.journey],
    ['certs', copy.nav.certs],
    ['goals', copy.nav.goals],
  ];

  return (
    <div id="app" className="app" data-motion="on">
      <a href="#main-content" className="skip-link">
        {lang === 'pt' ? 'Pular para o conteúdo' : 'Skip to content'}
      </a>

      {/* NAVBAR FIXA MINIMALISTA NOIR */}
      <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
        <div className="wrap nav-inner">
          <a href="#top" className="brand" onClick={() => setMenuOpen(false)}>
            <span className="brand-wordmark">
              lucianohrq<span className="brand-dev">.dev</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {navItems.map(([id, label]) => (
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

          <div className="nav-actions">
            <button
              type="button"
              className="lang-btn"
              onClick={toggleLang}
              aria-label={copy.nav.langLabel}
              title={copy.nav.langLabel}
            >
              {copy.nav.langSwitch}
            </button>

            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-white btn-nav"
            >
              <span>{copy.nav.contact}</span>
              <ArrowUpRightIcon />
            </a>

            <button
              type="button"
              className={`menu-btn${menuOpen ? ' is-open' : ''}`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? copy.nav.menuClose : copy.nav.menuOpen}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        {/* Drawer mobile */}
        {menuOpen && (
          <div className="mobile-drawer">
            <div className="wrap mobile-drawer-inner">
              {navItems.map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="mobile-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              ))}
              <a
                href={LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-white mobile-cta"
                onClick={() => setMenuOpen(false)}
              >
                <span>{copy.nav.contact}</span>
                <ArrowUpRightIcon />
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="main-content">
        {/* 1. HERO — Fumaça WebGL monocromática + Tipografia editorial + Crachá 3D com cordão */}
        <section
          id="top"
          className={`section-hero${entered ? ' is-entered' : ''}`}
          data-enter
        >
          <SmokeCanvas />
          <div className="hero-vignette" aria-hidden="true" />

          <div className="wrap hero-grid">
            <div className="hero-col-text">
              <p className="hero-eyebrow hero-stagger" style={{ '--st': 0 }}>
                <span className="status-dot" aria-hidden="true" />
                <span>{copy.hero.eyebrow}</span>
              </p>

              <h1
                className="hero-display"
                aria-label={`${copy.hero.headlineLead} ${copy.hero.headlineAccentPrefix} ${copy.hero.headlineAccentWord}`}
              >
                {headlineWords.map((word, idx) => (
                  <span key={`${lang}-${idx}`} className="word-mask">
                    <span className="word-inner" style={{ '--wi': idx }}>
                      {word}
                      {'\u00A0'}
                    </span>
                  </span>
                ))}
                <span className="hero-accent-line">
                  <span className="word-mask">
                    <span
                      className="word-inner"
                      style={{ '--wi': headlineWords.length }}
                    >
                      {copy.hero.headlineAccentPrefix}
                      {'\u00A0'}
                    </span>
                  </span>
                  <span
                    className="hero-highlight-box"
                    style={{ '--wi': headlineWords.length + 1 }}
                  >
                    {copy.hero.headlineAccentWord}
                  </span>
                </span>
              </h1>

              <p className="hero-summary hero-stagger" style={{ '--st': 2 }}>
                {copy.hero.summary}
              </p>

              <div className="hero-cta-row hero-stagger" style={{ '--st': 3 }}>
                <a
                  href={LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-white btn-cut"
                >
                  <span>{copy.hero.ctaPrimary}</span>
                  <ArrowUpRightIcon />
                </a>
                <a href="#projects" className="btn btn-ghost">
                  <span>{copy.hero.ctaSecondary}</span>
                </a>
              </div>

              <div className="hero-meta-bar hero-stagger" style={{ '--st': 4 }}>
                <div className="hero-signature">
                  <strong>{copy.hero.signatureName}</strong>
                  <span>{copy.hero.signatureMeta}</span>
                </div>

                <div className="hero-quick-links">
                  <a href={LINKS.cvPt} target="_blank" rel="noopener noreferrer" className="micro-link">
                    {copy.hero.ctaCvPt}
                  </a>
                  <span className="micro-sep" aria-hidden="true">·</span>
                  <a href={LINKS.cvEn} target="_blank" rel="noopener noreferrer" className="micro-link">
                    {copy.hero.ctaCvEn}
                  </a>
                  <span className="micro-sep" aria-hidden="true">·</span>
                  <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="micro-link">
                    GitHub
                  </a>
                  <span className="micro-sep" aria-hidden="true">·</span>
                  <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="micro-link">
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <div className="hero-col-badge">
              <LanyardBadge lang={lang} email={LINKS.email} />
            </div>
          </div>

          {/* Scroll cue central discreto */}
          <div className="hero-scroll-cue" aria-hidden="true">
            <span>{copy.hero.scrollHint}</span>
            <span className="mouse-outline">
              <span className="mouse-wheel" />
            </span>
          </div>

          {/* Barra Marquee infinita na base do Hero (como no vídeo) */}
          <div className="hero-marquee" aria-hidden="true">
            <div className="marquee-track">
              {[...copy.hero.marquee, ...copy.hero.marquee].map((item, idx) => (
                <span key={`${item}-${idx}`} className="marquee-item">
                  <span>{item}</span>
                  <span className="marquee-dot" />
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 2. PROJETOS — Carrossel / Trilho horizontal com filtros pill e controles < > */}
        <section id="projects" className="section">
          <div className="wrap">
            <RevealBlock className="section-head">
              <p className="eyebrow">{copy.projects.eyebrow}</p>
              <h2 className="heading">{copy.projects.heading}</h2>
              <p className="section-sub">{copy.projects.subtitle}</p>
            </RevealBlock>

            <div className="projects-toolbar">
              <div
                className="pill-filter-row"
                role="tablist"
                aria-label={lang === 'pt' ? 'Filtrar projetos' : 'Filter projects'}
              >
                {FILTER_LABELS[lang].projects.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={projectFilter === tab.id}
                    className={`pill-tab${projectFilter === tab.id ? ' is-active' : ''}`}
                    onClick={() => setProjectFilter(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="rail-controls">
                <button
                  type="button"
                  className="rail-btn"
                  onClick={() => scrollProjectsRail(-1)}
                  aria-label={copy.projects.prevLabel}
                >
                  <ChevronIcon dir="left" />
                </button>
                <button
                  type="button"
                  className="rail-btn"
                  onClick={() => scrollProjectsRail(1)}
                  aria-label={copy.projects.nextLabel}
                >
                  <ChevronIcon dir="right" />
                </button>
              </div>
            </div>

            <div
              ref={railRef}
              key={`proj-${projectFilter}-${lang}`}
              className="projects-rail"
            >
              {filteredProjects.map((project, idx) => (
                <RevealBlock
                  key={project.id}
                  as="a"
                  variant="visual"
                  delay={idx * 55}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-card spotlight-card"
                  onPointerMove={handleCardSpotlight}
                >
                  <ProjectVisual id={project.id} />

                  <div className="project-body">
                    <div className="project-head-row">
                      <div>
                        <h3 className="project-title">{project.title}</h3>
                        <p className="project-cat">
                          <span className="project-num">{project.num}</span>
                          <span>·</span>
                          <span>{project.badge}</span>
                        </p>
                      </div>
                      <span className="project-arrow" aria-hidden="true">
                        <ArrowUpRightIcon />
                      </span>
                    </div>

                    <p className="project-desc">{project.desc}</p>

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

            <RevealBlock className="section-center-cta">
              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link-cta"
              >
                <span>{copy.projects.repoCta}</span>
                <ArrowUpRightIcon />
              </a>
            </RevealBlock>
          </div>
        </section>

        {/* 3. ESPECIALIDADES — "Do conceito ao código." (2 cards amplos iguais aos frames 17-18) */}
        <section id="specialties" className="section section-divider">
          <div className="wrap">
            <RevealBlock className="section-head">
              <p className="eyebrow">{copy.specialties.eyebrow}</p>
              <h2 className="heading">{copy.specialties.heading}</h2>
            </RevealBlock>

            <div className="grid-2">
              {copy.specialties.items.map((item, idx) => (
                <RevealBlock
                  key={item.num}
                  as="article"
                  variant="visual"
                  delay={idx * 70}
                  className="spec-card spotlight-card"
                  onPointerMove={handleCardSpotlight}
                >
                  <div className="spec-top">
                    <span className="spec-num">{item.num}</span>
                    <span className="spec-icon-box">
                      <SpecialtyIcon kind={item.icon} />
                    </span>
                  </div>

                  <h3 className="spec-title">{item.title}</h3>
                  <p className="spec-lead">{item.lead}</p>
                  <p className="spec-detail">{item.detail}</p>

                  <div className="tag-row">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="spec-foot">
                    <a
                      href={LINKS.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-white btn-cut btn-sm"
                    >
                      <span>{item.cta}</span>
                      <ArrowUpRightIcon />
                    </a>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* 4. PILARES + FRASE-ASSINATURA (Frame 19 do vídeo) */}
        <section className="section section-pillars">
          <div className="wrap">
            <RevealBlock className="pillars-intro-wrap">
              <p className="pillars-intro">{copy.pillars.intro}</p>
            </RevealBlock>

            <div className="grid-3">
              {copy.pillars.items.map((pillar, idx) => (
                <RevealBlock
                  key={pillar.title}
                  as="article"
                  delay={idx * 65}
                  className="pillar-card spotlight-card"
                  onPointerMove={handleCardSpotlight}
                >
                  <span className="pillar-icon">
                    <PillarIcon kind={pillar.icon} />
                  </span>
                  <h3 className="pillar-title">{pillar.title}</h3>
                  <p className="pillar-desc">{pillar.desc}</p>
                </RevealBlock>
              ))}
            </div>

            <RevealBlock className="statement-banner" delay={90}>
              <p className="statement-quote">{copy.pillars.statement}</p>
              <p className="statement-sub">{copy.pillars.statementSub}</p>
            </RevealBlock>
          </div>
        </section>

        {/* 5. SOBRE — "Prazer, eu sou o Luciano." (Retrato P&B + Word-Highlight no scroll) */}
        <section id="about" ref={aboutRef} className="section section-divider">
          <div className="wrap about-split">
            <RevealBlock variant="visual" className="about-photo-col">
              <div className="about-portrait-wrap">
                <img
                  src="/assets/luciano-portrait.jpg"
                  alt="Luciano Henrique"
                  className="about-portrait"
                />
                <div className="about-portrait-fade" aria-hidden="true" />
              </div>
              <div className="about-photo-caption">
                <strong>{copy.about.photoCaptionName}</strong>
                <span>{copy.about.photoCaptionOrg}</span>
              </div>
            </RevealBlock>

            <div className="about-text-col">
              <RevealBlock>
                <p className="eyebrow">{copy.about.eyebrow}</p>
                <h2 className="heading">{copy.about.heading}</h2>
                <p className="about-role-line">{copy.about.role}</p>
              </RevealBlock>

              <p className="about-lead">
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
                        className={`wh-token wh-hl${isLit ? ' is-lit' : ''}`}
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

              <RevealBlock as="p" className="about-secondary" delay={70}>
                {copy.about.secondary}
              </RevealBlock>

              <RevealBlock className="about-links-row" delay={110}>
                <a
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-social-link"
                >
                  <span>@lucianohrq.dev</span>
                  <ArrowUpRightIcon />
                </a>
                <a
                  href={LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-social-link"
                >
                  <span>GitHub</span>
                  <ArrowUpRightIcon />
                </a>
                <a
                  href={LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-social-link"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRightIcon />
                </a>
              </RevealBlock>
            </div>
          </div>
        </section>

        {/* 6. MÉTRICAS REAIS — "Criando, aprendendo e evoluindo." (Frames 23 & 25 com card branco) */}
        <section className="section section-metrics">
          <div className="bg-watermark" aria-hidden="true">
            {copy.metrics.watermark}
          </div>

          <div className="wrap metrics-inner">
            <RevealBlock className="section-head">
              <p className="eyebrow">{copy.metrics.eyebrow}</p>
              <h2 className="heading">{copy.metrics.heading}</h2>
            </RevealBlock>

            <div className="metrics-grid">
              {copy.metrics.cards.map((card, idx) => (
                <RevealBlock
                  key={card.label}
                  as="article"
                  delay={idx * 70}
                  className={`metric-card${card.inverted ? ' is-inverted' : ' spotlight-card'}`}
                  onPointerMove={card.inverted ? undefined : handleCardSpotlight}
                >
                  <div className="metric-big">
                    <AnimatedCounter
                      target={card.value}
                      prefix={card.prefix}
                      suffix={card.suffix}
                    />
                  </div>
                  <p className="metric-label">{card.label}</p>
                  <p className="metric-desc">{card.desc}</p>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* 7. STACK & ARQUITETURA (Conteúdo original mantido + adaptado à estética dark gallery) */}
        <section id="stack" className="section section-divider">
          <div className="wrap">
            <div className="section-top-bar">
              <RevealBlock className="section-head">
                <p className="eyebrow">{copy.stack.eyebrow}</p>
                <h2 className="heading">{copy.stack.heading}</h2>
              </RevealBlock>

              <div
                className="pill-filter-row"
                role="tablist"
                aria-label={lang === 'pt' ? 'Filtrar stack' : 'Filter stack'}
              >
                {FILTER_LABELS[lang].stack.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={stackFilter === tab.id}
                    className={`pill-tab${stackFilter === tab.id ? ' is-active' : ''}`}
                    onClick={() => setStackFilter(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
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

        {/* 8. TRAJETÓRIA — Adaptada ao padrão de 5 faixas empilhadas do Frame 26 */}
        <section id="journey" ref={journeyRef} className="section section-divider">
          <div className="wrap">
            <RevealBlock className="section-head">
              <p className="eyebrow">{copy.journey.eyebrow}</p>
              <h2 className="heading">{copy.journey.heading}</h2>
            </RevealBlock>

            <div
              className="journey-rows"
              style={{ '--tl-progress': journeyProgress.toFixed(3) }}
            >
              <div className="journey-rail" aria-hidden="true">
                <div className="journey-rail-fill" />
              </div>

              {copy.journey.items.map((step, idx) => (
                <RevealBlock
                  key={step.title}
                  as="article"
                  delay={idx * 45}
                  className="journey-row spotlight-card"
                  onPointerMove={handleCardSpotlight}
                >
                  <div className="journey-row-left">
                    <span className="journey-dot" aria-hidden="true" />
                    <span className="journey-num">{step.badge}</span>
                    <span className="journey-period">{step.period}</span>
                  </div>

                  <div className="journey-row-right">
                    <h3 className="journey-title">{step.title}</h3>
                    <p className="journey-org">{step.org}</p>
                    <p className="journey-desc">{step.desc}</p>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* 9. CERTIFICADOS & ESTUDOS EM ANDAMENTO */}
        <section id="certs" className="section section-divider">
          <div className="wrap">
            <RevealBlock className="section-head">
              <p className="eyebrow">{copy.certs.eyebrow}</p>
              <h2 className="heading">{copy.certs.heading}</h2>
            </RevealBlock>

            <div className="grid-2">
              {copy.certs.items.map((cert, idx) => (
                <RevealBlock
                  key={cert.title}
                  as="article"
                  variant="visual"
                  delay={idx * 70}
                  className="cert-card spotlight-card"
                  onPointerMove={handleCardSpotlight}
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

            <RevealBlock className="ongoing-box" delay={70}>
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

        {/* 10. OBJETIVOS & VISÃO */}
        <section id="goals" className="section section-divider">
          <div className="wrap">
            <RevealBlock className="section-head">
              <p className="eyebrow">{copy.goals.eyebrow}</p>
              <h2 className="heading">{copy.goals.heading}</h2>
            </RevealBlock>

            <div className="grid-2">
              {copy.goals.items.map((goal, idx) => (
                <RevealBlock
                  key={goal.title}
                  as="article"
                  delay={idx * 55}
                  className="goal-card spotlight-card"
                  onPointerMove={handleCardSpotlight}
                >
                  <div className="goal-top">
                    <span className="goal-num">{goal.num}</span>
                    <span className="goal-pill">{goal.tag}</span>
                  </div>
                  <h3 className="goal-title">{goal.title}</h3>
                  <p className="goal-desc">{goal.desc}</p>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* 11. CTA FINAL + FOOTER EDITORIAL (Frame 27 do vídeo) */}
        <section id="contact" className="section-contact">
          <div className="bg-watermark bg-watermark-contact" aria-hidden="true">
            LUCIANO HRQ
          </div>

          <div className="wrap contact-cta-wrap">
            <RevealBlock>
              <p className="eyebrow eyebrow-center">{copy.contact.eyebrow}</p>
              <h2 className="contact-display">
                <span>{copy.contact.headingLine1}</span>
                <span>{copy.contact.headingLine2}</span>
              </h2>
              <p className="contact-sub">{copy.contact.subtitle}</p>
            </RevealBlock>

            <RevealBlock className="contact-actions" delay={80}>
              <a
                href={LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-white btn-cut btn-lg"
              >
                <span>{copy.contact.ctaEmail}</span>
                <ArrowUpRightIcon />
              </a>

              <button
                type="button"
                className={`btn btn-ghost btn-lg${copiedContact ? ' is-copied-btn' : ''}`}
                onClick={handleCopyContact}
              >
                {copiedContact ? <CheckIcon /> : <CopyIcon />}
                <span>{copiedContact ? copy.contact.copied : LINKS.email}</span>
              </button>
            </RevealBlock>

            <RevealBlock className="contact-cv-links" delay={120}>
              <a href={LINKS.gmailCompose} target="_blank" rel="noopener noreferrer" className="micro-link">
                E-mail
              </a>
              <span className="micro-sep" aria-hidden="true">·</span>
              <a href={LINKS.cvPt} target="_blank" rel="noopener noreferrer" className="micro-link">
                {copy.hero.ctaCvPt}
              </a>
              <span className="micro-sep" aria-hidden="true">·</span>
              <a href={LINKS.cvEn} target="_blank" rel="noopener noreferrer" className="micro-link">
                {copy.hero.ctaCvEn}
              </a>
              <span className="micro-sep" aria-hidden="true">·</span>
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="micro-link">
                LinkedIn
              </a>
              <span className="micro-sep" aria-hidden="true">·</span>
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="micro-link">
                GitHub
              </a>
            </RevealBlock>
          </div>

          <footer className="site-footer">
            <div className="wrap footer-grid">
              <div className="footer-col-brand">
                <span className="brand-wordmark">
                  lucianohrq<span className="brand-dev">.dev</span>
                </span>
                <p className="footer-brand-sub">{copy.contact.footerBrandSub}</p>
              </div>

              <div className="footer-col">
                <p className="footer-col-title">{copy.contact.footerNavTitle}</p>
                <div className="footer-links">
                  {navItems.map(([id, label]) => (
                    <a key={id} href={`#${id}`} className="footer-link">
                      {label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="footer-col">
                <p className="footer-col-title">{copy.contact.footerLocTitle}</p>
                <p className="footer-loc">{copy.contact.footerLocLine1}</p>
                <p className="footer-loc-sub">{copy.contact.footerLocLine2}</p>
                <div className="footer-socials">
                  <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="footer-link">
                    GitHub
                  </a>
                  <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="footer-link">
                    LinkedIn
                  </a>
                  <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" className="footer-link">
                    Instagram
                  </a>
                </div>
              </div>
            </div>

            <div className="wrap footer-bottom">
              <p className="copyright">{copy.contact.footerCopy}</p>
              <a href="#top" className="back-to-top">
                {lang === 'pt' ? 'Voltar ao topo ↑' : 'Back to top ↑'}
              </a>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}
