import React, { useEffect, useRef } from 'react';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { IltLogo } from './IltLogo';
import { asset } from '../utils/asset';

/**
 * Escultura 3D interactiva (paraboloide hiperbólico + grilla espacial arquitectónica)
 * inspirada en Spline / Lusion / Zentry y en las Curvas Cónicas del portfolio.
 * Corre a 60fps en Canvas 2D con proyección perspectiva real y seguimiento suave del mouse.
 */
function ArchitecturalCanvas3D({ pointerRef }) {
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

    // Precompute hyperbolic paraboloid saddle surface grid (u, v in [-1, 1])
    const N = 16;
    const basePoints = [];
    for (let i = 0; i <= N; i++) {
      const row = [];
      const u = (i / N) * 2 - 1;
      for (let j = 0; j <= N; j++) {
        const v = (j / N) * 2 - 1;
        const x = u * 1.45;
        const z = v * 1.45;
        const y = (u * u - v * v) * 0.58;
        row.push({ x, y, z });
      }
      basePoints.push(row);
    }

    // Outer architectural wireframe cube/frame vertices
    const frameScale = 1.65;
    const cubeVerts = [
      [-1, -0.72, -1],
      [1, -0.72, -1],
      [1, 0.72, -1],
      [-1, 0.72, -1],
      [-1, -0.72, 1],
      [1, -0.72, 1],
      [1, 0.72, 1],
      [-1, 0.72, 1],
    ].map(([x, y, z]) => ({ x: x * frameScale, y: y * frameScale, z: z * frameScale }));

    const cubeEdges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];

    let rotY = 0.55;
    let rotX = 0.34;
    let smoothMx = 0;
    let smoothMy = 0;
    let time = 0;

    const project = (pt, rY, rX, scale, cx, cy) => {
      // Rotate Y
      const cosY = Math.cos(rY);
      const sinY = Math.sin(rY);
      const x1 = pt.x * cosY - pt.z * sinY;
      const z1 = pt.x * sinY + pt.z * cosY;

      // Rotate X
      const cosX = Math.cos(rX);
      const sinX = Math.sin(rX);
      const y2 = pt.y * cosX - z1 * sinX;
      const z2 = pt.y * sinX + z1 * cosX;

      const fov = 4.6;
      const depth = fov / (fov + z2 + 2.4);
      return {
        x: cx + x1 * scale * depth,
        y: cy + y2 * scale * depth,
        z: z2,
        depth,
      };
    };

    const draw = () => {
      rafId = requestAnimationFrame(draw);
      if (!inView) return;

      const targetMx = pointerRef.current?.x || 0;
      const targetMy = pointerRef.current?.y || 0;
      smoothMx += (targetMx - smoothMx) * 0.05;
      smoothMy += (targetMy - smoothMy) * 0.05;

      if (!prefersReduced) {
        time += 0.0055;
      }

      const currentRotY = rotY + time + smoothMx * 0.55;
      const currentRotX = rotX + Math.sin(time * 0.7) * 0.08 + smoothMy * 0.35;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.51;
      const scale = Math.min(width, height) * 0.36;

      // Subtle architectural radial horizon rings
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      for (let r = 1; r <= 3; r++) {
        ctx.beginPath();
        ctx.arc(cx, cy, scale * 0.65 * r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      // Draw outer subtle wireframe prism
      const pCube = cubeVerts.map((v) => project(v, currentRotY * 0.65, currentRotX * 0.65, scale, cx, cy));
      ctx.save();
      ctx.lineWidth = 0.85;
      for (const [a, b] of cubeEdges) {
        const pa = pCube[a];
        const pb = pCube[b];
        const alpha = Math.max(0.04, Math.min(0.16, ((pa.depth + pb.depth) * 0.5 - 0.45) * 0.25));
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }
      ctx.restore();

      // Project hyperbolic paraboloid mesh
      const projected = basePoints.map((row, i) =>
        row.map((pt, j) => {
          const wave = prefersReduced
            ? 0
            : Math.sin(time * 2.2 + (i - j) * 0.32) * 0.045;
          return project(
            { x: pt.x, y: pt.y + wave, z: pt.z },
            currentRotY,
            currentRotX,
            scale,
            cx,
            cy
          );
        })
      );

      // Draw u-lines and v-lines with depth-based brightness
      ctx.lineWidth = 0.9;
      for (let i = 0; i <= N; i++) {
        for (let j = 0; j < N; j++) {
          const p1 = projected[i][j];
          const p2 = projected[i][j + 1];
          const avgDepth = (p1.depth + p2.depth) * 0.5;
          const isEdge = i === 0 || i === N;
          const alpha = isEdge
            ? Math.max(0.18, Math.min(0.55, avgDepth * 0.45))
            : Math.max(0.05, Math.min(0.26, (avgDepth - 0.35) * 0.38));
          ctx.strokeStyle = isEdge
            ? `rgba(230, 86, 43, ${(alpha * 0.85).toFixed(3)})`
            : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }

      for (let j = 0; j <= N; j++) {
        for (let i = 0; i < N; i++) {
          const p1 = projected[i][j];
          const p2 = projected[i + 1][j];
          const avgDepth = (p1.depth + p2.depth) * 0.5;
          const isEdge = j === 0 || j === N;
          const alpha = isEdge
            ? Math.max(0.18, Math.min(0.52, avgDepth * 0.45))
            : Math.max(0.05, Math.min(0.24, (avgDepth - 0.35) * 0.35));
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }

      // Draw crisp intersection nodes on every 4th vertex
      for (let i = 0; i <= N; i += 4) {
        for (let j = 0; j <= N; j += 4) {
          const p = projected[i][j];
          const r = Math.max(1.2, p.depth * 2.1);
          const alpha = Math.max(0.15, Math.min(0.75, p.depth * 0.65));
          ctx.fillStyle =
            (i === 0 || i === N) && (j === 0 || j === N)
              ? `rgba(230, 86, 43, ${alpha.toFixed(3)})`
              : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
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
      className="absolute inset-0 w-full h-full pointer-events-none opacity-85"
    />
  );
}

const ORBIT_CONFIG = [
  {
    slug: 'jardin-de-infantes-1',
    posClass: 'top-16 left-7 -rotate-3',
    depth: 18,
    tag: 'PROYECTOS',
  },
  {
    slug: 'centro-cultural-libertador',
    posClass: 'top-16 right-7 rotate-3',
    depth: -22,
    tag: '1.º PUESTO INET',
  },
  {
    slug: 'proyecto-nexo-1',
    posClass: 'bottom-16 left-9 rotate-2',
    depth: -16,
    tag: 'CONCURSOS',
  },
  {
    slug: 'proyecto-fader',
    posClass: 'bottom-16 right-9 -rotate-2',
    depth: 20,
    tag: 'RENDERS',
  },
];

export function HeroCover({ posts = [], onSelectPost, onNavigateInfo }) {
  const stageRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const cardRefs = useRef([]);

  const orbitItems = ORBIT_CONFIG.map((cfg) => {
    const post = posts.find((p) => p.slug === cfg.slug);
    return post ? { ...cfg, post } : null;
  }).filter(Boolean);

  const totalPlates = posts.reduce((acc, p) => acc + (p.images?.length || 0), 0);

  const handleMouseMove = (e) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x: nx, y: ny };

    cardRefs.current.forEach((el, idx) => {
      if (!el || !orbitItems[idx]) return;
      const d = orbitItems[idx].depth;
      el.style.transform = `translate3d(${(nx * d).toFixed(1)}px, ${(ny * d).toFixed(1)}px, 0)`;
    });
  };

  const handleMouseLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
    cardRefs.current.forEach((el) => {
      if (el) el.style.transform = 'translate3d(0px, 0px, 0px)';
    });
  };

  const handleExploreClick = () => {
    const el = document.getElementById('proyectos');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="portada"
      aria-label="Portada ILT / ΛRQ. — Ignacio Luca Tovagliari."
      className="w-full pt-[76px] sm:pt-[86px] px-2.5 sm:px-5 pb-3 sm:pb-5 studio-dot-grid"
    >
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full min-h-[calc(100svh-88px)] sm:min-h-[calc(100svh-106px)] rounded-[26px] sm:rounded-[36px] obsidian-ambient text-white border border-white/10 overflow-hidden flex flex-col justify-between shadow-[0_24px_80px_rgba(0,0,0,0.22)]"
      >
        {/* Escultura 3D interactiva al mouse */}
        <ArchitecturalCanvas3D pointerRef={pointerRef} />

        {/* Marcas de registro estilo Lusion en esquinas */}
        <div
          aria-hidden="true"
          className="relative z-10 flex items-center justify-between px-5 sm:px-8 pt-5 sm:pt-7 text-[10px] font-medium tracking-[0.22em] uppercase text-white/45"
        >
          <span className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E6562B]" />
            BUENOS AIRES · FADU UBA
          </span>
          <span className="hidden sm:inline">ARQUITECTURA &amp; VISUALIZACIÓN 3D</span>
          <span>+</span>
        </div>

        {/* Obras reales orbitando en desktop (Melius + Krea 3D + Wannathis) */}
        {orbitItems.map((item, idx) => {
          const thumb = asset(item.post.coverImage || item.post.images[0]);
          return (
            <div
              key={item.slug}
              className={`hidden xl:block absolute z-10 ${item.posClass}`}
            >
              <div
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={{ transition: 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)' }}
              >
                <button
                  type="button"
                  onClick={() => onSelectPost?.(item.post)}
                  className="group w-[196px] text-left rounded-2xl p-2 bg-white/[0.06] hover:bg-white/[0.12] backdrop-blur-md border border-white/12 hover:border-white/25 transition-all duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.45)] cursor-pointer hover:scale-[1.03]"
                >
                  <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#141418]">
                    <img
                      src={thumb}
                      alt={item.post.title}
                      loading="eager"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-2 px-1 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block text-[9px] font-medium tracking-[0.18em] uppercase text-white/50">
                        {item.tag}
                      </span>
                      <span className="block text-[11px] font-medium text-white/90 truncate mt-0.5">
                        {item.post.title}
                      </span>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-white/60 group-hover:text-white shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </button>
              </div>
            </div>
          );
        })}

        {/* Bloque central: Monograma ILT / ΛRQ. + Titular Display Montserrat + CTAs */}
        <div className="relative z-20 flex-1 flex flex-col items-center justify-center text-center px-5 sm:px-10 py-10 sm:py-12">
          <div className="hero-stagger-1 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/12 mb-7 sm:mb-8">
            <IltLogo size={20} color="#FFFFFF" />
            <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.22em] uppercase text-white/90">
              Ignacio Luca Tovagliari.
            </span>
          </div>

          <h1 className="hero-stagger-2 m-0 max-w-4xl text-[clamp(2.25rem,6vw,5.1rem)] leading-[1.02] tracking-[-0.035em] text-white">
            <span className="font-light">Arquitectura </span>
            <span className="font-bold">espacial</span>
            <br />
            <span className="font-light">y </span>
            <span className="font-semibold relative inline-block">
              representación
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 -bottom-1 h-[3px] rounded-full bg-[#E6562B]"
              />
            </span>
            <span className="font-light">.</span>
          </h1>

          <p className="hero-stagger-3 mt-6 max-w-xl text-[13px] sm:text-[15px] font-light leading-[1.7] text-white/68">
            Proyectos arquitectónicos, concursos nacionales, exploraciones morfológicas y
            visualización 3D con rigor constructivo.
          </p>

          <div className="hero-stagger-4 mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleExploreClick}
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white text-[#0A0A0D] font-semibold text-[12px] tracking-[0.12em] uppercase hover:bg-white/90 active:scale-[0.98] transition-all duration-200 cursor-pointer shadow-[0_10px_30px_rgba(255,255,255,0.16)]"
            >
              Explorar obras
              <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onNavigateInfo}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.14] text-white border border-white/15 font-medium text-[12px] tracking-[0.12em] uppercase backdrop-blur-md active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E6562B]" />
              Perfil &amp; Info
            </button>
          </div>
        </div>

        {/* Barra inferior de telemetría sutil */}
        <div className="relative z-10 flex items-center justify-between px-5 sm:px-8 pb-5 sm:pb-7 text-[10px] font-medium tracking-[0.2em] uppercase text-white/45">
          <span className="tabular-nums">
            [ {String(posts.length).padStart(2, '0')} OBRAS · {totalPlates} LÁMINAS ]
          </span>
          <span className="hidden sm:inline animate-pulse">SCROLL PARA EXPLORAR ↓</span>
          <span>ILT / ΛRQ.</span>
        </div>
      </div>
    </section>
  );
}
