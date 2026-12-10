/**
 * Previews visuais técnicos exclusivos por projeto (sem fotos stock genéricas).
 * Cada frame suporta entrada/saída via clip-path + scale e zoom 1.03 no hover do card.
 */
export default function ProjectVisual({ num }) {
  if (num === '01') {
    // Futequebra 5v5: campo tático + vetores de predição/rollback
    return (
      <div className="proj-frame" aria-hidden="true">
        <svg className="proj-art" viewBox="0 0 420 150" fill="none">
          <rect width="420" height="150" className="pv-bg" />
          <rect x="26" y="18" width="368" height="114" rx="10" className="pv-stroke" />
          <line x1="210" y1="18" x2="210" y2="132" className="pv-stroke" />
          <circle cx="210" cy="75" r="24" className="pv-stroke" />
          <rect x="26" y="45" width="42" height="60" className="pv-stroke" />
          <rect x="352" y="45" width="42" height="60" className="pv-stroke" />
          {/* Vetor de rollback / predição */}
          <path
            d="M115 92 Q 175 44, 245 64 T 325 56"
            className="pv-accent-dashed"
          />
          <circle cx="115" cy="92" r="6" className="pv-dot-accent" />
          <circle cx="164" cy="54" r="5" className="pv-dot-muted" />
          <circle cx="245" cy="64" r="6" className="pv-dot-accent" />
          <circle cx="288" cy="98" r="5" className="pv-dot-muted" />
          <circle cx="325" cy="56" r="4.5" className="pv-dot-head" />
          <text x="36" y="34" className="pv-tag">TICK 60HZ · ROLLBACK</text>
        </svg>
      </div>
    );
  }

  if (num === '02') {
    // Besta Feras: topografia 3D / ecossistema / shader toon
    return (
      <div className="proj-frame" aria-hidden="true">
        <svg className="proj-art" viewBox="0 0 420 150" fill="none">
          <rect width="420" height="150" className="pv-bg" />
          <path d="M0 118 Q 75 74, 155 102 T 315 86 T 420 108 L 420 150 L 0 150 Z" className="pv-fill-soft" />
          <path d="M0 104 Q 95 48, 195 88 T 420 72" className="pv-stroke" />
          <path d="M0 126 Q 115 82, 230 112 T 420 96" className="pv-accent-line" />
          {/* Bandos MultiMesh */}
          <polygon points="145,56 154,60 147,64" className="pv-dot-accent" />
          <polygon points="165,48 174,52 167,56" className="pv-dot-accent" />
          <polygon points="182,60 191,64 184,68" className="pv-dot-accent" />
          <circle cx="315" cy="44" r="14" className="pv-stroke" />
          <circle cx="315" cy="44" r="6" className="pv-dot-accent" />
          <text x="26" y="30" className="pv-tag">MULTIMESH · TOON GLSL</text>
        </svg>
      </div>
    );
  }

  if (num === '03') {
    // Cortex Studio: waveform de picos + recorte 9:16
    return (
      <div className="proj-frame" aria-hidden="true">
        <svg className="proj-art" viewBox="0 0 420 150" fill="none">
          <rect width="420" height="150" className="pv-bg" />
          {/* Barras de áudio / detecção de picos */}
          {[
            26, 40, 22, 54, 72, 36, 28, 86, 102, 64, 42, 30, 78, 92, 46, 32, 58, 38,
          ].map((h, i) => (
            <rect
              key={i}
              x={28 + i * 14}
              y={116 - h * 0.72}
              width="7"
              height={h * 0.72}
              rx="3.5"
              className={h > 70 ? 'pv-dot-accent' : 'pv-bar-muted'}
            />
          ))}
          {/* Frame de recorte vertical */}
          <rect x="312" y="24" width="76" height="102" rx="10" className="pv-accent-line" />
          <rect x="334" y="42" width="32" height="32" rx="8" className="pv-stroke" />
          <line x1="326" y1="98" x2="374" y2="98" className="pv-accent-line" />
          <line x1="334" y1="108" x2="366" y2="108" className="pv-stroke" />
          <text x="28" y="28" className="pv-tag">PEAK DETECT · FFMPEG</text>
        </svg>
      </div>
    );
  }

  if (num === '04') {
    // Segundo Cérebro & Multiagentes: grafo hub-and-spoke MCP
    return (
      <div className="proj-frame" aria-hidden="true">
        <svg className="proj-art" viewBox="0 0 420 150" fill="none">
          <rect width="420" height="150" className="pv-bg" />
          <line x1="210" y1="76" x2="96" y2="48" className="pv-stroke" />
          <line x1="210" y1="76" x2="106" y2="114" className="pv-stroke" />
          <line x1="210" y1="76" x2="322" y2="46" className="pv-accent-line" />
          <line x1="210" y1="76" x2="326" y2="112" className="pv-stroke" />
          <circle cx="210" cy="76" r="22" className="pv-fill-soft" />
          <circle cx="210" cy="76" r="22" className="pv-accent-line" />
          <circle cx="210" cy="76" r="6" className="pv-dot-accent" />
          <rect x="52" y="34" width="66" height="26" rx="8" className="pv-node-box" />
          <rect x="64" y="100" width="66" height="26" rx="8" className="pv-node-box" />
          <rect x="298" y="32" width="76" height="26" rx="8" className="pv-node-box" />
          <rect x="298" y="98" width="76" height="26" rx="8" className="pv-node-box" />
          <text x="85" y="51" textAnchor="middle" className="pv-tag">VAULT</text>
          <text x="97" y="117" textAnchor="middle" className="pv-tag">SKILLS</text>
          <text x="336" y="49" textAnchor="middle" className="pv-tag">MCP</text>
          <text x="336" y="115" textAnchor="middle" className="pv-tag">AGENTS</text>
        </svg>
      </div>
    );
  }

  // 05: Pesquisa LAIC — mapa de vulnerabilidade e clusters
  return (
    <div className="proj-frame" aria-hidden="true">
      <svg className="proj-art" viewBox="0 0 420 150" fill="none">
        <rect width="420" height="150" className="pv-bg" />
        {/* Grade de coordenadas */}
        {[35, 75, 115].map((y) => (
          <line key={y} x1="24" y1={y} x2="396" y2={y} className="pv-grid" />
        ))}
        {[90, 170, 250, 330].map((x) => (
          <line key={x} x1={x} y1="18" x2={x} y2="132" className="pv-grid" />
        ))}
        {/* Clusters de vulnerabilidade */}
        <circle cx="140" cy="82" r="28" className="pv-fill-soft" />
        <circle cx="140" cy="82" r="12" className="pv-accent-line" />
        <circle cx="140" cy="82" r="4" className="pv-dot-accent" />
        <circle cx="268" cy="64" r="34" className="pv-fill-soft" />
        <circle cx="268" cy="64" r="16" className="pv-accent-dashed" />
        <circle cx="268" cy="64" r="4.5" className="pv-dot-accent" />
        <circle cx="322" cy="102" r="14" className="pv-stroke" />
        <circle cx="322" cy="102" r="3.5" className="pv-dot-head" />
        <text x="28" y="30" className="pv-tag">LAIC · GEO CLUSTERING</text>
      </svg>
    </div>
  );
}
