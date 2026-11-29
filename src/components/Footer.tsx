import React from 'react';
import { RotateCcw } from 'lucide-react';
import { COMPANY_INFO } from '../data/knowledgeBase';
import { buildWhatsAppLink } from '../engine/aiEngine';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedData } from '../i18n/translations';
import type { PageId } from '../types';
import { BrandLogo } from './BrandLogo';
import { InstagramIcon } from './InstagramIcon';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onReplayIntro: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onReplayIntro }) => {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);

  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks: PageId[] = ['home', 'about', 'services', 'industries', 'policies', 'labs'];

  return (
    <footer className="border-t border-[#DCE3EF]/10 bg-[#080D19] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12 pb-12 border-b border-[#DCE3EF]/10">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-4">
              <BrandLogo size="lg" interactive />
              <div>
                <h3 className="font-display text-lg font-bold text-white">{data.company.name}</h3>
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#246BCE] uppercase mt-1">
                  {data.company.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#DCE3EF]/70 leading-relaxed max-w-md">{data.footerUi.desc}</p>
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2 rounded-full border border-[#DCE3EF]/15 bg-[#101A2D] px-3.5 py-1.5 font-mono text-[11px] text-[#DCE3EF] hover:border-[#246BCE] hover:text-white transition cursor-pointer"
            >
              <RotateCcw className="h-3 w-3 text-[#246BCE]" />
              {data.footerUi.replayIntro}
            </button>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#246BCE]">
              {data.footerUi.navTitle}
            </h4>
            <ul className="space-y-2 text-sm text-[#DCE3EF]/80">
              {navLinks.map((id) => (
                <li key={id}>
                  <button type="button" onClick={() => go(id)} className="hover:text-white transition cursor-pointer">
                    {data.nav[id]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#246BCE]">
              {data.footerUi.contactTitle}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#DCE3EF]/85">
              <li>
                <span className="text-[#DCE3EF]/50 block text-xs">{data.footerUi.founderLabel}</span>
                {data.company.founder}
              </li>
              <li>
                <a href={COMPANY_INFO.phoneHref} className="hover:text-white transition">
                  {data.footerUi.phoneLabel}{' '}
                  <span dir="ltr">{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={COMPANY_INFO.emailHref} className="hover:text-white transition">
                  {data.footerUi.emailLabel}{' '}
                  <span dir="ltr">{COMPANY_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-[#246BCE] hover:text-white font-semibold transition"
                >
                  {data.footerUi.whatsappDirect}
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#DCE3EF] hover:text-[#246BCE] font-semibold transition"
                >
                  <InstagramIcon className="h-3.5 w-3.5 text-[#246BCE]" />
                  {data.footerUi.instagramDirect}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DCE3EF]/50">
          <p>{data.footerUi.rights}</p>
          <p className="font-mono tracking-wider uppercase">{data.company.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
