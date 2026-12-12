/**
 * Previews visuais técnicos por ID estável de projeto, com destaques em verde esmeralda.
 */
export default function ProjectVisual({ id }) {
  if (id === 'laic') {
    // Pesquisa LAIC — malha geoespacial + clusters de vulnerabilidade
    return (
      <div className="proj-frame" aria-hidden="true">
        <svg className="proj-art" viewBox="0 0 420 230" fill="none">
          <rect width="420" height="230" fill="#09090b" />
          {[46, 92, 138, 184].map((y) => (
            <line key={y} x1="24" y1={y} x2="396" y2={y} className="pv-grid" />
          ))}
          {[82, 164, 246, 328].map((x) => (
            <line key={x} x1={x} y1="24" x2={x} y2="206" className="pv-grid" />
          ))}
          <circle cx="144" cy="126" r="42" className="pv-fill-accent" />
          <circle cx="144" cy="126" r="18" className="pv-stroke-accent" />
          <circle cx="144" cy="126" r="5" className="pv-dot-accent" />

          <circle cx="274" cy="96" r="52" className="pv-fill-soft" />
          <circle cx="274" cy="96" r="24" className="pv-accent-dashed" />
          <circle cx="274" cy="96" r="5.5" className="pv-dot-white" />

          <circle cx="328" cy="158" r="18" className="pv-stroke" />
          <circle cx="328" cy="158" r="4" className="pv-dot-accent" />

          <rect x="28" y="26" width="142" height="20" rx="6" className="pv-pill" />
          <text x="38" y="39" className="pv-tag">LAIC · GEO CLUSTERING</text>
          <text x="392" y="206" textAnchor="end" className="pv-mono-dim">SAÚDE PÚBLICA · IA APLICADA</text>
        </svg>
      </div>
    );
  }

  if (id === 'second-brain') {
    // Segundo Cérebro & Multiagentes: grafo neural hub-and-spoke
    return (
      <div className="proj-frame" aria-hidden="true">
        <svg className="proj-art" viewBox="0 0 420 230" fill="none">
          <defs>
            <radialGradient id="g04" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#0f231c" />
              <stop offset="100%" stopColor="#09090b" />
            </radialGradient>
          </defs>
          <rect width="420" height="230" fill="url(#g04)" />
          <line x1="210" y1="116" x2="96" y2="72" className="pv-stroke" />
          <line x1="210" y1="116" x2="104" y2="166" className="pv-stroke" />
          <line x1="210" y1="116" x2="324" y2="70" className="pv-stroke-accent" />
          <line x1="210" y1="116" x2="324" y2="166" className="pv-stroke" />
          <circle cx="210" cy="116" r="32" className="pv-fill-accent" />
          <circle cx="210" cy="116" r="32" className="pv-stroke-accent" />
          <circle cx="210" cy="116" r="7" className="pv-dot-accent" />
          <rect x="44" y="56" width="84" height="32" rx="9" className="pv-node-box" />
          <rect x="52" y="150" width="84" height="32" rx="9" className="pv-node-box" />
          <rect x="288" y="54" width="88" height="32" rx="9" className="pv-node-box-hi" />
          <rect x="288" y="150" width="88" height="32" rx="9" className="pv-node-box" />
          <text x="86" y="76" textAnchor="middle" className="pv-tag">OBSIDIAN</text>
          <text x="94" y="170" textAnchor="middle" className="pv-tag">SKILLS</text>
          <text x="332" y="74" textAnchor="middle" className="pv-tag-dark">MCP HUB</text>
          <text x="332" y="170" textAnchor="middle" className="pv-tag">AGENTS</text>
          <text x="210" y="210" textAnchor="middle" className="pv-mono-dim">ORQUESTRAÇÃO MULTIAGENTE · CLI</text>
        </svg>
      </div>
    );
  }

  if (id === 'cortex') {
    // Cortex Studio: editor de cortes 9:16 + espectro de áudio com picos destacados
    return (
      <div className="proj-frame" aria-hidden="true">
        <svg className="proj-art" viewBox="0 0 420 230" fill="none">
          <rect width="420" height="230" fill="#0a0a0c" />
          <rect x="24" y="24" width="372" height="182" rx="14" className="pv-window" />
          <circle cx="42" cy="40" r="3" fill="#10b981" />
          <circle cx="53" cy="40" r="3" fill="rgba(255,255,255,0.22)" />
          <circle cx="64" cy="40" r="3" fill="rgba(255,255,255,0.12)" />
          <line x1="24" y1="54" x2="396" y2="54" className="pv-stroke" />
          {[
            28, 44, 24, 58, 84, 38, 30, 96, 114, 70, 44, 32, 86, 102, 52, 34, 62, 40,
          ].map((h, i) => (
            <rect
              key={i}
              x={40 + i * 13}
              y={174 - h * 0.85}
              width="6.5"
              height={h * 0.85}
              rx="3"
              className={h > 78 ? 'pv-dot-accent' : 'pv-bar-muted'}
            />
          ))}
          <rect x="296" y="68" width="82" height="122" rx="10" className="pv-stroke-accent" />
          <rect x="319" y="88" width="36" height="36" rx="8" className="pv-accent-dashed" />
          <line x1="312" y1="154" x2="362" y2="154" className="pv-stroke-bright" />
          <line x1="322" y1="166" x2="352" y2="166" className="pv-stroke" />
          <text x="80" y="43" className="pv-tag">PEAK DETECT · FFMPEG PIPELINE</text>
        </svg>
      </div>
    );
  }

  if (id === 'futequebra') {
    // Futequebra 5v5: campo tático dark + telemetria de rollback 60Hz
    return (
      <div className="proj-frame" aria-hidden="true">
        <svg className="proj-art" viewBox="0 0 420 230" fill="none">
          <defs>
            <radialGradient id="g01" cx="72%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#0e221b" />
              <stop offset="100%" stopColor="#09090b" />
            </radialGradient>
          </defs>
          <rect width="420" height="230" fill="url(#g01)" />
          <rect x="28" y="34" width="364" height="162" rx="14" className="pv-stroke-bright" />
          <line x1="210" y1="34" x2="210" y2="196" className="pv-stroke" />
          <circle cx="210" cy="115" r="32" className="pv-stroke" />
          <rect x="28" y="72" width="46" height="86" className="pv-stroke" />
          <rect x="346" y="72" width="46" height="86" className="pv-stroke" />
          <path d="M96 144 Q 168 68, 250 102 T 338 86" className="pv-accent-dashed" />
          <circle cx="96" cy="144" r="7" className="pv-dot-accent" />
          <circle cx="152" cy="84" r="5" className="pv-dot-muted" />
          <circle cx="250" cy="102" r="7" className="pv-dot-accent" />
          <circle cx="294" cy="148" r="5" className="pv-dot-muted" />
          <circle cx="338" cy="86" r="5.5" className="pv-dot-white" />
          <rect x="40" y="46" width="128" height="20" rx="6" className="pv-pill" />
          <text x="50" y="59" className="pv-tag">TICK 60HZ · ROLLBACK</text>
          <text x="378" y="184" textAnchor="end" className="pv-mono-dim">C# 12 / LITENETLIB</text>
        </svg>
      </div>
    );
  }

  // besta-feras: relevo 3D + bandos MultiMesh
  return (
    <div className="proj-frame" aria-hidden="true">
      <svg className="proj-art" viewBox="0 0 420 230" fill="none">
        <defs>
          <linearGradient id="g02" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#121e1a" />
            <stop offset="100%" stopColor="#08080a" />
          </linearGradient>
        </defs>
        <rect width="420" height="230" fill="url(#g02)" />
        <circle cx="326" cy="68" r="34" fill="rgba(16,185,129,0.08)" />
        <circle cx="326" cy="68" r="16" className="pv-stroke-accent" />
        <circle cx="326" cy="68" r="6" className="pv-dot-accent" />
        <path d="M0 156 Q 92 98, 194 134 T 420 112 L 420 230 L 0 230 Z" className="pv-fill-accent" />
        <path d="M0 144 Q 98 76, 206 122 T 420 100" className="pv-stroke-accent" />
        <path d="M0 176 Q 118 124, 240 160 T 420 142" className="pv-stroke" />
        <polygon points="122,94 136,99 125,105" className="pv-dot-accent" />
        <polygon points="148,80 162,85 151,91" className="pv-dot-accent" />
        <polygon points="168,98 182,103 171,109" className="pv-dot-white" />
        <polygon points="196,86 208,90 199,95" className="pv-dot-muted" />
        <rect x="28" y="26" width="140" height="20" rx="6" className="pv-pill" />
        <text x="38" y="39" className="pv-tag">MULTIMESH · TOON GLSL</text>
        <text x="392" y="206" textAnchor="end" className="pv-mono-dim">GODOT 4 / BLENDER 3D</text>
      </svg>
    </div>
  );
}
