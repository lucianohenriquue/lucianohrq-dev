export function ArrowUpRightIcon({ className = 'm-arrow' }) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

export function CopyIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function SunIcon() {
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

export function MoonIcon() {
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

/**
 * Ícone compacto e colorido por tecnologia para tirar os chips da stack do visual genérico.
 */
export function TechBadgeIcon({ name }) {
  const key = name.toLowerCase();

  if (key.includes('python')) {
    return (
      <svg className="tech-ico" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#3776AB"
          d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.3v.6H6S3 6.2 3 10.6c0 4.4 2.6 4.2 2.6 4.2h1.5v-2.1s-.1-2.6 2.6-2.6h4.4s2.5 0 2.5-2.4V4.5S17 2 11.9 2Zm-2.1 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
        />
        <path
          fill="#FFD43B"
          d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9v-2H12v-.6h6s3 .3 3-4.1c0-4.4-2.6-4.2-2.6-4.2h-1.5v2.1s.1 2.6-2.6 2.6H9.9s-2.5 0-2.5 2.4v3.2S7 22 12.1 22Zm2.1-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
        />
      </svg>
    );
  }

  if (key.includes('c#') || key.includes('.net')) {
    return (
      <svg className="tech-ico" viewBox="0 0 24 24" aria-hidden="true">
        <polygon fill="#68217A" points="12,2 21,7 21,17 12,22 3,17 3,7" />
        <text
          x="12"
          y="15"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="monospace"
        >
          {key.includes('.net') ? '.N' : 'C#'}
        </text>
      </svg>
    );
  }

  if (key.includes('godot') || key.includes('gdscript')) {
    return (
      <svg className="tech-ico" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="5" fill="#478CBF" />
        <circle cx="9" cy="12" r="2" fill="#ffffff" />
        <circle cx="15" cy="12" r="2" fill="#ffffff" />
        <circle cx="9" cy="12" r="1" fill="#1d1d1f" />
        <circle cx="15" cy="12" r="1" fill="#1d1d1f" />
      </svg>
    );
  }

  if (key.includes('blender')) {
    return (
      <svg className="tech-ico" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="13.5" cy="13.5" r="6.5" fill="none" stroke="#EA7600" strokeWidth="2.8" />
        <circle cx="13.5" cy="13.5" r="2.6" fill="#265787" />
        <path d="M3.5 11h6.5M6 7l4.5 2.6" stroke="#EA7600" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes('javascript') || key.includes('node')) {
    return (
      <svg className="tech-ico" viewBox="0 0 24 24" aria-hidden="true">
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="4"
          fill={key.includes('node') ? '#339933' : '#F7DF1E'}
        />
        <text
          x="12"
          y="15.5"
          textAnchor="middle"
          fill={key.includes('node') ? '#ffffff' : '#1d1d1f'}
          fontSize="8.5"
          fontWeight="800"
          fontFamily="monospace"
        >
          {key.includes('node') ? 'JS' : 'JS'}
        </text>
      </svg>
    );
  }

  if (key.includes('postgres')) {
    return (
      <svg className="tech-ico" viewBox="0 0 24 24" aria-hidden="true">
        <ellipse cx="12" cy="7" rx="7" ry="3.2" fill="#336791" />
        <path
          d="M5 7v10c0 1.8 3.1 3.2 7 3.2s7-1.4 7-3.2V7"
          fill="none"
          stroke="#336791"
          strokeWidth="2.2"
        />
        <path d="M5 12c0 1.8 3.1 3.2 7 3.2s7-1.4 7-3.2" fill="none" stroke="#336791" strokeWidth="1.8" />
      </svg>
    );
  }

  if (key.includes('supabase')) {
    return (
      <svg className="tech-ico" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#3ECF8E" d="M13.5 2 4.5 13.5h7L10.5 22l9-11.5h-7L13.5 2Z" />
      </svg>
    );
  }

  if (key.includes('figma')) {
    return (
      <svg className="tech-ico" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="9.5" cy="6.5" r="2.8" fill="#F24E1E" />
        <circle cx="14.5" cy="6.5" r="2.8" fill="#FF7262" />
        <circle cx="9.5" cy="12" r="2.8" fill="#A259FF" />
        <circle cx="14.5" cy="12" r="2.8" fill="#1ABCFE" />
        <circle cx="9.5" cy="17.5" r="2.8" fill="#0ACF83" />
      </svg>
    );
  }

  if (key.includes('vercel')) {
    return (
      <svg className="tech-ico" viewBox="0 0 24 24" aria-hidden="true">
        <polygon fill="currentColor" points="12,4 21,19 3,19" />
      </svg>
    );
  }

  if (key.includes('git')) {
    return (
      <svg className="tech-ico" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="7" cy="6" r="2.4" fill="#F05032" />
        <circle cx="17" cy="10" r="2.4" fill="#F05032" />
        <circle cx="7" cy="18" r="2.4" fill="#F05032" />
        <path
          d="M7 8.4v7.2M7 10c0 3 10 1 10 0"
          fill="none"
          stroke="#F05032"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key.includes('obsidian')) {
    return (
      <svg className="tech-ico" viewBox="0 0 24 24" aria-hidden="true">
        <polygon fill="#7C3AED" points="12,2 19,8 16,21 7,19 5,9" />
        <polygon fill="#A78BFA" points="12,2 19,8 12,13" />
      </svg>
    );
  }

  if (key.includes('n8n')) {
    return (
      <svg className="tech-ico" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M6.5 12h4.5m0 0c1.5 0 2-3 3.5-3h2.5m-6 3c1.5 0 2 3 3.5 3h2.5"
          fill="none"
          stroke="#EA4B71"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="5" cy="12" r="2.2" fill="#EA4B71" />
        <circle cx="11.5" cy="12" r="2.2" fill="#EA4B71" />
        <circle cx="18.5" cy="9" r="2.2" fill="#FF6D5A" />
        <circle cx="18.5" cy="15" r="2.2" fill="#FF6D5A" />
      </svg>
    );
  }

  if (key.includes('playwright')) {
    return (
      <svg className="tech-ico" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="9" cy="12" r="5" fill="#2EAD33" />
        <circle cx="15.5" cy="12" r="4.5" fill="#E2574C" opacity="0.9" />
      </svg>
    );
  }

  // Fallback técnico minimalista (ponto de acento)
  return <span className="tech-dot" aria-hidden="true" />;
}
