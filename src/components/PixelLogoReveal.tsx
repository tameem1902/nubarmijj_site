import React, { useEffect, useRef, useState } from 'react';
import { COMPANY_INFO } from '../data/knowledgeBase';
import { useTransparentLogoUrl } from '../hooks/useTransparentLogoUrl';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedData } from '../i18n/translations';

interface PixelParticle {
  x: number;
  y: number;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  size: number;
  color: string;
  delay: number;
  isAmbient?: boolean;
  vx: number;
  vy: number;
}

interface PixelLogoRevealProps {
  onComplete: () => void;
}

export const PixelLogoReveal: React.FC<PixelLogoRevealProps> = ({ onComplete }) => {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const transparentLogoUrl = useTransparentLogoUrl();
  const [reducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false,
  );
  const [phase, setPhase] = useState<'assembling' | 'wordmark' | 'exiting'>(() =>
    reducedMotion ? 'wordmark' : 'assembling',
  );
  const [wordmarkTop, setWordmarkTop] = useState<number>(0);

  useEffect(() => {
    if (reducedMotion) {
      const t1 = window.setTimeout(() => setPhase('exiting'), 900);
      const t2 = window.setTimeout(onComplete, 1300);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    const isMobile = width < 768;
    let animId = 0;
    let startTime = performance.now();
    let particles: PixelParticle[] = [];
    let cleanLogoCanvas: HTMLCanvasElement | null = null;
    let isReady = false;

    const logoDisplaySize = isMobile ? Math.min(width * 0.62, 260) : Math.min(width * 0.34, 340);
    const logoX = (width - logoDisplaySize) / 2;
    const logoY = (height - logoDisplaySize) / 2 - (isMobile ? 28 : 34);
    setWordmarkTop(logoY + logoDisplaySize + 14);

    // Load actual uploaded NUBARMIJ logo, key background cleanly, and sample exact pixel coordinates
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = COMPANY_INFO.logoPath;

    img.onload = () => {
      // 1. Prepare crisp transparent-background version at full resolution for exact 1:1 morph
      const crisp = document.createElement('canvas');
      crisp.width = img.naturalWidth;
      crisp.height = img.naturalHeight;
      const crispCtx = crisp.getContext('2d');
      if (crispCtx) {
        crispCtx.drawImage(img, 0, 0);
        const fullData = crispCtx.getImageData(0, 0, crisp.width, crisp.height);
        const fd = fullData.data;
        const fBgR = fd[0];
        const fBgG = fd[1];
        const fBgB = fd[2];
        for (let i = 0; i < fd.length; i += 4) {
          const dist = Math.sqrt((fd[i] - fBgR) ** 2 + (fd[i + 1] - fBgG) ** 2 + (fd[i + 2] - fBgB) ** 2);
          if (dist < 18) fd[i + 3] = 0;
          else if (dist < 42) fd[i + 3] = Math.round(((dist - 18) / 24) * 255);
        }
        crispCtx.putImageData(fullData, 0, 0);
        cleanLogoCanvas = crisp;
      }

      // 2. Sample pixel grid for coordinated assembly animation
      const off = document.createElement('canvas');
      const sampleSize = isMobile ? 76 : 112;
      off.width = sampleSize;
      off.height = sampleSize;
      const offCtx = off.getContext('2d');
      if (!offCtx) return;

      offCtx.drawImage(img, 0, 0, sampleSize, sampleSize);
      const imgData = offCtx.getImageData(0, 0, sampleSize, sampleSize).data;

      const bgR = imgData[0];
      const bgG = imgData[1];
      const bgB = imgData[2];

      const step = isMobile ? 2 : 1;
      const pixelDrawSize = (logoDisplaySize / sampleSize) * (isMobile ? 1.85 : 1.05);

      const sampled: PixelParticle[] = [];
      for (let py = 0; py < sampleSize; py += step) {
        for (let px = 0; px < sampleSize; px += step) {
          const idx = (py * sampleSize + px) * 4;
          const r = imgData[idx];
          const g = imgData[idx + 1];
          const b = imgData[idx + 2];
          const dist = Math.sqrt((r - bgR) ** 2 + (g - bgG) ** 2 + (b - bgB) ** 2);

          if (dist > 34) {
            const targetX = logoX + (px / sampleSize) * logoDisplaySize;
            const targetY = logoY + (py / sampleSize) * logoDisplaySize;

            const angle = Math.atan2(targetY - height / 2, targetX - width / 2) + (Math.random() - 0.5) * 2.2;
            const radius = (isMobile ? 160 : 280) + Math.random() * (isMobile ? 260 : 520);
            const sx = width / 2 + Math.cos(angle) * radius;
            const sy = height / 2 + Math.sin(angle) * radius;

            sampled.push({
              x: sx,
              y: sy,
              startX: sx,
              startY: sy,
              targetX,
              targetY,
              size: Math.max(1.8, pixelDrawSize),
              color: `rgb(${r},${g},${b})`,
              delay: Math.random() * 0.45,
              vx: 0,
              vy: 0,
            });
          }
        }
      }

      // Subtle floating ambient square pixels in Midnight Navy space
      const ambientCount = isMobile ? 45 : 110;
      for (let i = 0; i < ambientCount; i++) {
        const ax = Math.random() * width;
        const ay = Math.random() * height;
        sampled.push({
          x: ax,
          y: ay,
          startX: ax,
          startY: ay,
          targetX: ax,
          targetY: ay,
          size: 1.5 + Math.random() * 2.5,
          color: Math.random() > 0.35 ? 'rgba(36, 107, 206, 0.45)' : 'rgba(220, 227, 239, 0.35)',
          delay: 0,
          isAmbient: true,
          vx: (Math.random() - 0.5) * 0.35,
          vy: -0.25 - Math.random() * 0.4,
        });
      }

      particles = sampled;
      startTime = performance.now();
      isReady = true;
    };

    const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

    const render = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      ctx.fillStyle = '#080D19';
      ctx.fillRect(0, 0, width, height);

      if (isReady) {
        const glowAlpha = Math.min(0.28, elapsed * 0.14);
        const grad = ctx.createRadialGradient(
          width / 2,
          logoY + logoDisplaySize / 2,
          10,
          width / 2,
          logoY + logoDisplaySize / 2,
          logoDisplaySize * 0.95,
        );
        grad.addColorStop(0, `rgba(36, 107, 206, ${glowAlpha})`);
        grad.addColorStop(1, 'rgba(8, 13, 25, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        // Seamless in-place morph from assembled pixel grid into the single crisp logo (zero duplication)
        const crispAlpha = Math.max(0, Math.min(1, (elapsed - 1.95) / 0.45));
        const particleFade = 1 - crispAlpha;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (p.isAmbient) {
            p.x += p.vx;
            p.y += p.vy;
            if (p.y < -10) p.y = height + 10;
            ctx.globalAlpha = 1;
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.size, p.size);
            continue;
          }

          if (particleFade <= 0.01) continue;

          const localT = Math.max(0, Math.min(1, (elapsed - p.delay) / 1.75));
          const eased = easeOutExpo(localT);

          const curl = (1 - eased) * 42 * Math.sin(localT * Math.PI);
          p.x = p.startX + (p.targetX - p.startX) * eased + curl;
          p.y = p.startY + (p.targetY - p.startY) * eased - curl * 0.4;

          ctx.globalAlpha = Math.min(1, localT * 1.45) * particleFade;
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }

        if (cleanLogoCanvas && crispAlpha > 0.01) {
          ctx.save();
          ctx.globalAlpha = crispAlpha;
          ctx.shadowColor = 'rgba(36, 107, 206, 0.45)';
          ctx.shadowBlur = 32;
          ctx.drawImage(cleanLogoCanvas, logoX, logoY, logoDisplaySize, logoDisplaySize);
          ctx.restore();
        }
        ctx.globalAlpha = 1;

        // Subtle blue pulse ring on assembly lock
        if (elapsed > 2.0 && elapsed < 3.0) {
          const pulseT = (elapsed - 2.0) / 1.0;
          const ringRadius = logoDisplaySize * 0.3 + pulseT * (logoDisplaySize * 0.75);
          ctx.beginPath();
          ctx.arc(width / 2, logoY + logoDisplaySize * 0.44, ringRadius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(36, 107, 206, ${(1 - pulseT) * 0.55})`;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    const tWordmark = window.setTimeout(() => setPhase('wordmark'), 2350);
    const tExit = window.setTimeout(() => setPhase('exiting'), 3550);
    const tDone = window.setTimeout(onComplete, 4150);

    return () => {
      cancelAnimationFrame(animId);
      clearTimeout(tWordmark);
      clearTimeout(tExit);
      clearTimeout(tDone);
    };
  }, [onComplete, reducedMotion]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080D19] transition-opacity duration-700 ${
        phase === 'exiting' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="NUBARMIJ Pixel Logo Reveal"
    >
      {!reducedMotion ? (
        <>
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
          <div
            style={wordmarkTop ? { top: `${wordmarkTop}px` } : undefined}
            className={`absolute left-0 right-0 z-10 flex flex-col items-center text-center px-6 pointer-events-none transition-all duration-700 ${
              phase === 'wordmark' || phase === 'exiting'
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-4'
            }`}
          >
            <p className="font-mono text-[11px] md:text-xs tracking-[0.28em] text-[#246BCE] uppercase">
              {data.company.name}
            </p>
            <p className="mt-2 font-display text-sm md:text-base tracking-[0.12em] text-[#DCE3EF]">
              {data.company.tagline}
            </p>
          </div>
        </>
      ) : (
        <div className="relative z-10 flex flex-col items-center text-center px-6 pointer-events-none">
          <img
            src={transparentLogoUrl}
            alt="NUBARMIJ Official Logo"
            className="h-[240px] w-[240px] object-contain drop-shadow-[0_0_45px_rgba(36,107,206,0.45)]"
          />
          <p className="mt-4 font-mono text-xs tracking-[0.28em] text-[#246BCE] uppercase">
            {data.company.name}
          </p>
          <p className="mt-2 font-display text-base tracking-[0.12em] text-[#DCE3EF]">
            {data.company.tagline}
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={onComplete}
        className="fixed bottom-6 end-6 z-20 rounded-full border border-[#DCE3EF]/20 bg-[#101A2D]/80 px-4 py-2 font-mono text-xs tracking-wider text-[#DCE3EF] backdrop-blur-md transition hover:border-[#246BCE] hover:text-white cursor-pointer"
      >
        {data.introUi.skip}
      </button>
    </div>
  );
};
