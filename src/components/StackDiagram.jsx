/**
 * Mini-diagrama técnico com pulsos percorrendo as trilhas (taste-skill house rule 7).
 */
export default function StackDiagram({ lang }) {
  const pt = lang === 'pt';

  return (
    <div className="stack-diagram" aria-label={pt ? 'Fluxo de engenharia' : 'Engineering flow'}>
      <svg
        className="diagram-svg"
        viewBox="0 0 820 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={pt ? 'Arquitetura de engenharia de software e IA' : 'Software and AI architecture'}
      >
        {/* Trilhas base */}
        <path
          id="lane-in"
          d="M 150 90 L 315 90"
          className="dg-line"
        />
        <path
          id="lane-top"
          d="M 485 90 C 545 90, 545 36, 615 36"
          className="dg-line"
        />
        <path
          id="lane-mid"
          d="M 485 90 L 615 90"
          className="dg-line"
        />
        <path
          id="lane-bot"
          d="M 485 90 C 545 90, 545 144, 615 144"
          className="dg-line"
        />

        {/* Pulsos animados (pausados em prefers-reduced-motion via CSS) */}
        <path d="M 150 90 L 315 90" className="dg-pulse dg-pulse-1" />
        <path d="M 485 90 C 545 90, 545 36, 615 36" className="dg-pulse dg-pulse-2" />
        <path d="M 485 90 L 615 90" className="dg-pulse dg-pulse-3" />
        <path d="M 485 90 C 545 90, 545 144, 615 144" className="dg-pulse dg-pulse-4" />

        {/* Nó de Entrada */}
        <g transform="translate(18, 60)">
          <rect width="132" height="60" rx="14" className="dg-node" />
          <text x="66" y="27" textAnchor="middle" className="dg-kicker">
            {pt ? 'ENTRADA' : 'INPUT'}
          </text>
          <text x="66" y="45" textAnchor="middle" className="dg-label">
            {pt ? 'Problema Real' : 'Real Problem'}
          </text>
        </g>

        {/* Hub Central */}
        <g transform="translate(315, 50)">
          <rect width="170" height="80" rx="16" className="dg-node dg-node-core" />
          <text x="85" y="31" textAnchor="middle" className="dg-kicker dg-kicker-core">
            {pt ? 'NÚCLEO TÉCNICO' : 'CORE ENGINE'}
          </text>
          <text x="85" y="51" textAnchor="middle" className="dg-label dg-label-core">
            Python · C# · LLMs
          </text>
          <text x="85" y="67" textAnchor="middle" className="dg-sub">
            MCP · PostgreSQL · AWS
          </text>
        </g>

        {/* Saída 1: IA & Automação */}
        <g transform="translate(615, 12)">
          <rect width="186" height="48" rx="12" className="dg-node" />
          <text x="16" y="29" className="dg-label">
            {pt ? 'Agentes & Automação' : 'Agents & Automation'}
          </text>
        </g>

        {/* Saída 2: Web & Cloud */}
        <g transform="translate(615, 66)">
          <rect width="186" height="48" rx="12" className="dg-node" />
          <text x="16" y="29" className="dg-label">
            {pt ? 'Web, APIs & Cloud' : 'Web, APIs & Cloud'}
          </text>
        </g>

        {/* Saída 3: Game Dev 3D */}
        <g transform="translate(615, 120)">
          <rect width="186" height="48" rx="12" className="dg-node" />
          <text x="16" y="29" className="dg-label">
            {pt ? 'Jogos 3D & Multiplayer' : '3D & Multiplayer Games'}
          </text>
        </g>
      </svg>
    </div>
  );
}
