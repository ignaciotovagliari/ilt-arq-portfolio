import React, { useEffect, useRef } from 'react';

/**
 * Gran Axonometría Explotada 3D en Canvas (inspirada en Lusion / Spline / Active Theory):
 * - Viaja por toda la pantalla en una curva suave al ritmo del scroll (nunca queda fija en un rincón).
 * - Se desarma en capas arquitectónicas (losas translúcidas, columnas y núcleo espacial) mientras bajás.
 * - Respeta estrictamente los 3 tonos: blanco, negro (#0E0E10) y gris piedra (#73737B).
 */
export function ScrollCompanion({ isSubView = false }) {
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

    let targetScroll = 0;
    let smoothScroll = 0;
    let targetMx = 0;
    let targetMy = 0;
    let smoothMx = 0;
    let smoothMy = 0;
    let time = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetScroll = Math.max(0, Math.min(1, (window.scrollY || 0) / maxScroll));
    };

    const onMouseMove = (e) => {
      targetMx = (e.clientX / Math.max(1, width)) * 2 - 1;
      targetMy = (e.clientY / Math.max(1, height)) * 2 - 1;
    };

    resize();
    updateScroll();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    // Definir 5 losas arquitectónicas de distintas proporciones (edificio explotado)
    const slabs = [
      { w: 1.55, d: 1.25, baseY: -0.95, fill: 'rgba(14,14,16,0.065)', stroke: 'rgba(14,14,16,0.22)' },
      { w: 1.35, d: 1.35, baseY: -0.45, fill: 'rgba(255,255,255,0.42)', stroke: 'rgba(14,14,16,0.18)' },
      { w: 1.65, d: 1.05, baseY: 0.0, fill: 'rgba(115,115,123,0.08)', stroke: 'rgba(14,14,16,0.24)' },
      { w: 1.2, d: 1.45, baseY: 0.48, fill: 'rgba(255,255,255,0.36)', stroke: 'rgba(14,14,16,0.16)' },
      { w: 1.45, d: 1.2, baseY: 0.96, fill: 'rgba(14,14,16,0.055)', stroke: 'rgba(14,14,16,0.2)' },
    ];

    const colCorners = [
      [-0.58, -0.52],
      [0.58, -0.52],
      [0.58, 0.52],
      [-0.58, 0.52],
    ];

    const project = (x, y, z, rY, rX, scale, cx, cy) => {
      const cosY = Math.cos(rY);
      const sinY = Math.sin(rY);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const cosX = Math.cos(rX);
      const sinX = Math.sin(rX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const fov = 5.4;
      const depth = fov / (fov + z2 + 3.2);
      return {
        x: cx + x1 * scale * depth,
        y: cy + y2 * scale * depth,
        z: z2,
        depth,
      };
    };

    const drawQuad = (pts, fill, stroke, lineWidth = 1.1) => {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.closePath();
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      }
    };

    const draw = () => {
      rafId = requestAnimationFrame(draw);

      smoothScroll += (targetScroll - smoothScroll) * 0.065;
      smoothMx += (targetMx - smoothMx) * 0.05;
      smoothMy += (targetMy - smoothMy) * 0.05;
      if (!prefersReduced) time += 0.004;

      ctx.clearRect(0, 0, width, height);

      // En subvistas (Obra abierta / Info), mantener presencia ultra sutil
      const masterAlpha = isSubView ? 0.32 : 1;
      ctx.save();
      ctx.globalAlpha = masterAlpha;

      // Trayectoria amplia por toda la pantalla al scrollear (derecha -> izquierda -> centro-derecha)
      const s = smoothScroll;
      const cx =
        width * (0.76 - Math.sin(s * Math.PI * 1.45) * 0.52) + smoothMx * 24;
      const cy =
        height * (0.52 + Math.cos(s * Math.PI * 2) * 0.14) + smoothMy * 18;

      // Gran escala arquitectónica que respira con el scroll
      const baseScale = Math.min(width, height) * (width < 640 ? 0.34 : 0.44);
      const scale = baseScale * (0.94 + Math.sin(s * Math.PI) * 0.22);

      // Rotación 3D amplia dirigida por el scroll + deriva suave
      const rY = 0.65 + s * Math.PI * 1.65 + time + smoothMx * 0.28;
      const rX = 0.46 + Math.sin(s * Math.PI * 1.5) * 0.26 + smoothMy * 0.18;

      // Factor de explosión axonométrica: las capas se separan al scrollear
      const explode = 1 + Math.sin(s * Math.PI) * 0.95;
      const thickness = 0.075;

      // 1. Ejes estructurales verticales largos (columnas de proyección)
      ctx.save();
      ctx.setLineDash([4, 6]);
      ctx.strokeStyle = 'rgba(115, 115, 123, 0.22)';
      ctx.lineWidth = 1;
      for (const [colX, colZ] of colCorners) {
        const top = project(colX, -1.35 * explode, colZ, rY, rX, scale, cx, cy);
        const bot = project(colX, 1.35 * explode, colZ, rY, rX, scale, cx, cy);
        ctx.beginPath();
        ctx.moveTo(top.x, top.y);
        ctx.lineTo(bot.x, bot.y);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Ordenar losas por profundidad para renderizado 3D correcto
      const preparedSlabs = slabs.map((slab, idx) => {
        const yCenter = slab.baseY * explode;
        const twist = idx * 0.12 * Math.sin(s * Math.PI);
        const cosT = Math.cos(twist);
        const sinT = Math.sin(twist);

        const hw = slab.w * 0.5;
        const hd = slab.d * 0.5;
        const corners = [
          [-hw, -hd],
          [hw, -hd],
          [hw, hd],
          [-hw, hd],
        ].map(([x, z]) => [x * cosT - z * sinT, x * sinT + z * cosT]);

        const topPts = corners.map(([x, z]) =>
          project(x, yCenter - thickness, z, rY, rX, scale, cx, cy)
        );
        const botPts = corners.map(([x, z]) =>
          project(x, yCenter + thickness, z, rY, rX, scale, cx, cy)
        );
        const avgZ =
          topPts.reduce((acc, p) => acc + p.z, 0) / topPts.length;

        return { slab, topPts, botPts, avgZ, idx };
      });

      preparedSlabs.sort((a, b) => b.avgZ - a.avgZ);

      for (const { slab, topPts, botPts, idx } of preparedSlabs) {
        // Caras laterales de cada losa
        for (let i = 0; i < 4; i++) {
          const next = (i + 1) % 4;
          drawQuad(
            [topPts[i], topPts[next], botPts[next], botPts[i]],
            'rgba(14, 14, 16, 0.04)',
            'rgba(14, 14, 16, 0.13)',
            0.9
          );
        }

        // Cara superior principal
        drawQuad(topPts, slab.fill, slab.stroke, 1.15);

        // Retícula interna en la losa central para lectura arquitectónica
        if (idx === 2) {
          ctx.beginPath();
          ctx.moveTo((topPts[0].x + topPts[1].x) * 0.5, (topPts[0].y + topPts[1].y) * 0.5);
          ctx.lineTo((topPts[3].x + topPts[2].x) * 0.5, (topPts[3].y + topPts[2].y) * 0.5);
          ctx.moveTo((topPts[0].x + topPts[3].x) * 0.5, (topPts[0].y + topPts[3].y) * 0.5);
          ctx.lineTo((topPts[1].x + topPts[2].x) * 0.5, (topPts[1].y + topPts[2].y) * 0.5);
          ctx.strokeStyle = 'rgba(14, 14, 16, 0.16)';
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }

      // 3. Marco perimetral axonométrico flotante (da sensación monumental)
      const frameR = 1.95;
      const frameY = Math.sin(s * Math.PI * 2) * 0.35;
      const ringPts = [
        project(-frameR, frameY, -frameR, rY * 0.75, rX, scale, cx, cy),
        project(frameR, frameY, -frameR, rY * 0.75, rX, scale, cx, cy),
        project(frameR, frameY, frameR, rY * 0.75, rX, scale, cx, cy),
        project(-frameR, frameY, frameR, rY * 0.75, rX, scale, cx, cy),
      ];
      drawQuad(ringPts, null, 'rgba(14, 14, 16, 0.12)', 1);

      ctx.restore();
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [isSubView]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 w-full h-full pointer-events-none"
    />
  );
}
