import React, { useEffect, useRef } from 'react';

/**
 * Escultura Arquitectónica 3D Monumental en Canvas que acompaña toda la página al scrollear:
 * - Gran escala (ocupa buena parte del viewport detrás del vidrio esmerilado).
 * - Viaja de lado a lado en curva suave al bajar, rota en 3 ejes y se desarma en capas explosivas.
 * - Alto contraste limpio dentro de los 3 tonos (blanco, negro #0E0E10 y gris piedra #73737B).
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

    // 5 grandes planos arquitectónicos en voladizo (contraste marcado en blanco, negro y gris piedra)
    const slabs = [
      { w: 1.85, d: 1.35, baseY: -1.05, fill: 'rgba(14,14,16,0.16)', side: 'rgba(14,14,16,0.22)', stroke: 'rgba(14,14,16,0.48)' },
      { w: 1.5, d: 1.55, baseY: -0.52, fill: 'rgba(255,255,255,0.65)', side: 'rgba(115,115,123,0.18)', stroke: 'rgba(14,14,16,0.38)' },
      { w: 2.05, d: 1.15, baseY: 0.0, fill: 'rgba(14,14,16,0.22)', side: 'rgba(14,14,16,0.32)', stroke: 'rgba(14,14,16,0.58)' },
      { w: 1.4, d: 1.65, baseY: 0.52, fill: 'rgba(115,115,123,0.18)', side: 'rgba(14,14,16,0.16)', stroke: 'rgba(14,14,16,0.4)' },
      { w: 1.7, d: 1.3, baseY: 1.05, fill: 'rgba(14,14,16,0.14)', side: 'rgba(14,14,16,0.2)', stroke: 'rgba(14,14,16,0.44)' },
    ];

    const colCorners = [
      [-0.68, -0.58],
      [0.68, -0.58],
      [0.68, 0.58],
      [-0.68, 0.58],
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

      const fov = 5.2;
      const depth = fov / (fov + z2 + 3.1);
      return {
        x: cx + x1 * scale * depth,
        y: cy + y2 * scale * depth,
        z: z2,
        depth,
      };
    };

    const drawQuad = (pts, fill, stroke, lineWidth = 1.4) => {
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
      if (!prefersReduced) time += 0.0045;

      ctx.clearRect(0, 0, width, height);

      const masterAlpha = isSubView ? 0.28 : 1;
      ctx.save();
      ctx.globalAlpha = masterAlpha;

      const s = smoothScroll;
      // Gran recorrido en S de punta a punta de la pantalla al scrollear
      const cx =
        width * (0.78 - Math.sin(s * Math.PI * 1.6) * 0.56) + smoothMx * 28;
      const cy =
        height * (0.5 + Math.cos(s * Math.PI * 2.1) * 0.16) + smoothMy * 20;

      // Escala monumental claramente visible detrás del vidrio
      const baseScale = Math.min(width, height) * (width < 640 ? 0.48 : 0.66);
      const scale = baseScale * (0.92 + Math.sin(s * Math.PI) * 0.24);

      const rY = 0.65 + s * Math.PI * 1.85 + time + smoothMx * 0.3;
      const rX = 0.44 + Math.sin(s * Math.PI * 1.6) * 0.28 + smoothMy * 0.2;

      const explode = 1 + Math.sin(s * Math.PI) * 0.95;
      const thickness = 0.095;

      // 1. Ejes estructurales verticales
      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = 'rgba(14, 14, 16, 0.28)';
      ctx.lineWidth = 1.25;
      for (const [colX, colZ] of colCorners) {
        const top = project(colX, -1.55 * explode, colZ, rY, rX, scale, cx, cy);
        const bot = project(colX, 1.55 * explode, colZ, rY, rX, scale, cx, cy);
        ctx.beginPath();
        ctx.moveTo(top.x, top.y);
        ctx.lineTo(bot.x, bot.y);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Losas 3D ordenadas por profundidad
      const preparedSlabs = slabs.map((slab, idx) => {
        const yCenter = slab.baseY * explode;
        const twist = idx * 0.14 * Math.sin(s * Math.PI);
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
        const avgZ = topPts.reduce((acc, p) => acc + p.z, 0) / topPts.length;

        return { slab, topPts, botPts, avgZ, idx };
      });

      preparedSlabs.sort((a, b) => b.avgZ - a.avgZ);

      for (const { slab, topPts, botPts, idx } of preparedSlabs) {
        for (let i = 0; i < 4; i++) {
          const next = (i + 1) % 4;
          drawQuad(
            [topPts[i], topPts[next], botPts[next], botPts[i]],
            slab.side,
            'rgba(14, 14, 16, 0.25)',
            1.1
          );
        }

        drawQuad(topPts, slab.fill, slab.stroke, 1.5);

        if (idx === 2) {
          ctx.beginPath();
          ctx.moveTo((topPts[0].x + topPts[1].x) * 0.5, (topPts[0].y + topPts[1].y) * 0.5);
          ctx.lineTo((topPts[3].x + topPts[2].x) * 0.5, (topPts[3].y + topPts[2].y) * 0.5);
          ctx.moveTo((topPts[0].x + topPts[3].x) * 0.5, (topPts[0].y + topPts[3].y) * 0.5);
          ctx.lineTo((topPts[1].x + topPts[2].x) * 0.5, (topPts[1].y + topPts[2].y) * 0.5);
          ctx.strokeStyle = 'rgba(14, 14, 16, 0.35)';
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
      }

      // 3. Gran anillo/marco arquitectónico orbital alrededor de la estructura
      const frameR = 2.25;
      const frameY = Math.sin(s * Math.PI * 2) * 0.42;
      const ringPts = [
        project(-frameR, frameY, -frameR, rY * 0.72, rX, scale, cx, cy),
        project(frameR, frameY, -frameR, rY * 0.72, rX, scale, cx, cy),
        project(frameR, frameY, frameR, rY * 0.72, rX, scale, cx, cy),
        project(-frameR, frameY, frameR, rY * 0.72, rX, scale, cx, cy),
      ];
      drawQuad(ringPts, null, 'rgba(14, 14, 16, 0.24)', 1.35);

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
