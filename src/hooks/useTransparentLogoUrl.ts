import { useEffect, useState } from 'react';
import { COMPANY_INFO } from '../data/knowledgeBase';

let cachedTransparentLogoUrl: string | null = null;

/**
 * Keys out only the uniform dark background of the original uploaded JPEG
 * on an offscreen canvas while keeping 100% of the logo's proportions,
 * geometry, colors, and typography intact.
 */
export function useTransparentLogoUrl(): string {
  const [url, setUrl] = useState<string>(() => cachedTransparentLogoUrl || COMPANY_INFO.logoPath);

  useEffect(() => {
    if (cachedTransparentLogoUrl) return;

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = COMPANY_INFO.logoPath;

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        const bgR = data[0];
        const bgG = data[1];
        const bgB = data[2];

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          const dist = Math.sqrt((r - bgR) ** 2 + (g - bgG) ** 2 + (b - bgB) ** 2);
          if (dist < 18) {
            data[i + 3] = 0;
          } else if (dist < 42) {
            data[i + 3] = Math.round(((dist - 18) / 24) * 255);
          }
        }

        ctx.putImageData(imageData, 0, 0);
        const dataUrl = canvas.toDataURL('image/png');
        cachedTransparentLogoUrl = dataUrl;
        if (!cancelled) {
          setUrl(dataUrl);
        }
      } catch {
        // Fallback to original JPG path
      }
    };

    return () => {
      cancelled = true;
    };
  }, []);

  return url;
}

