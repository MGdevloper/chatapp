'use client';
import * as React from 'react';
import { cn } from '@/lib/utils';

function GravityStarsBackground({
  starsCount = 200,
  starsSize = 2,
  starsOpacity = 0.75,
  glowIntensity = 20,
  glowAnimation = 'instant',
  movementSpeed = 0.3,
  influenceRadius = 120,        // renamed for clarity
  gravityStrength = 75,
  mouseGravity = 'attract',     // attract | repel
  starsInteraction = false,
  starsInteractionType = 'bounce',
  points = [],                  // ⬅ MULTIPLE GRAVITY POINTS
  // new color props to match navbar theme (purple -> blue)
  starColor1 = '#6C63FF',
  starColor2 = '#00AAFF',
  className,
  ...props
}) {
  const containerRef = React.useRef(null);
  const canvasRef = React.useRef(null);
  const animRef = React.useRef(null);
  const starsRef = React.useRef([]);
  const [dpr, setDpr] = React.useState(1);
  const [canvasSize, setCanvasSize] = React.useState({
    width: 800,
    height: 600,
  });

  const readColor = React.useCallback(() => {
    const el = containerRef.current;
    if (!el) return '#ffffff';
    const cs = getComputedStyle(el);
    return cs.color || '#ffffff';
  }, []);

  const initStars = React.useCallback(
    (w, h) => {
      starsRef.current = Array.from({ length: starsCount }).map(() => {
        const angle = Math.random() * Math.PI * 2;
        const speed = movementSpeed * (0.5 + Math.random() * 0.5);
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * starsSize + 1,
          opacity: starsOpacity,
          baseOpacity: starsOpacity,
          mass: Math.random() * 0.5 + 0.5,
          glowMultiplier: 1,
          glowVelocity: 0,
          // twinkle params for subtle shimmer
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.02 + Math.random() * 0.06,
        };
      });
    },
    [starsCount, movementSpeed, starsOpacity, starsSize]
  );

  const redistributeStars = React.useCallback((w, h) => {
    starsRef.current.forEach((p) => {
      p.x = Math.random() * w;
      p.y = Math.random() * h;
    });
  }, []);

  const resizeCanvas = React.useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const nextDpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));

    setDpr(nextDpr);

    canvas.width = Math.floor(rect.width * nextDpr);
    canvas.height = Math.floor(rect.height * nextDpr);
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    setCanvasSize({ width: rect.width, height: rect.height });

    if (starsRef.current.length === 0) {
      initStars(rect.width, rect.height);
    } else {
      redistributeStars(rect.width, rect.height);
    }
  }, [initStars, redistributeStars]);

  React.useEffect(() => {
    resizeCanvas();
    const container = containerRef.current;

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(resizeCanvas)
        : null;

    if (container && ro) ro.observe(container);

    const onResize = () => resizeCanvas();
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      if (ro && container) ro.disconnect();
    };
  }, [resizeCanvas]);

  const updateStars = React.useCallback(() => {
    const w = canvasSize.width;
    const h = canvasSize.height;

    for (let i = 0; i < starsRef.current.length; i++) {
      const p = starsRef.current[i];

      // MULTIPLE GRAVITY POINTS
      points.forEach((pt) => {
        const dx = pt.x - p.x;
        const dy = pt.y - p.y;
        const dist = Math.hypot(dx, dy);

        if (dist < influenceRadius && dist > 0) {
          const force = (influenceRadius - dist) / influenceRadius;
          const nx = dx / dist;
          const ny = dy / dist;
          const g = force * (gravityStrength * 0.001);

          if (mouseGravity === 'attract') {
            p.vx += nx * g;
            p.vy += ny * g;
          } else {
            p.vx -= nx * g;
            p.vy -= ny * g;
          }

          // brightness
          p.opacity = Math.min(1, p.baseOpacity + force * 0.4);

          // glow animation
          const targetGlow = 1 + force * 2;
          const currentGlow = p.glowMultiplier || 1;

          if (glowAnimation === 'instant') {
            p.glowMultiplier = targetGlow;
          } else if (glowAnimation === 'ease') {
            p.glowMultiplier =
              currentGlow + (targetGlow - currentGlow) * 0.15;
          } else {
            const spring = (targetGlow - currentGlow) * 0.2;
            const damping = 0.85;
            p.glowVelocity = (p.glowVelocity || 0) * damping + spring;
            p.glowMultiplier = currentGlow + p.glowVelocity;
          }
        }
      });

      // fade back when far
      p.opacity = Math.max(p.baseOpacity * 0.3, p.opacity - 0.02);

      // motion
      p.x += p.vx;
      p.y += p.vy;

      // slight noise
      p.vx += (Math.random() - 0.5) * 0.001;
      p.vy += (Math.random() - 0.5) * 0.001;

      p.vx *= 0.999;
      p.vy *= 0.999;

      // wrap edges
      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;
    }
  }, [
    canvasSize.width,
    canvasSize.height,
    influenceRadius,
    gravityStrength,
    glowAnimation,
    mouseGravity,
    points,
  ]);

  const drawStars = React.useCallback(
    (ctx, time) => {
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      // base color from computed style (kept for fallback)
      const fallback = readColor();

      for (const p of starsRef.current) {
        ctx.save();

        // subtle twinkle factor based on a per-star phase and the global time
        const twinkle = 0.7 + 0.35 * Math.sin((time || 0) * p.twinkleSpeed + p.twinklePhase);

        // create a soft radial gradient for each star that blends from starColor1 to starColor2
        const cx = p.x * dpr;
        const cy = p.y * dpr;
        const radius = Math.max(1, p.size * dpr * 4);
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, starColor1);
        grad.addColorStop(1, starColor2);

        // shadow uses a tinted color (closer to starColor1) for glow
        ctx.shadowColor = starColor1 || fallback;
        ctx.shadowBlur = glowIntensity * (p.glowMultiplier || 1) * 2 * (0.8 + 0.8 * (twinkle - 0.7));
        ctx.globalAlpha = Math.max(0.12, p.opacity * twinkle);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, p.size * dpr, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    },
    [dpr, glowIntensity, readColor, starColor1, starColor2]
  );

  const animate = React.useCallback((time) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    updateStars();
    drawStars(ctx, time || performance.now());

    animRef.current = requestAnimationFrame(animate);
  }, [updateStars, drawStars]);

  React.useEffect(() => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    animRef.current = requestAnimationFrame(animate);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [animate]);

  return (
    <div
      ref={containerRef}
      data-slot="gravity-stars-background"
      className={cn('relative size-full overflow-hidden', className)}
      
      {...props}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}

export { GravityStarsBackground };
