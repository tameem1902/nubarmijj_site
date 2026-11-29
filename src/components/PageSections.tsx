import React from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { buildWhatsAppLink } from '../engine/aiEngine';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedData } from '../i18n/translations';
import type { PageId, ServiceItem } from '../types';
import { BrandLogo } from './BrandLogo';
import { IndustryArtwork } from './IndustryArtwork';
import { MagneticButton } from './MagneticButton';
import { ServiceVisual3D } from './ServiceVisual3D';

export const AboutSection: React.FC<{ onNavigate?: (p: PageId) => void }> = ({ onNavigate }) => {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="luxury-panel rounded-3xl p-8 md:p-12 lg:p-14 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-24 -top-24 h-80 w-80 rounded-full bg-[#246BCE]/15 blur-3xl"
        />
        <div className="grid lg:grid-cols-12 gap-10 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6">
            <span className="font-mono text-xs tracking-[0.22em] text-[#246BCE] uppercase">
              {data.about.eyebrow}
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-white leading-tight">
              {data.company.tagline}
            </h2>
            <p className="text-base md:text-lg text-[#DCE3EF]/85 leading-relaxed">{data.about.body}</p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl border border-[#DCE3EF]/12 bg-[#080D19]/85 p-5">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#246BCE] uppercase">
                  {data.about.founderLabel}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-white">{data.company.founder}</h3>
                <p className="mt-1.5 text-xs text-[#DCE3EF]/80 leading-relaxed">
                  {data.company.founderExperience}
                </p>
              </div>
              <div className="rounded-2xl border border-[#DCE3EF]/12 bg-[#080D19]/85 p-5">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#246BCE] uppercase">
                  {data.about.philosophyLabel}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-white">{data.about.philosophyTitle}</h3>
                <p className="mt-1.5 text-xs text-[#DCE3EF]/80 leading-relaxed">
                  {data.about.philosophyDesc}
                </p>
              </div>
            </div>

            {onNavigate && (
              <div className="pt-2 flex flex-wrap gap-3">
                <MagneticButton onClick={() => onNavigate('services')}>
                  {data.about.exploreServices}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </MagneticButton>
                <MagneticButton variant="secondary" onClick={() => onNavigate('policies')}>
                  {data.about.readPolicies}
                </MagneticButton>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-2xl border border-[#DCE3EF]/12 bg-[#080D19]/90 p-8 text-center">
            <BrandLogo size="xl" interactive />
            <p className="mt-4 font-mono text-xs tracking-[0.18em] text-[#DCE3EF] uppercase">
              {data.company.name}
            </p>
            <p className="mt-1 text-xs text-[#246BCE]">{data.about.badgeCaption}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export const ServicesSection: React.FC<{ onSelectService: (s: ServiceItem) => void }> = ({
  onSelectService,
}) => {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);

  return (
    <section id="services-section" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs tracking-[0.22em] text-[#246BCE] uppercase">
            {data.servicesUi.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-white">
            {data.servicesUi.heading}
          </h2>
        </div>
        <p className="text-sm text-[#DCE3EF]/75 max-w-md">{data.servicesUi.subtitle}</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.services.map((service) => (
          <article
            key={service.id}
            onClick={() => onSelectService(service)}
            className="group luxury-panel luxury-panel-hover flex flex-col justify-between rounded-2xl p-5 cursor-pointer"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#246BCE] font-semibold">{service.code}</span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#DCE3EF]/50 group-hover:text-[#246BCE] transition">
                  {data.servicesUi.inspect}
                </span>
              </div>

              <ServiceVisual3D type={service.visualType} />

              <div>
                <h3 className="font-display text-base font-bold text-white group-hover:text-[#DCE3EF] transition">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs text-[#DCE3EF]/75 leading-relaxed">{service.tagline}</p>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#DCE3EF]/10 flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#246BCE] group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">
                {data.servicesUi.viewCapabilities}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[#246BCE] rtl:rotate-180" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export const ExpertiseSection: React.FC = () => {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);

  const waFounderMsg =
    lang === 'ar'
      ? 'أهلاً م. تميم، أود مناقشة مشروع برمجي مع شركة نبرمج.'
      : 'Hello ENG. Tameem, I would like to discuss a software project with NUBARMIJ.';

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-12 max-w-3xl">
        <span className="font-mono text-xs tracking-[0.22em] text-[#246BCE] uppercase">
          {data.expertiseUi.eyebrow}
        </span>
        <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-white">
          {data.expertiseUi.heading}
        </h2>
        <p className="mt-4 text-base text-[#DCE3EF]/80 leading-relaxed">{data.expertiseUi.subtitle}</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {data.expertisePillars.map((pillar, index) => (
          <div key={pillar.id} className="luxury-panel luxury-panel-hover rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#246BCE]/20 border border-[#246BCE]/50 font-mono text-xs font-bold text-[#246BCE]">
                  0{index + 1}
                </span>
                <Cpu className="h-4 w-4 text-[#DCE3EF]/40" />
              </div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#246BCE] uppercase">{pillar.role}</p>
              <h3 className="mt-1.5 font-display text-lg font-bold text-white">{pillar.title}</h3>
              <p className="mt-2.5 text-xs text-[#DCE3EF]/80 leading-relaxed">{pillar.summary}</p>
            </div>
            <div className="mt-5 pt-3 border-t border-[#DCE3EF]/10 text-[11px] text-[#DCE3EF]/65">
              {pillar.connectsTo}
            </div>
          </div>
        ))}
      </div>

      <div className="luxury-panel rounded-3xl p-7 md:p-10 border-[#246BCE]/35 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#246BCE]/60 bg-[#080D19] text-[#246BCE] shadow-[0_0_28px_rgba(36,107,206,0.3)]">
            <UserCheck className="h-7 w-7" />
          </div>
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-[#246BCE] uppercase">
              {data.expertiseUi.executiveLeadership}
            </span>
            <h3 className="mt-1 font-display text-2xl md:text-3xl font-bold text-white">
              {data.company.founder}
            </h3>
            <p className="text-sm font-semibold text-[#DCE3EF] mt-0.5">{data.company.founderRole}</p>
            <p className="mt-2 text-sm text-[#DCE3EF]/80 max-w-xl">{data.company.founderExperience}</p>
          </div>
        </div>

        <MagneticButton href={buildWhatsAppLink(waFounderMsg)} target="_blank" rel="noopener noreferrer">
          {data.expertiseUi.connectFounder}
          <ArrowRight className="h-4 w-4 rtl:rotate-180" />
        </MagneticButton>
      </div>
    </section>
  );
};

export const IndustriesSection: React.FC<{ onDiscussIndustry: (industryName: string) => void }> = ({
  onDiscussIndustry,
}) => {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-12 max-w-2xl">
        <span className="font-mono text-xs tracking-[0.22em] text-[#246BCE] uppercase">
          {data.industriesUi.eyebrow}
        </span>
        <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-white">
          {data.industriesUi.heading}
        </h2>
        <p className="mt-4 text-sm md:text-base text-[#DCE3EF]/80">{data.industriesUi.subtitle}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {data.industries.map((ind) => (
          <div
            key={ind.id}
            className="group luxury-panel luxury-panel-hover rounded-2xl p-6 flex flex-col sm:flex-row gap-5 items-start"
          >
            <IndustryArtwork type={ind.geometryType} />
            <div className="flex-1 space-y-3">
              <h3 className="font-display text-xl font-bold text-white">{ind.title}</h3>
              <p className="text-xs md:text-sm text-[#DCE3EF]/80 leading-relaxed">{ind.summary}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {ind.solutions.map((sol) => (
                  <span
                    key={sol}
                    className="rounded-md border border-[#246BCE]/35 bg-[#080D19] px-2.5 py-1 text-[11px] text-[#DCE3EF]"
                  >
                    {sol}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onDiscussIndustry(ind.title)}
                className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#246BCE] hover:text-white transition cursor-pointer"
              >
                {data.industriesUi.consultCta} {ind.title} {lang === 'ar' ? '←' : '→'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export const PoliciesSection: React.FC = () => {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="luxury-panel rounded-3xl p-8 md:p-12 border-[#246BCE]/45 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -start-20 -bottom-20 h-72 w-72 rounded-full bg-[#246BCE]/15 blur-3xl"
        />

        <div className="relative z-10 space-y-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#246BCE]/50 bg-[#246BCE]/15 px-4 py-1.5 font-mono text-xs text-[#DCE3EF]">
              <ShieldCheck className="h-4 w-4 text-[#246BCE]" />
              {data.policiesUi.badge}
            </div>
            <h2 className="mt-4 font-display text-3xl md:text-5xl font-bold text-white leading-tight">
              {data.policiesUi.heading}
            </h2>
            <p className="mt-3 text-sm md:text-base text-[#DCE3EF]/80">{data.policiesUi.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {data.policies.map((pol) => (
              <div key={pol.id} className="rounded-2xl border border-[#DCE3EF]/14 bg-[#080D19]/90 p-6 space-y-3">
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#246BCE] uppercase">
                  {pol.category}
                </span>
                <h3 className="font-display text-xl font-bold text-white">{pol.title}</h3>
                <p className="text-sm font-semibold text-[#DCE3EF]">{pol.highlight}</p>
                <ul className="space-y-2 pt-1">
                  {pol.details.map((det) => (
                    <li key={det} className="flex items-start gap-2 text-xs md:text-sm text-[#DCE3EF]/80 leading-relaxed">
                      <CheckCircle2 className="h-4 w-4 text-[#246BCE] shrink-0 mt-0.5" />
                      <span>{det}</span>
                    </li>
                  ))}
                </ul>
                {pol.importantNote && (
                  <div className="mt-3 rounded-xl border border-[#246BCE]/40 bg-[#101A2D]/80 p-3.5 text-xs text-white leading-relaxed">
                    <strong className="text-[#246BCE] uppercase font-mono text-[10px] block mb-1">
                      {data.policiesUi.importantNoteLabel}
                    </strong>
                    {pol.importantNote}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const ProcessOverviewSection: React.FC<{ onOpenSimulator: () => void }> = ({
  onOpenSimulator,
}) => {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="font-mono text-xs tracking-[0.22em] text-[#246BCE] uppercase">
            {data.processUi.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-white">
            {data.processUi.heading}
          </h2>
        </div>
        <MagneticButton variant="secondary" onClick={onOpenSimulator}>
          <Layers className="h-4 w-4 text-[#246BCE]" />
          {data.processUi.openSimulator}
        </MagneticButton>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.processStages.map((stage) => (
          <div key={stage.id} className="luxury-panel rounded-2xl p-5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#246BCE] font-bold">{stage.step}</span>
              {stage.id === 'lifetime-follow-up' && <Award className="h-4 w-4 text-[#246BCE]" />}
              {stage.id === 'discovery' && <Sparkles className="h-4 w-4 text-[#DCE3EF]/60" />}
            </div>
            <h3 className="font-display text-lg font-bold text-white">{stage.title}</h3>
            <p className="text-xs text-[#DCE3EF]/75 leading-relaxed">{stage.summary}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
