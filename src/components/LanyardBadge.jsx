import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/useMotion';
import { CheckIcon, CopyIcon } from './TechIcons';

/**
 * Crachá 3D interativo pendurado em cordão (lanyard), inspirado no elemento central
 * do vídeo de referência. Suporta física de mola (spring pendulum), arraste/inclinação
 * em tempo real com o ponteiro e giro 180° ao clicar para revelar o verso técnico.
 */
export default function LanyardBadge({ lang, email, photoSrc = '/assets/luciano-portrait.jpg' }) {
  const stageRef = useRef(null);
  const cardWrapRef = useRef(null);
  const strapPathRef = useRef(null);
  const strapHighlightRef = useRef(null);
  const glareFrontRef = useRef(null);
  const glareBackRef = useRef(null);

  const reduced = usePrefersReducedMotion();
  const [flipped, setFlipped] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [copied, setCopied] = useState(false);

  // Estado físico mutável fora do ciclo React para 60fps sem re-renders
  const physRef = useRef({
    x: 0,
    y: -18,
    vx: 0,
    vy: 0,
    rotX: 4,
    rotY: -12,
    rotZ: 4.5,
    vRotX: 0,
    vRotY: 0,
    vRotZ: 0,
    targetX: 0,
    targetY: 0,
    targetRotX: 0,
    targetRotY: 0,
    flipTarget: 0,
    flipCurrent: 0,
    vFlip: 0,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    movedDist: 0,
    pointerInside: false,
  });

  useEffect(() => {
    physRef.current.flipTarget = flipped ? 180 : 0;
  }, [flipped]);

  useEffect(() => {
    if (reduced) {
      if (cardWrapRef.current) {
        cardWrapRef.current.style.transform = `translate3d(0px, 0px, 0px) rotateY(${
          flipped ? 180 : 0
        }deg)`;
      }
      return undefined;
    }

    let rafId = 0;
    let last = performance.now();

    // Impulso inicial sutil de queda do crachá na entrada da página
    physRef.current.y = -42;
    physRef.current.rotZ = 7;
    physRef.current.rotY = -24;

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.032);
      last = now;
      const p = physRef.current;

      // Balanço orgânico bem suave quando em repouso
      const t = now * 0.001;
      const idleSwayX = p.dragging || p.pointerInside ? 0 : Math.sin(t * 1.15) * 5.5;
      const idleRotY = p.dragging || p.pointerInside ? 0 : Math.sin(t * 0.85) * 6.5;
      const idleRotX = p.dragging || p.pointerInside ? 0 : Math.cos(t * 0.72) * 2.2;

      const tx = p.targetX + idleSwayX;
      const ty = p.targetY;
      const tRotX = p.targetRotX + idleRotX;
      const tRotY = p.targetRotY + idleRotY;

      // Mola (stiffness + damping ~0.82 -> sensação premium, sem bounce exagerado)
      const kPos = p.dragging ? 180 : 62;
      const dPos = p.dragging ? 18 : 7.8;

      const ax = (tx - p.x) * kPos - p.vx * dPos;
      const ay = (ty - p.y) * kPos - p.vy * dPos;
      p.vx += ax * dt;
      p.vy += ay * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      // Rotação Z acoplada ao deslocamento lateral (efeito real de pêndulo)
      const tRotZ = -p.x * 0.14 - p.vx * 0.014;
      const aRotZ = (tRotZ - p.rotZ) * 90 - p.vRotZ * 9.5;
      p.vRotZ += aRotZ * dt;
      p.rotZ += p.vRotZ * dt;

      const aRotX = (tRotX - p.rotX) * 95 - p.vRotX * 11;
      p.vRotX += aRotX * dt;
      p.rotX += p.vRotX * dt;

      const aRotY = (tRotY - p.rotY) * 95 - p.vRotY * 11;
      p.vRotY += aRotY * dt;
      p.rotY += p.vRotY * dt;

      // Mola dedicada para o flip 180°
      const aFlip = (p.flipTarget - p.flipCurrent) * 110 - p.vFlip * 15.5;
      p.vFlip += aFlip * dt;
      p.flipCurrent += p.vFlip * dt;

      const totalRotY = p.rotY + p.flipCurrent;

      if (cardWrapRef.current) {
        cardWrapRef.current.style.transform = `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(
          2
        )}px, 0px) rotateZ(${p.rotZ.toFixed(2)}deg) rotateX(${p.rotX.toFixed(
          2
        )}deg) rotateY(${totalRotY.toFixed(2)}deg)`;
      }

      // Atualiza curva do cordão SVG seguindo a posição do topo do crachá
      const endX = 160 + p.x;
      const endY = 206 + p.y;
      const ctrlX = 160 + p.x * 0.42;
      const ctrlY = 104 + p.y * 0.25;
      const d = `M 146 -12 Q ${ctrlX - 10} ${ctrlY} ${endX - 6} ${endY} L ${
        endX + 6
      } ${endY} Q ${ctrlX + 10} ${ctrlY} 174 -12 Z`;

      if (strapPathRef.current) strapPathRef.current.setAttribute('d', d);
      if (strapHighlightRef.current) {
        strapHighlightRef.current.setAttribute(
          'd',
          `M 160 -12 Q ${ctrlX} ${ctrlY} ${endX} ${endY}`
        );
      }

      // Brilho especular suave no cartão conforme ângulo 3D
      const gx = 50 + (p.rotY / 28) * 35;
      const gy = 45 - (p.rotX / 20) * 35;
      const bg = `radial-gradient(circle at ${gx.toFixed(1)}% ${gy.toFixed(
        1
      )}%, rgba(255,255,255,0.28), rgba(255,255,255,0) 58%)`;
      if (glareFrontRef.current) glareFrontRef.current.style.background = bg;
      if (glareBackRef.current) glareBackRef.current.style.background = bg;

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [reduced, flipped]);

  const handlePointerDown = (e) => {
    if (e.target.closest('button')) return;
    const p = physRef.current;
    p.dragging = true;
    p.dragStartX = e.clientX;
    p.dragStartY = e.clientY;
    p.movedDist = 0;
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const p = physRef.current;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;

    if (p.dragging) {
      const dx = e.clientX - p.dragStartX;
      const dy = e.clientY - p.dragStartY;
      p.movedDist = Math.hypot(dx, dy);
      p.targetX = Math.max(-68, Math.min(68, dx * 0.65));
      p.targetY = Math.max(-24, Math.min(48, dy * 0.55));
      p.targetRotY = Math.max(-34, Math.min(34, dx * 0.28));
      p.targetRotX = Math.max(-18, Math.min(18, -dy * 0.18));
      return;
    }

    p.pointerInside = true;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    p.targetRotY = nx * 16;
    p.targetRotX = -ny * 10;
    p.targetX = nx * 8;
    p.targetY = ny * 5;
  };

  const handlePointerUp = () => {
    const p = physRef.current;
    if (!p.dragging) return;
    p.dragging = false;
    p.targetX = 0;
    p.targetY = 0;
    p.targetRotX = 0;
    p.targetRotY = 0;
    setDragging(false);
  };

  const handleCardClick = (e) => {
    if (e.target.closest('button')) return;
    if (physRef.current.movedDist >= 9) {
      physRef.current.movedDist = 0;
      return;
    }
    setFlipped((prev) => !prev);
  };

  const handlePointerLeave = () => {
    const p = physRef.current;
    p.pointerInside = false;
    if (!p.dragging) {
      p.targetX = 0;
      p.targetY = 0;
      p.targetRotX = 0;
      p.targetRotY = 0;
    }
  };

  const handleCopy = async (e) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const pt = lang === 'pt';

  return (
    <div
      ref={stageRef}
      className={`lanyard-stage${dragging ? ' is-dragging' : ''}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label={pt ? 'Crachá interativo 3D de Luciano Henrique' : 'Interactive 3D badge of Luciano Henrique'}
    >
      {/* Cordão dinâmico preso ao topo */}
      <svg className="lanyard-strap-svg" viewBox="0 0 320 220" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="strapGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#121215" stopOpacity="0.15" />
            <stop offset="28%" stopColor="#26262c" stopOpacity="1" />
            <stop offset="72%" stopColor="#2d2d34" stopOpacity="1" />
            <stop offset="100%" stopColor="#141418" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path ref={strapPathRef} d="M 146 -12 Q 150 104 154 206 L 166 206 Q 170 104 174 -12 Z" fill="url(#strapGrad)" />
        <path
          ref={strapHighlightRef}
          d="M 160 -12 Q 160 104 160 206"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />
      </svg>

      {/* Corpo 3D do crachá */}
      <div
        ref={cardWrapRef}
        className="lanyard-card-wrap"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onClick={handleCardClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setFlipped((prev) => !prev);
          }
        }}
        aria-pressed={flipped}
        aria-label={
          pt
            ? 'Crachá 3D interativo. Arraste para balançar ou clique para virar.'
            : 'Interactive 3D badge. Drag to swing or click to flip.'
        }
      >
        {/* Clipe metálico superior */}
        <div className="lanyard-clip" aria-hidden="true">
          <span className="lanyard-ring" />
          <span className="lanyard-clasp" />
        </div>

        {/* FRENTE DO CRACHÁ (Branco editorial off-white com foto P&B dramática) */}
        <div className="lanyard-face lanyard-front">
          <div className="lanyard-glare" ref={glareFrontRef} aria-hidden="true" />
          <div className="lanyard-slot" aria-hidden="true" />

          <div className="lanyard-photo-frame">
            <img
              src={photoSrc}
              alt="Luciano Henrique"
              className="lanyard-photo"
              draggable="false"
            />
            <div className="lanyard-photo-vignette" aria-hidden="true" />
          </div>

          <div className="lanyard-identity">
            <span className="lanyard-wordmark">LUCIANO HENRIQUE</span>
            <span className="lanyard-role">
              {pt ? 'ENGENHARIA DE SOFTWARE & IA' : 'SOFTWARE & AI ENGINEERING'}
            </span>
          </div>

          <div className="lanyard-tags-grid">
            <span>AI ENGINEERING</span>
            <span>AWS CLOUD</span>
            <span>AUTOMAÇÃO</span>
            <span>GAME DEV 3D</span>
          </div>

          <div className="lanyard-footer">
            <span>UNDB · 2025—2029</span>
            <span>lucianohrq.dev</span>
          </div>
        </div>

        {/* VERSO DO CRACHÁ (Noir técnico com console/status e cópia rápida de e-mail) */}
        <div className="lanyard-face lanyard-back">
          <div className="lanyard-glare" ref={glareBackRef} aria-hidden="true" />
          <div className="lanyard-slot lanyard-slot-dark" aria-hidden="true" />

          <div className="lanyard-back-head">
            <span className="lanyard-live-dot" aria-hidden="true" />
            <span>{pt ? 'CREDENCIAL TÉCNICA' : 'TECHNICAL CREDENTIAL'}</span>
          </div>

          <div className="lanyard-back-rows">
            <div className="lanyard-back-row">
              <span className="lb-k">{pt ? 'FORMAÇÃO' : 'DEGREE'}</span>
              <span className="lb-v">Eng. de Software · UNDB</span>
            </div>
            <div className="lanyard-back-row">
              <span className="lb-k">{pt ? 'FOCO' : 'FOCUS'}</span>
              <span className="lb-v">AI Engineering & AWS Cloud</span>
            </div>
            <div className="lanyard-back-row">
              <span className="lb-k">{pt ? 'PESQUISA' : 'RESEARCH'}</span>
              <span className="lb-v">LAIC · Data Science & AI</span>
            </div>
            <div className="lanyard-back-row">
              <span className="lb-k">{pt ? 'LOCAL' : 'LOCATION'}</span>
              <span className="lb-v">São Luís, MA · UTC-3</span>
            </div>
            <div className="lanyard-back-row">
              <span className="lb-k">{pt ? 'IDIOMAS' : 'LANGUAGES'}</span>
              <span className="lb-v">{pt ? 'PT-BR · Inglês Fluente' : 'PT-BR · Fluent English'}</span>
            </div>
          </div>

          <div className="lanyard-back-actions">
            <button
              type="button"
              className={`lanyard-copy-btn${copied ? ' is-copied' : ''}`}
              onClick={handleCopy}
            >
              {copied ? <CheckIcon /> : <CopyIcon />}
              <span>{copied ? (pt ? 'E-mail copiado' : 'Email copied') : email}</span>
            </button>
          </div>

          <div className="lanyard-barcode" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>

      <p className="lanyard-hint">
        {pt ? 'Arraste para balançar · Clique para girar' : 'Drag to swing · Click to flip'}
      </p>
    </div>
  );
}
