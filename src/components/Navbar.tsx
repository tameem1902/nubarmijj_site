import React, { useState } from 'react';
import { Bot, Globe, Menu, MessageCircle, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/knowledgeBase';
import { buildWhatsAppLink } from '../engine/aiEngine';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedData } from '../i18n/translations';
import type { PageId } from '../types';
import { BrandLogo } from './BrandLogo';
import { InstagramIcon } from './InstagramIcon';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenChat: () => void;
}

const NAV_IDS: PageId[] = [
  'home',
  'about',
  'services',
  'industries',
  'expertise',
  'process',
  'policies',
  'labs',
  'assistant',
  'contact',
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, onOpenChat }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, toggleLang } = useLanguage();
  const data = getLocalizedData(lang);

  const go = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE3EF]/10 bg-[#080D19]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => go('home')}
          className="flex items-center gap-3 text-start cursor-pointer group"
        >
          <BrandLogo size="sm" interactive />
          <div className="hidden sm:block">
            <span className="block font-display text-sm font-bold tracking-wider text-white group-hover:text-[#DCE3EF] transition">
              {data.company.shortName}
            </span>
            <span className="block font-mono text-[9px] tracking-[0.18em] text-[#246BCE] uppercase">
              {data.company.subtitle}
            </span>
          </div>
        </button>

        {/* Desktop Minimal Nav */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
          {NAV_IDS.map((id) => {
            const active = currentPage === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => go(id)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                  active
                    ? 'bg-[#246BCE]/20 text-white border border-[#246BCE]/60'
                    : 'text-[#DCE3EF]/75 hover:text-white hover:bg-[#101A2D]/70 border border-transparent'
                }`}
              >
                {data.nav[id]}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <a
            href={COMPANY_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="NUBARMIJ Official Instagram (@nubarmij)"
            title="Instagram (@nubarmij)"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE3EF]/20 bg-[#101A2D] text-[#DCE3EF] hover:border-[#246BCE] hover:text-white transition"
          >
            <InstagramIcon className="h-3.5 w-3.5 text-[#246BCE]" />
          </a>

          <button
            type="button"
            onClick={toggleLang}
            aria-label="Switch language between Arabic and English"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE3EF]/20 bg-[#101A2D] px-3 py-2 font-mono text-xs font-semibold text-[#DCE3EF] hover:border-[#246BCE] hover:text-white transition cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-[#246BCE]" />
            <span>{lang === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenChat}
            className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-[#DCE3EF]/20 bg-[#101A2D] px-3.5 py-2 text-xs font-medium text-[#DCE3EF] hover:border-[#246BCE] hover:text-white transition cursor-pointer"
          >
            <Bot className="h-3.5 w-3.5 text-[#246BCE]" />
            {data.nav.askAi}
          </button>

          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#246BCE] px-4 py-2 font-display text-xs font-semibold tracking-wider text-white shadow-[0_6px_20px_rgba(36,107,206,0.45)] hover:bg-[#2d77de] transition"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{data.nav.startProject}</span>
            <span className="sm:hidden">{data.nav.whatsappShort}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="xl:hidden rounded-lg border border-[#DCE3EF]/15 bg-[#101A2D] p-2 text-[#DCE3EF] hover:text-white cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#DCE3EF]/10 bg-[#080D19]/98 px-4 py-4">
          <div className="grid grid-cols-2 gap-2">
            {NAV_IDS.map((id) => {
              const active = currentPage === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => go(id)}
                  className={`rounded-xl px-3.5 py-2.5 text-start text-xs font-medium transition cursor-pointer ${
                    active
                      ? 'bg-[#246BCE] text-white'
                      : 'bg-[#101A2D]/80 text-[#DCE3EF] border border-[#DCE3EF]/10'
                  }`}
                >
                  {data.nav[id]}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
