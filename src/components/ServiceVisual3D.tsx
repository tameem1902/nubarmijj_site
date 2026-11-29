import React from 'react';
import type { ServiceItem } from '../types';

interface ServiceVisual3DProps {
  type: ServiceItem['visualType'];
  active?: boolean;
}

export const ServiceVisual3D: React.FC<ServiceVisual3DProps> = ({ type, active = false }) => {
  const glowClass = active ? 'opacity-100 scale-105' : 'opacity-80 group-hover:opacity-100 group-hover:scale-105';

  return (
    <div
      className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-[#DCE3EF]/10 bg-[#080D19]/90 p-4"
      style={{ perspective: '900px' }}
    >
      {/* Subtle architectural radial glow */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          active ? 'opacity-100' : 'opacity-40 group-hover:opacity-90'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(36, 107, 206, 0.24) 0%, rgba(8, 13, 25, 0) 70%)',
        }}
      />

      <div className={`relative z-10 flex items-center justify-center transition-all duration-500 ${glowClass}`}>
        {type === 'ecosystem' && (
          <div className="relative h-28 w-44" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(16deg) rotateY(-18deg)' }}>
            {/* Central modular core */}
            <div className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-lg border border-[#246BCE] bg-[#101A2D] shadow-[0_0_24px_rgba(36,107,206,0.5)] flex items-center justify-center">
              <div className="h-4 w-4 rotate-45 bg-[#246BCE]" />
            </div>
            {/* Assembling satellite blocks */}
            <div className="absolute left-3 top-2 h-8 w-11 rounded border border-[#DCE3EF]/30 bg-[#101A2D]/90 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-1" />
            <div className="absolute right-3 top-3 h-9 w-11 rounded border border-[#246BCE]/50 bg-[#101A2D]/90 transition-transform duration-500 group-hover:-translate-x-2 group-hover:translate-y-1" />
            <div className="absolute bottom-2 left-6 h-8 w-12 rounded border border-[#DCE3EF]/25 bg-[#101A2D]/90 transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-1" />
            <div className="absolute bottom-2 right-6 h-8 w-10 rounded border border-[#246BCE]/45 bg-[#246BCE]/20 transition-transform duration-500 group-hover:-translate-x-2 group-hover:-translate-y-1" />
          </div>
        )}

        {type === 'portfolio' && (
          <div className="relative flex h-28 w-44 items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
            <div
              className="absolute h-20 w-28 rounded-lg border border-[#DCE3EF]/20 bg-[#101A2D]/80 transition-transform duration-500 group-hover:-translate-x-5 group-hover:-rotate-y-12"
              style={{ transform: 'translateX(-18px) translateZ(-20px) rotateY(14deg)' }}
            />
            <div
              className="relative z-10 h-22 w-32 rounded-lg border border-[#246BCE]/70 bg-gradient-to-br from-[#101A2D] to-[#080D19] p-3 shadow-[0_12px_30px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:translate-y-[-4px]"
            >
              <div className="h-2 w-12 rounded bg-[#246BCE]" />
              <div className="mt-2 h-1.5 w-20 rounded bg-[#DCE3EF]/40" />
              <div className="mt-1.5 h-1.5 w-16 rounded bg-[#DCE3EF]/20" />
              <div className="mt-4 flex gap-1.5">
                <span className="h-4 w-8 rounded-sm bg-[#246BCE]/30 border border-[#246BCE]/50" />
                <span className="h-4 w-8 rounded-sm bg-[#DCE3EF]/10" />
              </div>
            </div>
            <div
              className="absolute h-20 w-28 rounded-lg border border-[#DCE3EF]/20 bg-[#101A2D]/80 transition-transform duration-500 group-hover:translate-x-5"
              style={{ transform: 'translateX(20px) translateZ(-25px) rotateY(-14deg)' }}
            />
          </div>
        )}

        {type === 'browser' && (
          <div className="relative h-28 w-44 flex items-center justify-center">
            <div
              className="w-40 rounded-lg border border-[#246BCE]/60 bg-[#101A2D] shadow-[0_0_28px_rgba(36,107,206,0.28)] transition-transform duration-500 group-hover:rotate-x-6"
              style={{ transform: 'rotateX(10deg) rotateY(-8deg)' }}
            >
              <div className="flex items-center gap-1.5 border-b border-[#DCE3EF]/10 px-2.5 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#246BCE]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#DCE3EF]/40" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#DCE3EF]/25" />
                <div className="ml-2 h-1.5 w-16 rounded bg-[#080D19]" />
              </div>
              <div className="p-2.5 space-y-2">
                <div className="h-7 rounded bg-gradient-to-r from-[#246BCE]/35 to-[#101A2D] border border-[#246BCE]/30" />
                <div className="grid grid-cols-3 gap-1.5">
                  <div className="h-5 rounded bg-[#080D19] border border-[#DCE3EF]/10" />
                  <div className="h-5 rounded bg-[#080D19] border border-[#DCE3EF]/10" />
                  <div className="h-5 rounded bg-[#080D19] border border-[#DCE3EF]/10" />
                </div>
              </div>
            </div>
            <span className="absolute -right-1 top-1 h-2.5 w-2.5 bg-[#246BCE] transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
            <span className="absolute right-3 -top-1 h-1.5 w-1.5 bg-[#DCE3EF]" />
          </div>
        )}

        {type === 'webapp' && (
          <svg viewBox="0 0 180 110" className="h-28 w-44">
            <line x1="40" y1="30" x2="90" y2="55" stroke="#246BCE" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="140" y1="30" x2="90" y2="55" stroke="#246BCE" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="45" y1="84" x2="90" y2="55" stroke="#DCE3EF" strokeOpacity="0.4" strokeWidth="1.5" />
            <line x1="135" y1="84" x2="90" y2="55" stroke="#DCE3EF" strokeOpacity="0.4" strokeWidth="1.5" />
            <rect x="20" y="16" width="38" height="24" rx="4" fill="#101A2D" stroke="#DCE3EF" strokeOpacity="0.35" />
            <rect x="122" y="16" width="38" height="24" rx="4" fill="#101A2D" stroke="#246BCE" />
            <rect x="24" y="72" width="38" height="22" rx="4" fill="#101A2D" stroke="#DCE3EF" strokeOpacity="0.25" />
            <rect x="118" y="72" width="38" height="22" rx="4" fill="#101A2D" stroke="#DCE3EF" strokeOpacity="0.25" />
            <rect x="68" y="38" width="44" height="34" rx="6" fill="#080D19" stroke="#246BCE" strokeWidth="2" />
            <circle cx="90" cy="55" r="7" fill="#246BCE" />
          </svg>
        )}

        {type === 'erp' && (
          <svg viewBox="0 0 180 110" className="h-28 w-44">
            <ellipse
              cx="90"
              cy="55"
              rx="64"
              ry="26"
              fill="none"
              stroke="#246BCE"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              transform="rotate(-14 90 55)"
            />
            <ellipse
              cx="90"
              cy="55"
              rx="58"
              ry="22"
              fill="none"
              stroke="#DCE3EF"
              strokeOpacity="0.2"
              strokeWidth="1"
              transform="rotate(18 90 55)"
            />
            <circle cx="90" cy="55" r="17" fill="#101A2D" stroke="#246BCE" strokeWidth="2" />
            <circle cx="90" cy="55" r="6" fill="#FFFFFF" />
            <circle cx="32" cy="46" r="7" fill="#101A2D" stroke="#DCE3EF" strokeOpacity="0.7" />
            <circle cx="148" cy="64" r="7" fill="#101A2D" stroke="#246BCE" />
            <circle cx="72" cy="24" r="6" fill="#246BCE" />
            <circle cx="114" cy="84" r="6" fill="#DCE3EF" />
          </svg>
        )}

        {type === 'automation' && (
          <svg viewBox="0 0 180 110" className="h-28 w-44">
            <path d="M26 55 C55 20, 75 90, 105 55 S135 25, 156 55" fill="none" stroke="#246BCE" strokeWidth="2" />
            <path d="M26 55 C60 85, 90 25, 156 55" fill="none" stroke="#DCE3EF" strokeOpacity="0.28" strokeWidth="1.2" />
            <circle cx="26" cy="55" r="7" fill="#101A2D" stroke="#DCE3EF" strokeWidth="1.5" />
            <circle cx="66" cy="45" r="6" fill="#246BCE" />
            <circle cx="105" cy="55" r="9" fill="#101A2D" stroke="#246BCE" strokeWidth="2" />
            <circle cx="105" cy="55" r="3.5" fill="#FFFFFF" />
            <circle cx="156" cy="55" r="7" fill="#246BCE" />
          </svg>
        )}

        {type === 'mobile' && (
          <div className="relative flex h-28 w-44 items-center justify-center">
            <div
              className="h-26 w-14 rounded-xl border-2 border-[#DCE3EF]/40 bg-[#101A2D] p-1.5 shadow-[0_14px_30px_rgba(0,0,0,0.7)] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:rotate-y-12"
              style={{ transform: 'rotateY(-15deg) rotateZ(-4deg)' }}
            >
              <div className="mx-auto mb-1.5 h-1 w-5 rounded-full bg-[#080D19]" />
              <div className="h-8 rounded bg-[#246BCE]/35 border border-[#246BCE]/60 mb-1.5" />
              <div className="h-3 rounded bg-[#080D19] mb-1" />
              <div className="h-3 rounded bg-[#080D19] w-3/4" />
            </div>
            <div
              className="absolute right-7 top-4 h-12 w-16 rounded-md border border-[#246BCE]/60 bg-[#080D19]/95 p-1.5 shadow-lg transition-transform duration-500 group-hover:translate-x-2"
            >
              <div className="h-1.5 w-8 rounded bg-[#246BCE]" />
              <div className="mt-1.5 h-1.5 w-11 rounded bg-[#DCE3EF]/40" />
              <div className="mt-1 h-1.5 w-7 rounded bg-[#DCE3EF]/25" />
            </div>
          </div>
        )}

        {type === 'uiux' && (
          <div className="relative h-28 w-44 flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
            {/* Wireframe base */}
            <div
              className="h-20 w-32 rounded-md border border-dashed border-[#DCE3EF]/35 bg-[#080D19]/70"
              style={{ transform: 'rotateX(48deg) rotateZ(-16deg) translateY(10px)' }}
            />
            {/* Elevated polished UI layer */}
            <div
              className="absolute h-20 w-32 rounded-md border border-[#246BCE] bg-gradient-to-br from-[#101A2D] to-[#246BCE]/30 p-2.5 shadow-[0_14px_30px_rgba(36,107,206,0.3)] transition-transform duration-500 group-hover:-translate-y-3"
              style={{ transform: 'rotateX(48deg) rotateZ(-16deg) translateY(-8px)' }}
            >
              <div className="flex items-center justify-between">
                <div className="h-2 w-10 rounded bg-white" />
                <div className="h-3 w-3 rounded-full bg-[#246BCE]" />
              </div>
              <div className="mt-2 h-6 rounded bg-[#080D19]/80 border border-[#DCE3EF]/20" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

