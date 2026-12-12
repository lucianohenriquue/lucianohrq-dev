import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/useMotion';

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

// Domain-warped FBM monochrome atmospheric smoke inspired by the hero backdrop in the reference video.
const FRAGMENT_SHADER = `
  precision mediump float;
  uniform vec2 u_res;
  uniform float u_time;
  uniform vec2 u_mouse;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 5; i++) {
      v += amp * noise(p);
      p = rot * p * 2.02 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_res.xy;
    vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
    vec2 p = (uv - 0.5) * aspect * 2.15;

    // Gentle parallax pull toward cursor
    vec2 m = (u_mouse - 0.5) * aspect;
    p -= m * 0.14;

    float t = u_time * 0.14;

    vec2 q = vec2(
      fbm(p + vec2(0.0, t * 0.45)),
      fbm(p + vec2(5.2, 1.3) - vec2(t * 0.35, 0.0))
    );

    vec2 r = vec2(
      fbm(p + 2.6 * q + vec2(1.7, 9.2) + 0.25 * t),
      fbm(p + 2.6 * q + vec2(8.3, 2.8) - 0.22 * t)
    );

    float f = fbm(p + 2.2 * r);

    // Sculpt crisp wispy smoke tendrils on deep obsidian ground
    float ridge = 1.0 - abs(f * 2.0 - 1.0);
    float wisp = pow(clamp(ridge, 0.0, 1.0), 3.2) * 0.52;
    float mist = smoothstep(0.36, 0.86, f) * 0.24;

    // Subtle pointer illumination halo
    float distMouse = length((uv - u_mouse) * aspect);
    float halo = exp(-distMouse * 2.6) * 0.085;

    // Vignette so edges melt seamlessly into #070708
    float edgeX = smoothstep(0.0, 0.22, uv.x) * smoothstep(1.0, 0.78, uv.x);
    float edgeY = smoothstep(0.0, 0.25, uv.y) * smoothstep(1.0, 0.82, uv.y);
    float vignette = mix(0.28, 1.0, edgeX * edgeY);

    float lum = (wisp + mist + halo) * vignette;
    vec3 base = vec3(0.027, 0.027, 0.031);
    vec3 smoke = vec3(0.84, 0.87, 0.88);
    vec3 emerald = vec3(0.063, 0.725, 0.506);
    vec3 col = base + smoke * clamp(lum, 0.0, 0.34) + emerald * (halo * 0.55 + wisp * 0.07) * vignette;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function SmokeCanvas() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0.62, y: 0.52, tx: 0.62, ty: 0.52 });
  const visibleRef = useRef(true);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const gl =
      canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' }) ||
      canvas.getContext('experimental-webgl');

    if (!gl) return undefined;

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return undefined;

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return undefined;

    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, 'u_res');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse');

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      // Render at capped half-to-1x density for ultra-smooth 60fps smoke
      const scale = Math.min(window.devicePixelRatio || 1, 1.25) * 0.72;
      const w = Math.max(1, Math.floor(rect.width * scale));
      const h = Math.max(1, Math.floor(rect.height * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      mouseRef.current.tx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      mouseRef.current.ty = Math.max(0, Math.min(1, 1 - (e.clientY - rect.top) / rect.height));
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    let rafId = 0;
    const start = performance.now();

    const draw = (now) => {
      if (visibleRef.current) {
        const m = mouseRef.current;
        m.x += (m.tx - m.x) * 0.04;
        m.y += (m.ty - m.y) * 0.04;

        const elapsed = reduced ? 12.0 : (now - start) / 1000;
        gl.uniform2f(resLoc, canvas.width, canvas.height);
        gl.uniform1f(timeLoc, elapsed);
        gl.uniform2f(mouseLoc, m.x, m.y);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      if (!reduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw(start);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} className="hero-smoke-canvas" aria-hidden="true" />;
}
