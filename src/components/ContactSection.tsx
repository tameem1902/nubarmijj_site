import React, { useState } from 'react';
import { Bot, Mail, MessageCircle, Phone, Send, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/knowledgeBase';
import { buildWhatsAppLink } from '../engine/aiEngine';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedData } from '../i18n/translations';
import { InstagramIcon } from './InstagramIcon';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  onOpenAssistant: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenAssistant }) => {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState(data.services[0].id);
  const [message, setMessage] = useState('');
  const [preparedNotice, setPreparedNotice] = useState(false);

  const selectedServiceTitle =
    data.services.find((s) => s.id === selectedServiceId)?.title || data.services[0].title;

  const composedBody =
    lang === 'ar'
      ? [
          `أهلاً م. تميم / فريق نبرمج،`,
          name ? `الاسم: ${name}` : null,
          company ? `الشركة / القطاع: ${company}` : null,
          `الخدمة المطلوبة: ${selectedServiceTitle}`,
          message ? `تفاصيل المشروع: ${message}` : null,
        ]
          .filter(Boolean)
          .join('\n')
      : [
          `Hello ENG. Tameem / NUBARMIJ Team,`,
          name ? `Name: ${name}` : null,
          company ? `Company / Sector: ${company}` : null,
          `Interested Service: ${selectedServiceTitle}`,
          message ? `Project Details: ${message}` : null,
        ]
          .filter(Boolean)
          .join('\n');

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    setPreparedNotice(true);
    window.open(buildWhatsAppLink(composedBody), '_blank', 'noopener,noreferrer');
  };

  const mailtoUrl = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `NUBARMIJ Project Inquiry — ${selectedServiceTitle}`,
  )}&body=${encodeURIComponent(composedBody)}`;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12 max-w-2xl">
        <span className="font-mono text-xs tracking-[0.22em] text-[#246BCE] uppercase">
          {data.contactUi.eyebrow}
        </span>
        <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-white">
          {data.contactUi.heading}
        </h2>
        <p className="mt-4 text-base text-[#DCE3EF]/80 leading-relaxed">{data.contactUi.subtitle}</p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <a
            href={COMPANY_INFO.phoneHref}
            className="luxury-panel luxury-panel-hover flex items-center gap-4 rounded-2xl p-5"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#246BCE]/20 border border-[#246BCE]/50 text-[#246BCE]">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#246BCE] uppercase">
                {data.contactUi.clickToCall}
              </p>
              <p className="font-display text-lg font-bold text-white" dir="ltr">
                {COMPANY_INFO.phoneDisplay}
              </p>
            </div>
          </a>

          <a
            href={COMPANY_INFO.emailHref}
            className="luxury-panel luxury-panel-hover flex items-center gap-4 rounded-2xl p-5"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#246BCE]/20 border border-[#246BCE]/50 text-[#246BCE]">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#246BCE] uppercase">
                {data.contactUi.officialEmail}
              </p>
              <p className="font-display text-lg font-bold text-white break-all" dir="ltr">
                {COMPANY_INFO.email}
              </p>
            </div>
          </a>

          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-panel luxury-panel-hover flex items-center gap-4 rounded-2xl p-5 border-[#246BCE]/45"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#246BCE] text-white shadow-[0_0_24px_rgba(36,107,206,0.5)]">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#DCE3EF] uppercase">
                {data.contactUi.instantWhatsapp}
              </p>
              <p className="font-display text-lg font-bold text-white">{data.contactUi.chatWhatsapp}</p>
            </div>
          </a>

          <a
            href={COMPANY_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-panel luxury-panel-hover flex items-center gap-4 rounded-2xl p-5"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#246BCE]/20 border border-[#246BCE]/50 text-[#246BCE]">
              <InstagramIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#246BCE] uppercase">
                {data.contactUi.instagramLabel}
              </p>
              <p className="font-display text-lg font-bold text-white">{data.contactUi.instagramCta}</p>
            </div>
          </a>

          <div className="luxury-panel rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-[#246BCE]">
              <ShieldCheck className="h-4 w-4" />
              <span className="font-mono text-xs uppercase tracking-wider">{data.contactUi.assuranceTitle}</span>
            </div>
            <p className="text-xs text-[#DCE3EF]/80 leading-relaxed">{data.contactUi.assuranceBody}</p>
            <button
              type="button"
              onClick={onOpenAssistant}
              className="inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-[#246BCE] transition cursor-pointer"
            >
              <Bot className="h-4 w-4 text-[#246BCE]" />
              {data.contactUi.consultAi}
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmitWhatsApp} className="lg:col-span-7 luxury-panel rounded-3xl p-6 md:p-9 space-y-5">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#246BCE]">
              {data.contactUi.formEyebrow}
            </span>
            <h3 className="mt-1 font-display text-2xl font-bold text-white">{data.contactUi.formTitle}</h3>
            <p className="mt-1 text-xs text-[#DCE3EF]/70">{data.contactUi.formSubtitle}</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] uppercase text-[#DCE3EF]/80 mb-1.5">
                {data.contactUi.nameLabel}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={data.contactUi.namePlaceholder}
                className="w-full rounded-xl border border-[#DCE3EF]/15 bg-[#080D19] px-4 py-3 text-sm text-white placeholder-[#DCE3EF]/35 focus:border-[#246BCE] focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase text-[#DCE3EF]/80 mb-1.5">
                {data.contactUi.companyLabel}
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder={data.contactUi.companyPlaceholder}
                className="w-full rounded-xl border border-[#DCE3EF]/15 bg-[#080D19] px-4 py-3 text-sm text-white placeholder-[#DCE3EF]/35 focus:border-[#246BCE] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase text-[#DCE3EF]/80 mb-1.5">
              {data.contactUi.serviceLabel}
            </label>
            <select
              value={selectedServiceId}
              onChange={(e) => setSelectedServiceId(e.target.value)}
              className="w-full rounded-xl border border-[#DCE3EF]/15 bg-[#080D19] px-4 py-3 text-sm text-white focus:border-[#246BCE] focus:outline-none"
            >
              {data.services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase text-[#DCE3EF]/80 mb-1.5">
              {data.contactUi.detailsLabel}
            </label>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={data.contactUi.detailsPlaceholder}
              className="w-full rounded-xl border border-[#DCE3EF]/15 bg-[#080D19] p-4 text-sm text-white placeholder-[#DCE3EF]/35 focus:border-[#246BCE] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <MagneticButton type="submit">
              <Send className="h-4 w-4" />
              {data.contactUi.openWhatsapp}
            </MagneticButton>
            <MagneticButton variant="secondary" href={mailtoUrl}>
              <Mail className="h-4 w-4" />
              {data.contactUi.sendEmail}
            </MagneticButton>
          </div>

          {preparedNotice && <p className="text-xs text-[#246BCE]">{data.contactUi.preparedNotice}</p>}
        </form>
      </div>
    </section>
  );
};
