import React, { useState } from 'react';
import { useTransparentLogoUrl } from '../hooks/useTransparentLogoUrl';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  interactive?: boolean;
  className?: string;
  onClick?: () => void;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'h-11 w-11',
  md: 'h-14 w-14',
  lg: 'h-24 w-24',
  xl: 'h-40 w-40 md:h-52 md:w-52',
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  interactive = true,
  className = '',
  onClick,
}) => {
  const logoSrc = useTransparentLogoUrl();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => interactive && setHovered(true)}
      onMouseLeave={() => interactive && setHovered(false)}
      className={`relative inline-flex items-center justify-center select-none ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {interactive && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-full bg-[#246BCE]/25 blur-xl transition-opacity duration-500 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {interactive && hovered && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1 right-1 h-1.5 w-1.5 bg-[#246BCE] animate-ping"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1 -right-1 h-1 w-1 bg-[#DCE3EF] animate-pulse"
          />
        </>
      )}

      <img
        src={logoSrc}
        alt="NUBARMIJ for Software Solutions Official Logo"
        draggable={false}
        className={`relative z-10 object-contain transition-transform duration-500 ${
          SIZE_CLASSES[size]
        } ${interactive && hovered ? 'scale-[1.04]' : 'scale-100'}`}
      />
    </div>
  );
};
