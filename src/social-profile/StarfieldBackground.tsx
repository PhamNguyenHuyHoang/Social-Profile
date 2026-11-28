import { useEffect, useRef } from 'react';

type Star = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  twinkle: number;
  life?: number;
  maxLife?: number;
};

const random = (min: number, max: number) => min + Math.random() * (max - min);

function StarfieldBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !ctx) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let frame = 0;
    let timer: number | null = null;
    let lastFrame = 0;
    let lastPointerBurst = 0;
    let previousPointer: { x: number; y: number; time: number } | null = null;
    let disposed = false;
    let stars: Star[] = [];
    const motionScale = prefersReducedMotion ? 0.35 : 1;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const amount = Math.min(250, Math.max(110, Math.round(width * height / 7500)));
      stars = Array.from({ length: amount }, () => ({
        x: Math.random() * width,
        y: Math.random() < .96 ? Math.random() * height * .78 : random(height * .8, height),
        vx: random(-5, 5) * motionScale,
        vy: random(-10, -2) * motionScale,
        size: random(1.6, 3.1),
        phase: random(0, Math.PI * 2),
        twinkle: random(.7, 1.7),
      }));
    };

    const spawnCursorStars = (event: PointerEvent) => {
      const now = performance.now();
      const previous = previousPointer;
      previousPointer = { x: event.clientX, y: event.clientY, time: now };
      if (now - lastPointerBurst < (prefersReducedMotion ? 80 : 20)) return;

      const isFirstMove = !previous || now - previous.time > 180;
      const dx = isFirstMove ? random(-1, 1) : event.clientX - previous.x;
      const dy = isFirstMove ? random(-1, 1) : event.clientY - previous.y;
      const distance = Math.hypot(dx, dy);
      if (!isFirstMove && distance < 1.5) return;

      const direction = Math.atan2(dy, dx);
      const overWater = event.clientY > height * .78;
      const minimumBurst = overWater ? 2 : prefersReducedMotion ? 3 : 10;
      const burstLimit = overWater ? 5 : prefersReducedMotion ? 5 : 18;
      const burst = Math.min(burstLimit, Math.max(minimumBurst, Math.round(distance / (overWater ? 5 : 2.2))));
      lastPointerBurst = now;
      for (let index = 0; index < burst; index += 1) {
        const angle = direction + Math.PI + random(-1.55, 1.55);
        const speed = random(42, 118) * motionScale;
        stars.push({
          x: event.clientX + random(-8, 8),
          y: event.clientY + random(-8, 8),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: overWater ? random(.8, 1.5) : random(1.25, 2.15),
          phase: random(0, Math.PI * 2),
          twinkle: random(1.2, 2.4),
          life: random(.85, 1.3),
          maxLife: 1.3,
        });
      }

      if (stars.length > 780) stars.splice(0, stars.length - 780);
    };

    const drawStar = (star: Star, alpha: number) => {
      const size = star.size * 2.4;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = star.size > 2.35 ? '#ffffff' : '#c5e4ff';
      ctx.shadowColor = '#a9d5ff';
      ctx.shadowBlur = star.life === undefined && star.size > 2.7 ? 1.5 : 0;
      ctx.beginPath();
      ctx.moveTo(star.x, star.y - size);
      ctx.lineTo(star.x + size * .22, star.y - size * .22);
      ctx.lineTo(star.x + size, star.y);
      ctx.lineTo(star.x + size * .22, star.y + size * .22);
      ctx.lineTo(star.x, star.y + size);
      ctx.lineTo(star.x - size * .22, star.y + size * .22);
      ctx.lineTo(star.x - size, star.y);
      ctx.lineTo(star.x - size * .22, star.y - size * .22);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;
    };

    const schedule = () => {
      if (disposed || document.hidden || frame || timer !== null) return;
      if (prefersReducedMotion) {
        timer = window.setTimeout(() => {
          timer = null;
          frame = window.requestAnimationFrame(draw);
        }, 100);
      } else {
        frame = window.requestAnimationFrame(draw);
      }
    };

    const draw = (now: number) => {
      frame = 0;
      if (disposed || document.hidden) return;
      const delta = lastFrame ? Math.min(.06, (now - lastFrame) / 1000) : 1 / 25;
      lastFrame = now;
      ctx.clearRect(0, 0, width, height);

      for (let index = stars.length - 1; index >= 0; index -= 1) {
        const star = stars[index];
        if (star.life !== undefined) {
          star.life -= delta;
          if (star.life <= 0) {
            stars.splice(index, 1);
            continue;
          }
        } else {
          if (star.x < -8) star.x = width + 8;
          if (star.x > width + 8) star.x = -8;
          if (star.y < -8) star.y = height * .78;
        }

        star.x += star.vx * delta;
        star.y += star.vy * delta;
        const shimmer = .38 + (Math.sin(now * .001 * star.twinkle + star.phase) + 1) * .26;
        const fade = star.life === undefined ? 1 : Math.min(1, star.life / ((star.maxLife ?? 1) * .35));
        drawStar(star, shimmer * fade);
      }

      ctx.globalAlpha = 1;
      schedule();
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(frame);
        if (timer !== null) window.clearTimeout(timer);
        timer = null;
        frame = 0;
      } else if (!frame && !disposed) {
        lastFrame = 0;
        frame = window.requestAnimationFrame(draw);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', spawnCursorStars, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    frame = window.requestAnimationFrame(draw);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      if (timer !== null) window.clearTimeout(timer);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', spawnCursorStars);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield-canvas" aria-hidden="true" />;
}

export default StarfieldBackground;
