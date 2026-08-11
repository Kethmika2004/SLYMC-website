'use client';

import { useEffect, useRef } from 'react';

interface Line {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  speed: number;
  angle: number;
  length: number;
  opacity: number;
  color: string;
  width: number;
  progress: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  color: string;
  pulse: number;
  pulseSpeed: number;
}

export function AnimatedBackground({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const linesRef = useRef<Line[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (rect) {
        const dpr = isMobile ? Math.min(window.devicePixelRatio, 1.25) : Math.min(window.devicePixelRatio, 2);
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        canvas.style.width = `${rect.width}px`;
        canvas.style.height = `${rect.height}px`;
        ctx.scale(dpr, dpr);
      }
    };

    const w = () => canvas.parentElement?.getBoundingClientRect().width || 1200;
    const h = () => canvas.parentElement?.getBoundingClientRect().height || 800;

    const goldColors = [
      'rgba(212,168,67,',
      'rgba(184,145,46,',
      'rgba(232,201,106,',
      'rgba(139,115,85,',
    ];

    // Initialize moving lines (fewer on mobile)
    const initLines = () => {
      const count = isMobile ? 8 : 22;
      linesRef.current = Array.from({ length: count }, () => {
        const color = goldColors[Math.floor(Math.random() * goldColors.length)];
        const angle = Math.random() * Math.PI;
        const length = 80 + Math.random() * 300;
        return {
          x1: Math.random() * w(),
          y1: Math.random() * h(),
          x2: 0,
          y2: 0,
          speed: 0.15 + Math.random() * 0.4,
          angle,
          length,
          opacity: 0.06 + Math.random() * 0.12,
          color,
          width: 0.5 + Math.random() * 1.2,
          progress: Math.random(),
        };
      });
    };

    // Initialize floating particles (fewer on mobile)
    const initParticles = () => {
      const count = isMobile ? 10 : 35;
      particlesRef.current = Array.from({ length: count }, () => {
        const color = goldColors[Math.floor(Math.random() * goldColors.length)];
        return {
          x: Math.random() * w(),
          y: Math.random() * h(),
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          radius: 0.5 + Math.random() * 2,
          opacity: 0.2 + Math.random() * 0.4,
          color,
          pulse: Math.random() * Math.PI * 2,
          pulseSpeed: 0.01 + Math.random() * 0.02,
        };
      });
    };

    resize();
    initLines();
    initParticles();

    let time = 0;
    let isVisible = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !animFrameRef.current) {
          animFrameRef.current = requestAnimationFrame(animate);
        }
      },
      { rootMargin: '100px 0px' }
    );
    observer.observe(canvas);

    const animate = () => {
      if (!isVisible) {
        animFrameRef.current = 0;
        return;
      }
      const cw = w();
      const ch = h();
      ctx.clearRect(0, 0, cw, ch);

      time += 0.016;

      // Draw subtle static grid (larger spacing on mobile)
      ctx.strokeStyle = 'rgba(212,168,67,0.04)';
      ctx.lineWidth = 0.5;
      const gridSize = isMobile ? 120 : 80;
      for (let x = 0; x < cw; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, ch);
        ctx.stroke();
      }
      for (let y = 0; y < ch; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(cw, y);
        ctx.stroke();
      }

      // Draw golden ratio diagonals (animated pulse)
      const diagOpacity = 0.05 + Math.sin(time * 0.5) * 0.025;
      ctx.strokeStyle = `rgba(212,168,67,${diagOpacity})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(cw, ch);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cw, 0);
      ctx.lineTo(0, ch);
      ctx.stroke();

      // Animate and draw moving lines
      for (const line of linesRef.current) {
        line.progress += line.speed * 0.003;
        if (line.progress > 1.4) {
          line.progress = -0.4;
          line.x1 = Math.random() * cw;
          line.y1 = Math.random() * ch;
          line.angle = Math.random() * Math.PI;
          line.length = 80 + Math.random() * 300;
        }

        const cx = line.x1 + Math.cos(line.angle) * line.length * line.progress;
        const cy = line.y1 + Math.sin(line.angle) * line.length * line.progress;
        const sx = cx - Math.cos(line.angle) * line.length * 0.3;
        const sy = cy - Math.sin(line.angle) * line.length * 0.3;
        const ex = cx + Math.cos(line.angle) * line.length * 0.7;
        const ey = cy + Math.sin(line.angle) * line.length * 0.7;

        const fadeIn = Math.min(1, Math.max(0, (line.progress + 0.1) * 3));
        const fadeOut = Math.min(1, Math.max(0, (1.3 - line.progress) * 3));
        const alpha = line.opacity * fadeIn * fadeOut;

        if (alpha > 0.005) {
          ctx.strokeStyle = `${line.color}${alpha})`;
          ctx.lineWidth = line.width;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(ex, ey);
          ctx.stroke();
        }
      }

      // Animate and draw particles
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += p.pulseSpeed;

        // Wrap around
        if (p.x < -10) p.x = cw + 10;
        if (p.x > cw + 10) p.x = -10;
        if (p.y < -10) p.y = ch + 10;
        if (p.y > ch + 10) p.y = -10;

        const pulseAlpha = p.opacity * (0.6 + Math.sin(p.pulse) * 0.4);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${pulseAlpha})`;
        ctx.fill();

        // Extra glow pass only on desktop
        if (!isMobile) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 4, 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}${pulseAlpha * 0.2})`;
          ctx.fill();
        }
      }

      // Draw rotating golden spiral circles (desktop only or simplified)
      if (!isMobile) {
        const spiralCx = cw * 0.618;
        const spiralCy = ch * 0.5;
        const spiralR = Math.min(cw, ch) * 0.35;
        const rot = time * 0.05;

        ctx.save();
        ctx.translate(spiralCx, spiralCy);
        ctx.rotate(rot);
        ctx.strokeStyle = 'rgba(212,168,67,0.06)';
        ctx.lineWidth = 0.8;
        ctx.setLineDash([6, 12]);
        ctx.beginPath();
        ctx.arc(0, 0, spiralR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, spiralR * 0.618, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, spiralR * 0.382, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      observer.disconnect();
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = 0;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
}
