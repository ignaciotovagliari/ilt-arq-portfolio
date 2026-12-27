import React, { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { IltLogo } from './IltLogo';

/**
 * Superficie paramétrica 3D monocromática muy sutil (paraboloide hiperbólico)
 * que acompaña la portada sin distraer ni recargar.
 */
function SubtleCanvas3D({ pointerRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let inView = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    const N = 12;
    const points = [];
    for (let i = 0; i <= N; i++) {
      const row = [];
      const u = (i / N) * 2 - 1;
      for (let j = 0; j <= N; j++) {
        const v = (j / N) * 2 - 1;
        row.push({ x: u * 1.45, y: (u * u - v * v) * 0.52, z: v * 1.45 });
      }
      points.push(row);
    }

    let smoothMx = 0;
    let smoothMy = 0;
    let time = 0;

    const project = (pt, rY, rX, scale, cx, cy) => {
      const cosY = Math.cos(rY);
      const sinY = Math.sin(rY);
      const x1 = pt.x * cosY - pt.z * sinY;
      const z1 = pt.x * sinY + pt.z * cosY;

      const cosX = Math.cos(rX);
      const sinX = Math.sin(rX);
      const y2 = pt.y * cosX - z1 * sinX;
      const z2 = pt.y * sinX + z1 * cosX;

      const fov = 4.6;
      const depth = fov / (fov + z2 + 2.5);
      return { x: cx + x1 * scale * depth, y: cy + y2 * scale * depth, depth };
    };

    const draw = () => {
      rafId = requestAnimationFrame(draw);
      if (!inView) return;

      smoothMx += ((pointerRef.current?.x || 0) - smoothMx) * 0.04;
      smoothMy += ((pointerRef.current?.y || 0) - smoothMy) * 0.04;
      if (!prefersReduced) time += 0.0035;

      const rY = 0.6 + time + smoothMx * 0.4;
      const rX = 0.35 + smoothMy * 0.25;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const scale = Math.min(width, height) * 0.35;

      const proj = points.map((row) =>
        row.map((pt) => project(pt, rY, rX, scale, cx, cy))
      );

      ctx.lineWidth = 0.85;
      for (let i = 0; i <= N; i++) {
        for (let j = 0; j < N; j++) {
          const p1 = proj[i][j];
          const p2 = proj[i][j + 1];
          const alpha = Math.max(0.03, Math.min(0.16, ((p1.depth + p2.depth) * 0.5 - 0.35) * 0.22));
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }

      for (let j = 0; j <= N; j++) {
        for (let i = 0; i < N; i++) {
          const p1 = proj[i][j];
          const p2 = proj[i + 1][j];
          const alpha = Math.max(0.03, Math.min(0.16, ((p1.depth + p2.depth) * 0.5 - 0.35) * 0.22));
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [pointerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

export function HeroCover() {
  const stageRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerRef.current = {
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
    };
  };

  const handleMouseLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  const handleExplore = () => {
    const el = document.getElementById('proyectos');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="portada"
      aria-label="Portada ILT / ΛRQ. — Ignacio Luca Tovagliari."
      className="w-full pt-[72px] sm:pt-[80px] px-3 sm:px-5 pb-3 sm:pb-5"
    >
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full max-w-6xl mx-auto min-h-[calc(100svh-88px)] sm:min-h-[calc(100svh-104px)] rounded-[24px] sm:rounded-[32px] obsidian-stage text-white border border-white/10 overflow-hidden flex flex-col items-center justify-center text-center px-6 py-16"
      >
        <SubtleCanvas3D pointerRef={pointerRef} />

        <div className="relative z-10 flex flex-col items-center max-w-2xl">
          <div className="w-[116px] sm:w-[136px] mb-8">
            <IltLogo size={null} color="#FFFFFF" showName className="w-full h-auto block" />
          </div>

          <h1 className="m-0 text-[clamp(1.9rem,4.6vw,3.8rem)] leading-[1.08] tracking-[-0.03em] text-white font-light">
            Portfolio de <strong className="font-semibold">arquitectura</strong>.
          </h1>

          <p className="mt-4 mb-0 text-[13px] sm:text-[14px] font-light text-white/60">
            Proyectos, concursos y visualización 3D · Buenos Aires.
          </p>

          <button
            type="button"
            onClick={handleExplore}
            className="mt-9 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0D0D10] font-semibold text-[11px] tracking-[0.14em] uppercase hover:bg-white/90 transition-colors cursor-pointer border-0"
          >
            Ver obras
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
