import React from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { buildWhatsAppLink } from '../engine/aiEngine';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedData } from '../i18n/translations';
import type { ServiceItem } from '../types';
import { MagneticButton } from './MagneticButton';
import { ServiceVisual3D } from './ServiceVisual3D';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onAskMascot: (service: ServiceItem) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, onClose, onAskMascot }) => {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);

  if (!service) return null;

  const localizedService = data.services.find((s) => s.id === service.id) || service;

  const waText =
    lang === 'ar'
      ? `أهلاً م. تميم / فريق نبرمج،\nأود مناقشة خدمة (${localizedService.title}) لنشاطي التجاري.`
      : `Hello ENG. Tameem / NUBARMIJ Team,\nI would like to discuss ${localizedService.title} for my business.`;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#080D19]/85 p-4 backdrop-blur-lg"
      onClick={onClose}
    >
      <div
        className="luxury-panel relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 md:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close service details"
          className="absolute end-5 top-5 rounded-full border border-[#DCE3EF]/20 bg-[#080D19] p-2 text-[#DCE3EF] hover:border-[#246BCE] hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="space-y-6">
          <div>
            <span className="font-mono text-xs tracking-[0.22em] text-[#246BCE] uppercase">
              {data.servicesUi.modalServiceOf} {localizedService.code} / 08
            </span>
            <h3 className="mt-1 font-display text-2xl md:text-3xl font-bold text-white">
              {localizedService.title}
            </h3>
            <p className="mt-1.5 text-sm text-[#DCE3EF]/85">{localizedService.tagline}</p>
          </div>

          <ServiceVisual3D type={localizedService.visualType} active />

          <p className="text-sm md:text-base text-[#DCE3EF] leading-relaxed">{localizedService.description}</p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-[#DCE3EF]/12 bg-[#080D19]/80 p-5">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#246BCE] mb-3">
                {data.servicesUi.coreCapabilities}
              </h4>
              <ul className="space-y-2 text-sm text-[#DCE3EF]">
                {localizedService.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#246BCE] shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#DCE3EF]/12 bg-[#080D19]/80 p-5">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#246BCE] mb-3">
                {data.servicesUi.keyDeliverables}
              </h4>
              <ul className="space-y-2 text-sm text-[#DCE3EF]">
                {localizedService.deliverables.map((del) => (
                  <li key={del} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#DCE3EF]/60 shrink-0 mt-0.5" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE3EF]/12 pt-5">
            <div className="flex flex-wrap gap-2">
              {localizedService.idealFor.map((sector) => (
                <span
                  key={sector}
                  className="rounded-full border border-[#DCE3EF]/15 bg-[#101A2D] px-3 py-1 text-xs text-[#DCE3EF]"
                >
                  {sector}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onAskMascot(localizedService);
                }}
                className="rounded-full border border-[#DCE3EF]/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#DCE3EF] hover:border-[#246BCE] hover:text-white cursor-pointer"
              >
                {data.servicesUi.askMascot}
              </button>
              <MagneticButton href={buildWhatsAppLink(waText)} target="_blank" rel="noopener noreferrer">
                {data.servicesUi.startWhatsapp}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
