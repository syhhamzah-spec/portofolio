import { useEffect, useRef } from 'react';

/**
 * Full-page ambient RF/optical signal canvas (`position: fixed`) that stays
 * visible across every section as the visitor scrolls, shifting smoothly with
 * scroll position and reacting subtly to mouse movement.
 */
export function PageSignalBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animId = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let scrollY = window.scrollY;

    const pointer = { x: 0.5, y: 0.45, targetX: 0.5, targetY: 0.45, active: false };

    const resize = () => {
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (timeMs: number) => {
      const t = reducedMotion ? 0 : timeMs * 0.00095;
      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;

      ctx.clearRect(0, 0, width, height);

      const metaContent = document
        .querySelector('meta[name="color-scheme"]')
        ?.getAttribute('content');
      const isDark =
        metaContent === 'dark' ||
        (metaContent === 'light dark' &&
          window.matchMedia('(prefers-color-scheme: dark)').matches);

      const scrollPhase = scrollY * 0.0014;
      const scrollShiftY = -((scrollY * 0.14) % Math.max(420, height));

      // Subtle warm editorial washes anchored to palette (never neon/rainbow)
      const wash1X = width * (0.18 + Math.sin(scrollPhase * 0.7) * 0.08);
      const wash1Y = height * (0.28 + Math.cos(scrollPhase * 0.5) * 0.12);
      const grad1 = ctx.createRadialGradient(wash1X, wash1Y, 0, wash1X, wash1Y, Math.max(width, height) * 0.42);
      grad1.addColorStop(0, isDark ? 'rgba(255, 158, 87, 0.07)' : 'rgba(255, 158, 87, 0.10)');
      grad1.addColorStop(1, 'rgba(255, 158, 87, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const wash2X = width * (0.84 + Math.cos(scrollPhase * 0.6) * 0.07);
      const wash2Y = height * (0.72 + Math.sin(scrollPhase * 0.4) * 0.1);
      const grad2 = ctx.createRadialGradient(wash2X, wash2Y, 0, wash2X, wash2Y, Math.max(width, height) * 0.38);
      grad2.addColorStop(0, isDark ? 'rgba(245, 245, 242, 0.04)' : 'rgba(218, 212, 198, 0.24)');
      grad2.addColorStop(1, 'rgba(218, 212, 198, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      const lineInk = isDark ? 'rgba(245, 245, 242, 0.09)' : 'rgba(17, 17, 17, 0.08)';
      const accentWave = isDark ? 'rgba(255, 158, 87, 0.34)' : 'rgba(255, 158, 87, 0.44)';
      const ringStroke = isDark ? 'rgba(255, 158, 87, 0.14)' : 'rgba(181, 75, 7, 0.13)';

      // Concentric signal rings drifting gently with scroll & pointer
      const cx = width * 0.5 + (pointer.x - 0.5) * 32 + Math.sin(scrollPhase) * 48;
      const cy = height * 0.46 + (pointer.y - 0.5) * 24 + scrollShiftY * 0.12;

      for (let r = 0; r < 4; r += 1) {
        const baseRadius = Math.min(width, height) * (0.22 + r * 0.13);
        const pulse = reducedMotion ? 0 : Math.sin(t * 1.05 - r * 0.85) * 7;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(24, baseRadius + pulse), 0, Math.PI * 2);
        ctx.strokeStyle = r === 1 ? ringStroke : lineInk;
        ctx.lineWidth = r === 1 ? 1.35 : 1;
        ctx.stroke();
      }

      // 6 continuous transmission wave curves spanning the viewport
      const waveCount = 6;
      const px = pointer.x * width;
      const py = pointer.y * height;

      for (let w = 0; w < waveCount; w += 1) {
        const baseY = height * (0.14 + w * 0.145);
        const isAccent = w === 2 || w === 4;
        ctx.beginPath();
        const step = 20;
        for (let x = 0; x <= width + step; x += step) {
          const normX = x / Math.max(1, width);
          const dx = x - px;
          const dy = baseY - py;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const pull = Math.exp(-(dist * dist) / 28000) * (pointer.active ? 22 : 8);
          const direction = dy >= 0 ? 1 : -1;

          const wave =
            Math.sin(
              normX * Math.PI * (2.8 + w * 0.42) + t * (0.95 + w * 0.14) + scrollPhase * (w % 2 === 0 ? 1 : -0.8)
            ) * (isAccent ? 16 : 10);
          const y = baseY + wave + pull * direction;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = isAccent ? accentWave : lineInk;
        ctx.lineWidth = isAccent ? 1.6 : 1;
        ctx.stroke();
      }

      // Crisp pixel-square signal nodes along the two apricot waves
      const nodeCount = 4;
      for (let n = 0; n < nodeCount; n += 1) {
        const waveIdx = n % 2 === 0 ? 2 : 4;
        const progress = ((t * 0.08 + scrollPhase * 0.15 + n / nodeCount) % 1 + 1) % 1;
        const x = progress * width;
        const baseY = height * (0.14 + waveIdx * 0.145);
        const y =
          baseY +
          Math.sin(
            progress * Math.PI * (2.8 + waveIdx * 0.42) +
              t * (0.95 + waveIdx * 0.14) +
              scrollPhase * (waveIdx % 2 === 0 ? 1 : -0.8)
          ) *
            16;
        ctx.fillStyle = '#ff9e57';
        ctx.fillRect(x - 3, y - 3, 6, 6);
      }

      if (!reducedMotion) {
        animId = window.requestAnimationFrame(draw);
      }
    };

    const onScroll = () => {
      scrollY = window.scrollY;
      if (reducedMotion) draw(0);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer.targetX = e.clientX / Math.max(1, width);
      pointer.targetY = e.clientY / Math.max(1, height);
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.targetX = 0.5;
      pointer.targetY = 0.45;
      pointer.active = false;
    };

    resize();
    draw(0);

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="page-signal-bg" aria-hidden="true" />;
}
