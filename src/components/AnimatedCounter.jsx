import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/useMotion';

/**
 * Contador numérico animado com easeOutExpo ao entrar na viewport,
 * replicando a contagem suave da seção de métricas do vídeo de referência.
 */
export default function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
  duration = 1350,
  format = false,
}) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(reduced ? target : 0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (reduced) {
      setValue(target);
      return undefined;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setValue(target);
      return undefined;
    }

    let rafId = 0;

    const run = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const start = performance.now();

      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        // easeOutExpo
        const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        setValue(Math.round(target * eased));
        if (t < 1) {
          rafId = window.requestAnimationFrame(step);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    io.observe(node);
    return () => {
      io.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [target, duration, reduced]);

  const formatted = format ? value.toLocaleString('pt-BR') : String(value);

  return (
    <span ref={ref} className="metric-num-val">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
