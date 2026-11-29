import React from 'react';
import type { IndustryItem } from '../types';

export const IndustryArtwork: React.FC<{ type: IndustryItem['geometryType'] }> = ({ type }) => {
  return (
    <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-[#DCE3EF]/12 bg-[#080D19] overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background: 'radial-gradient(circle at 35% 30%, rgba(36,107,206,0.28), transparent 70%)',
        }}
      />
      <svg viewBox="0 0 80 80" className="relative z-10 h-16 w-16 transition-transform duration-500 group-hover:scale-110">
        {type === 'logistics' && (
          <>
            <polygon points="40,10 66,24 66,54 40,68 14,54 14,24" fill="#101A2D" stroke="#246BCE" strokeWidth="2" />
            <polyline points="14,24 40,38 66,24" fill="none" stroke="#DCE3EF" strokeOpacity="0.6" strokeWidth="1.5" />
            <line x1="40" y1="38" x2="40" y2="68" stroke="#246BCE" strokeWidth="1.5" />
            <circle cx="40" cy="38" r="4" fill="#FFFFFF" />
          </>
        )}
        {type === 'hospitality' && (
          <>
            <circle cx="40" cy="40" r="24" fill="none" stroke="#246BCE" strokeWidth="2" strokeDasharray="6 4" />
            <circle cx="40" cy="40" r="14" fill="#101A2D" stroke="#DCE3EF" strokeOpacity="0.7" strokeWidth="1.5" />
            <rect x="36" y="36" width="8" height="8" transform="rotate(45 40 40)" fill="#246BCE" />
          </>
        )}
        {type === 'pharma' && (
          <>
            <rect x="33" y="14" width="14" height="52" rx="4" fill="#101A2D" stroke="#246BCE" strokeWidth="2" />
            <rect x="14" y="33" width="52" height="14" rx="4" fill="#101A2D" stroke="#246BCE" strokeWidth="2" />
            <circle cx="40" cy="40" r="5" fill="#FFFFFF" />
          </>
        )}
        {type === 'clinic' && (
          <>
            <circle cx="40" cy="40" r="24" fill="#101A2D" stroke="#DCE3EF" strokeOpacity="0.3" strokeWidth="1.5" />
            <polyline points="16,42 29,42 35,26 44,54 50,42 64,42" fill="none" stroke="#246BCE" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
        {type === 'manufacturing' && (
          <>
            <polygon points="40,14 62,27 62,53 40,66 18,53 18,27" fill="none" stroke="#DCE3EF" strokeOpacity="0.45" strokeWidth="1.5" />
            <circle cx="40" cy="40" r="11" fill="#101A2D" stroke="#246BCE" strokeWidth="2.5" />
            <rect x="37" y="10" width="6" height="8" fill="#246BCE" />
            <rect x="37" y="62" width="6" height="8" fill="#246BCE" />
          </>
        )}
        {type === 'trading' && (
          <>
            <rect x="16" y="44" width="10" height="20" rx="2" fill="#101A2D" stroke="#DCE3EF" strokeOpacity="0.5" />
            <rect x="34" y="32" width="10" height="32" rx="2" fill="#101A2D" stroke="#246BCE" strokeWidth="1.5" />
            <rect x="52" y="18" width="10" height="46" rx="2" fill="#246BCE" />
            <polyline points="18,32 38,22 58,12" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
          </>
        )}
        {type === 'agriculture' && (
          <>
            <path d="M40 64 C40 40, 20 34, 18 16 C36 16, 44 26, 40 64 Z" fill="#101A2D" stroke="#246BCE" strokeWidth="2" />
            <path d="M40 64 C40 42, 58 34, 62 20 C46 20, 38 30, 40 64 Z" fill="#246BCE" fillOpacity="0.35" stroke="#DCE3EF" strokeOpacity="0.65" strokeWidth="1.5" />
          </>
        )}
        {type === 'custom' && (
          <>
            <rect x="18" y="18" width="20" height="20" rx="3" fill="#101A2D" stroke="#246BCE" strokeWidth="2" />
            <rect x="42" y="18" width="20" height="20" rx="3" fill="#246BCE" fillOpacity="0.45" stroke="#DCE3EF" strokeOpacity="0.5" />
            <rect x="18" y="42" width="20" height="20" rx="3" fill="#246BCE" fillOpacity="0.25" stroke="#DCE3EF" strokeOpacity="0.4" />
            <rect x="42" y="42" width="20" height="20" rx="3" fill="#101A2D" stroke="#246BCE" strokeWidth="2" />
          </>
        )}
      </svg>
    </div>
  );
};

