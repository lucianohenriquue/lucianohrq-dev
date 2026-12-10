import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { CheckIcon, CopyIcon } from './TechIcons';

const TABS_DATA = {
  pt: [
    {
      id: 'ai',
      label: 'IA & MCP',
      file: 'orchestrator.py',
      status: 'pipeline ativo · LLM + RAG',
      lines: [
        { k: 'stack', v: 'Python · MCP · PostgreSQL + pgvector' },
        { k: 'foco', v: 'Agentes autônomos & avaliação' },
        { k: 'cloud', v: 'AWS Cloud & Machine Learning' },
        { k: 'pesquisa', v: 'LAIC · Busca ativa preventiva' },
      ],
      metricLabel: 'Contexto',
      metricValue: 'Multiagente + Obsidian',
    },
    {
      id: 'gamedev',
      label: 'Game Dev',
      file: 'match_sim.cs',
      status: '60Hz determinístico · C# 12',
      lines: [
        { k: 'engine', v: 'Godot 4.7 · .NET · GDScript' },
        { k: 'rede', v: 'Autoritativa · Predição + Rollback' },
        { k: 'arte_3d', v: 'Blender · Shaders GLSL · Aseprite' },
        { k: 'projetos', v: 'Futequebra 5v5 · Besta Feras 3D' },
      ],
      metricLabel: 'Meta',
      metricValue: 'Estúdio indie autoral',
    },
    {
      id: 'auto',
      label: 'Automação',
      file: 'cortex_cut.py',
      status: 'CLI + Desktop · FFmpeg',
      lines: [
        { k: 'app', v: 'Cortex Studio · Cortes de lives' },
        { k: 'etapas', v: 'Picos → Face track → Legenda → Render' },
        { k: 'web', v: 'React · Vite · Vercel · Supabase' },
        { k: 'estilo', v: 'Modular, testado e reproduzível' },
      ],
      metricLabel: 'Entrega',
      metricValue: 'Zero tarefa repetitiva',
    },
  ],
  en: [
    {
      id: 'ai',
      label: 'AI & MCP',
      file: 'orchestrator.py',
      status: 'active pipeline · LLM + RAG',
      lines: [
        { k: 'stack', v: 'Python · MCP · PostgreSQL + pgvector' },
        { k: 'focus', v: 'Autonomous agents & evals' },
        { k: 'cloud', v: 'AWS Cloud & Machine Learning' },
        { k: 'research', v: 'LAIC · Preventive public health' },
      ],
      metricLabel: 'Setup',
      metricValue: 'Multi-agent + Obsidian',
    },
    {
      id: 'gamedev',
      label: 'Game Dev',
      file: 'match_sim.cs',
      status: '60Hz deterministic · C# 12',
      lines: [
        { k: 'engine', v: 'Godot 4.7 · .NET · GDScript' },
        { k: 'netcode', v: 'Authoritative · Prediction + Rollback' },
        { k: '3d_art', v: 'Blender · Custom GLSL · Aseprite' },
        { k: 'titles', v: 'Futequebra 5v5 · Besta Feras 3D' },
      ],
      metricLabel: 'Long-term',
      metricValue: 'Independent game studio',
    },
    {
      id: 'auto',
      label: 'Automation',
      file: 'cortex_cut.py',
      status: 'CLI + Desktop · FFmpeg',
      lines: [
        { k: 'app', v: 'Cortex Studio · Stream highlights' },
        { k: 'stages', v: 'Peaks → Face track → Captions → Render' },
        { k: 'web', v: 'React · Vite · Vercel · Supabase' },
        { k: 'approach', v: 'Modular, tested, reproducible' },
      ],
      metricLabel: 'Outcome',
      metricValue: 'Zero repetitive work',
    },
  ],
};

export default function HeroConsole({ lang, email }) {
  const tabs = TABS_DATA[lang] || TABS_DATA.pt;
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const tabRefs = useRef([]);
  const [pillStyle, setPillStyle] = useState({ width: 0, x: 0, ready: false });

  useLayoutEffect(() => {
    const el = tabRefs.current[activeIdx];
    if (!el) return;
    setPillStyle({
      width: el.offsetWidth,
      x: el.offsetLeft,
      ready: true,
    });
  }, [activeIdx, lang]);

  useEffect(() => {
    const onResize = () => {
      const el = tabRefs.current[activeIdx];
      if (!el) return;
      setPillStyle({ width: el.offsetWidth, x: el.offsetLeft, ready: true });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeIdx]);

  const current = tabs[activeIdx] || tabs[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback silencioso
    }
  };

  return (
    <div className="hero-console" aria-label="Interactive engineering overview">
      <div className="console-bar">
        <div className="console-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="console-filename">{current.file}</span>
        <span className="console-live">
          <span className="console-live-dot" aria-hidden="true" />
          UTC-3
        </span>
      </div>

      <div className="tab-strip" role="tablist" aria-label="Focus areas">
        <span
          className={`tab-indicator${pillStyle.ready ? ' is-ready' : ''}`}
          style={{
            width: `${pillStyle.width}px`,
            transform: `translateX(${pillStyle.x}px)`,
          }}
          aria-hidden="true"
        />
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            aria-selected={activeIdx === i}
            className={`tab-btn${activeIdx === i ? ' is-active' : ''}`}
            onClick={() => setActiveIdx(i)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div key={`${lang}-${current.id}`} className="console-body" role="tabpanel">
        <div className="console-status">{current.status}</div>
        <dl className="console-kv">
          {current.lines.map((line) => (
            <div key={line.k} className="console-row">
              <dt>{line.k}</dt>
              <dd>{line.v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="console-foot">
        <div className="console-metric">
          <span className="console-metric-label">{current.metricLabel}</span>
          <strong className="console-metric-val">{current.metricValue}</strong>
        </div>

        <button
          type="button"
          className={`copy-chip${copied ? ' is-copied' : ''}`}
          onClick={handleCopy}
          aria-label={lang === 'pt' ? 'Copiar e-mail' : 'Copy e-mail'}
          title={email}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          <span>
            {copied
              ? lang === 'pt'
                ? 'Copiado'
                : 'Copied'
              : lang === 'pt'
                ? 'Copiar e-mail'
                : 'Copy e-mail'}
          </span>
        </button>
      </div>
    </div>
  );
}
