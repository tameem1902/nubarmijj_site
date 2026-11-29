import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Copy,
  Cpu,
  FileText,
  Layers,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import {
  buildWhatsAppLink,
  generateBusinessBlueprint,
  generateStructuredBrief,
} from '../engine/aiEngine';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedData } from '../i18n/translations';
import type { BusinessBlueprint, StructuredProjectBrief, VisitorMemory } from '../types';
import { LiveSolutionBuilder3D } from './LiveSolutionBuilder3D';
import { MagneticButton } from './MagneticButton';

interface InteractiveLabsProps {
  memory: VisitorMemory;
  onUpdateMemory: (next: VisitorMemory) => void;
  onOpenAssistantWithPrompt?: (prompt: string) => void;
  initialTab?: 'dna' | 'builder' | 'journey' | 'brief';
}

export const InteractiveLabs: React.FC<InteractiveLabsProps> = ({
  memory,
  onUpdateMemory,
  onOpenAssistantWithPrompt,
  initialTab = 'dna',
}) => {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);

  const [activeTab, setActiveTab] = useState<'dna' | 'builder' | 'journey' | 'brief'>(initialTab);

  // IDEA 01 — Business DNA Scanner state
  const [dnaBusinessIdx, setDnaBusinessIdx] = useState(5);
  const [dnaChallengeIdxs, setDnaChallengeIdxs] = useState<number[]>([0]);
  const [dnaTools, setDnaTools] = useState('');
  const [dnaGoalIdx, setDnaGoalIdx] = useState(0);
  const [blueprint, setBlueprint] = useState<BusinessBlueprint | null>(null);

  // IDEA 02 — Live Solution Builder state
  const [selectedModules, setSelectedModules] = useState<string[]>(['erp', 'inventory', 'analytics']);

  // IDEA 04 — Journey Simulator state
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  // IDEA 05 — Smart Project Brief Generator state
  const [ideaInput, setIdeaInput] = useState('');
  const [generatedBrief, setGeneratedBrief] = useState<StructuredProjectBrief | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const dnaBusinessType = data.dnaBusinessOptions[dnaBusinessIdx] || data.dnaBusinessOptions[0];
  const dnaChallenges = dnaChallengeIdxs.map((i) => data.dnaChallengeOptions[i]).filter(Boolean);
  const dnaGoals = [data.dnaGoalOptions[dnaGoalIdx] || data.dnaGoalOptions[0]];

  const toggleChallengeIdx = (idx: number) => {
    setDnaChallengeIdxs((prev) =>
      prev.includes(idx) ? (prev.length > 1 ? prev.filter((x) => x !== idx) : prev) : [...prev, idx],
    );
  };

  const handleRunDNA = () => {
    const bp = generateBusinessBlueprint(
      {
        businessType: dnaBusinessType,
        challenges: dnaChallenges,
        existingTools: dnaTools || (lang === 'ar' ? 'ملفات إكسل ودفاتر يدوية' : 'Excel & manual logs'),
        goals: dnaGoals,
      },
      lang,
    );
    setBlueprint(bp);
    onUpdateMemory({
      ...memory,
      businessType: dnaBusinessType,
      challenges: dnaChallenges,
      goals: dnaGoals,
      existingTools: dnaTools,
      interestedServices: Array.from(
        new Set([...memory.interestedServices, ...bp.recommendedServices.map((s) => s.id)]),
      ),
      lastUpdated: new Date().toISOString(),
    });
  };

  const toggleModule = (id: string) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev, id],
    );
  };

  const activeModulesList = data.solutionModules.filter((m) => selectedModules.includes(m.id));
  const builderWhatsAppText =
    lang === 'ar'
      ? `أهلاً م. تميم / فريق نبرمج،\nصممت نظاماً مخصصاً عبر منشئ الحلول التفاعلي يضم الوحدات التالية:\n${activeModulesList
          .map((m) => `• ${m.label} (${m.description})`)
          .join('\n')}\nأود مناقشة بناء هذه المنظومة.`
      : `Hello ENG. Tameem / NUBARMIJ Team,\nI designed a custom system in the Live Solution Builder with these modules:\n${activeModulesList
          .map((m) => `• ${m.label} (${m.description})`)
          .join('\n')}\nI would like to discuss building this ecosystem.`;

  const handleGenerateBrief = () => {
    if (!ideaInput.trim()) return;
    const brief = generateStructuredBrief(ideaInput, lang);
    setGeneratedBrief(brief);
    onUpdateMemory({
      ...memory,
      projectNotes: ideaInput.trim(),
      lastUpdated: new Date().toISOString(),
    });
  };

  const handleCopyBrief = () => {
    if (!generatedBrief) return;
    navigator.clipboard?.writeText(generatedBrief.whatsappText);
    setCopiedBrief(true);
    setTimeout(() => setCopiedBrief(false), 2000);
  };

  const activeStage = data.processStages[activeStageIdx];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-3">
        {[
          { id: 'dna', label: data.labsUi.tabs.dna, icon: Activity },
          { id: 'builder', label: data.labsUi.tabs.builder, icon: Layers },
          { id: 'journey', label: data.labsUi.tabs.journey, icon: Cpu },
          { id: 'brief', label: data.labsUi.tabs.brief, icon: FileText },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 font-mono text-xs tracking-wider uppercase transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#246BCE] text-white shadow-[0_0_24px_rgba(36,107,206,0.5)] border border-[#DCE3EF]/30'
                  : 'bg-[#101A2D]/80 text-[#DCE3EF] border border-[#DCE3EF]/15 hover:border-[#246BCE]/60 hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* IDEA 01 — BUSINESS DNA SCANNER */}
      {activeTab === 'dna' && (
        <div className="luxury-panel rounded-2xl p-6 md:p-10">
          <div className="flex flex-col lg:flex-row lg:items-start gap-10">
            <div className="flex-1 space-y-6">
              <div>
                <span className="font-mono text-xs tracking-[0.2em] text-[#246BCE] uppercase">
                  {data.labsUi.dna.eyebrow}
                </span>
                <h3 className="mt-2 font-display text-2xl md:text-3xl font-bold text-white">
                  {data.labsUi.dna.title}
                </h3>
                <p className="mt-2 text-sm text-[#DCE3EF]/80 leading-relaxed">{data.labsUi.dna.desc}</p>
              </div>

              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-[#DCE3EF] mb-2.5">
                  {data.labsUi.dna.q1}
                </label>
                <div className="flex flex-wrap gap-2">
                  {data.dnaBusinessOptions.map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setDnaBusinessIdx(idx)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-medium transition cursor-pointer ${
                        dnaBusinessIdx === idx
                          ? 'bg-[#246BCE] text-white border border-white/20'
                          : 'bg-[#080D19] text-[#DCE3EF]/80 border border-[#DCE3EF]/15 hover:border-[#246BCE]/50'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-[#DCE3EF] mb-2.5">
                  {data.labsUi.dna.q2}
                </label>
                <div className="grid sm:grid-cols-2 gap-2">
                  {data.dnaChallengeOptions.map((c, idx) => {
                    const selected = dnaChallengeIdxs.includes(idx);
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => toggleChallengeIdx(idx)}
                        className={`text-start rounded-lg px-3.5 py-2.5 text-xs transition cursor-pointer flex items-center gap-2 ${
                          selected
                            ? 'bg-[#246BCE]/20 text-white border border-[#246BCE]'
                            : 'bg-[#080D19] text-[#DCE3EF]/75 border border-[#DCE3EF]/12 hover:border-[#DCE3EF]/30'
                        }`}
                      >
                        <CheckCircle2
                          className={`h-3.5 w-3.5 shrink-0 ${selected ? 'text-[#246BCE]' : 'text-[#DCE3EF]/30'}`}
                        />
                        <span>{c}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-[#DCE3EF] mb-2">
                    {data.labsUi.dna.q3}
                  </label>
                  <input
                    type="text"
                    value={dnaTools}
                    onChange={(e) => setDnaTools(e.target.value)}
                    placeholder={data.labsUi.dna.q3Placeholder}
                    className="w-full rounded-xl border border-[#DCE3EF]/15 bg-[#080D19] px-4 py-2.5 text-sm text-white placeholder-[#DCE3EF]/40 focus:border-[#246BCE] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-[#DCE3EF] mb-2">
                    {data.labsUi.dna.q4}
                  </label>
                  <select
                    value={dnaGoalIdx}
                    onChange={(e) => setDnaGoalIdx(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#DCE3EF]/15 bg-[#080D19] px-4 py-2.5 text-sm text-white focus:border-[#246BCE] focus:outline-none"
                  >
                    {data.dnaGoalOptions.map((g, idx) => (
                      <option key={g} value={idx}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <MagneticButton onClick={handleRunDNA}>
                <Sparkles className="h-4 w-4" />
                {data.labsUi.dna.cta}
              </MagneticButton>
            </div>

            <div className="flex-1 rounded-2xl border border-[#DCE3EF]/15 bg-[#080D19]/90 p-6 min-h-[380px] flex flex-col justify-between">
              {!blueprint ? (
                <div className="my-auto text-center space-y-3 py-12">
                  <Activity className="h-10 w-10 text-[#246BCE] mx-auto opacity-80" />
                  <p className="font-display text-lg text-white">{data.labsUi.dna.emptyTitle}</p>
                  <p className="text-xs text-[#DCE3EF]/65 max-w-sm mx-auto">{data.labsUi.dna.emptyDesc}</p>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE3EF]/10 pb-3">
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#246BCE] uppercase">
                        {data.labsUi.dna.resultEyebrow}
                      </span>
                      <h4 className="font-display text-xl font-bold text-white">{blueprint.businessType}</h4>
                    </div>
                    <span className="rounded-full bg-[#246BCE]/20 border border-[#246BCE]/50 px-3 py-1 font-mono text-[10px] text-[#DCE3EF]">
                      {data.labsUi.dna.memorySaved}
                    </span>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#DCE3EF]/60 mb-2">
                      {data.labsUi.dna.recServices}
                    </p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {blueprint.recommendedServices.map((s) => (
                        <div key={s.id} className="rounded-lg border border-[#246BCE]/40 bg-[#101A2D]/80 p-3">
                          <p className="font-display text-xs font-semibold text-white">{s.title}</p>
                          <p className="mt-1 text-[11px] text-[#DCE3EF]/75">{s.tagline}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#DCE3EF]/60 mb-2">
                      {data.labsUi.dna.recArch}
                    </p>
                    <div className="space-y-2">
                      {blueprint.suggestedArchitecture.map((arch) => (
                        <div key={arch.layer} className="rounded-lg border border-[#DCE3EF]/10 bg-[#101A2D]/50 p-3">
                          <p className="text-xs font-semibold text-[#246BCE]">{arch.layer}</p>
                          <p className="mt-0.5 text-xs text-white">{arch.components.join(' • ')}</p>
                          <p className="mt-0.5 text-[11px] text-[#DCE3EF]/70">{arch.purpose}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <MagneticButton
                      href={buildWhatsAppLink(blueprint.whatsappSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {data.labsUi.dna.discussWhatsapp}
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                    </MagneticButton>
                    {onOpenAssistantWithPrompt && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenAssistantWithPrompt(
                            lang === 'ar'
                              ? `أجريت للتو فحص Business DNA لنشاط (${blueprint.businessType}). لنتناقش حول المعمارية المقترحة.`
                              : `I just ran the Business DNA Scanner for my ${blueprint.businessType}. Let's discuss the recommended architecture.`,
                          )
                        }
                        className="rounded-full border border-[#DCE3EF]/20 px-4 py-2.5 text-xs font-medium text-[#DCE3EF] hover:border-[#246BCE] hover:text-white cursor-pointer"
                      >
                        {data.labsUi.dna.continueMascot}
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* IDEA 02 — LIVE SOLUTION BUILDER */}
      {activeTab === 'builder' && (
        <div className="luxury-panel rounded-2xl p-6 md:p-10">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <span className="font-mono text-xs tracking-[0.2em] text-[#246BCE] uppercase">
                  {data.labsUi.builder.eyebrow}
                </span>
                <h3 className="mt-2 font-display text-2xl md:text-3xl font-bold text-white">
                  {data.labsUi.builder.title}
                </h3>
                <p className="mt-2 text-sm text-[#DCE3EF]/80">{data.labsUi.builder.desc}</p>
              </div>

              <div className="space-y-2">
                {data.solutionModules.map((mod) => {
                  const active = selectedModules.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => toggleModule(mod.id)}
                      className={`w-full text-start rounded-xl px-4 py-3 transition flex items-center justify-between cursor-pointer ${
                        active
                          ? 'bg-[#246BCE]/20 border border-[#246BCE] text-white shadow-[0_0_20px_rgba(36,107,206,0.2)]'
                          : 'bg-[#080D19] border border-[#DCE3EF]/12 text-[#DCE3EF]/70 hover:border-[#DCE3EF]/35'
                      }`}
                    >
                      <div>
                        <p className="font-display text-sm font-semibold">{mod.label}</p>
                        <p className="text-xs opacity-75">{mod.description}</p>
                      </div>
                      <span
                        className={`h-5 w-5 rounded-md border flex items-center justify-center text-xs font-mono shrink-0 ${
                          active ? 'bg-[#246BCE] border-[#246BCE] text-white' : 'border-[#DCE3EF]/30'
                        }`}
                      >
                        {active ? '✓' : '+'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col">
              <div className="relative rounded-2xl border border-[#DCE3EF]/15 bg-[#080D19] overflow-hidden">
                <div className="absolute start-4 top-4 z-10 flex items-center gap-2 rounded-full bg-[#101A2D]/90 border border-[#DCE3EF]/15 px-3 py-1">
                  <span className="h-2 w-2 rounded-full bg-[#246BCE] animate-pulse" />
                  <span className="font-mono text-[10px] tracking-wider text-[#DCE3EF]">
                    {data.labsUi.builder.activeModules}: {selectedModules.length} / {data.solutionModules.length}
                  </span>
                </div>
                <LiveSolutionBuilder3D selectedIds={selectedModules} />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#DCE3EF]/12 bg-[#080D19]/80 p-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#246BCE]">
                    {data.labsUi.builder.assembledLabel}
                  </p>
                  <p className="text-sm text-[#DCE3EF] mt-0.5">
                    {activeModulesList.map((m) => m.label).join(' + ')}
                  </p>
                </div>
                <MagneticButton
                  href={buildWhatsAppLink(builderWhatsAppText)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {data.labsUi.builder.cta}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* IDEA 04 — PROJECT JOURNEY SIMULATOR */}
      {activeTab === 'journey' && (
        <div className="luxury-panel rounded-2xl p-6 md:p-10 space-y-8">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-[#246BCE] uppercase">
              {data.labsUi.journey.eyebrow}
            </span>
            <h3 className="mt-2 font-display text-2xl md:text-3xl font-bold text-white">
              {data.labsUi.journey.title}
            </h3>
            <p className="mt-2 text-sm text-[#DCE3EF]/80 max-w-2xl">{data.labsUi.journey.desc}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
            {data.processStages.map((stage, idx) => {
              const active = idx === activeStageIdx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageIdx(idx)}
                  className={`rounded-xl p-3 text-start transition cursor-pointer border ${
                    active
                      ? 'bg-[#246BCE] border-white/30 text-white shadow-[0_8px_24px_rgba(36,107,206,0.45)]'
                      : 'bg-[#080D19] border-[#DCE3EF]/12 text-[#DCE3EF]/75 hover:border-[#246BCE]/50 hover:text-white'
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-80 block">{stage.step}</span>
                  <span className="mt-1 block font-display text-xs font-semibold leading-snug">{stage.title}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#246BCE]/35 bg-[#080D19]/90 p-6 md:p-8 grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#246BCE]/15 border border-[#246BCE]/40 px-3 py-1 font-mono text-xs text-[#246BCE]">
                {data.labsUi.journey.stageOf} {activeStage.step} / 07
              </div>
              <h4 className="font-display text-2xl md:text-3xl font-bold text-white">{activeStage.title}</h4>
              <p className="text-sm text-[#DCE3EF]/85 leading-relaxed">{activeStage.summary}</p>
              <ul className="space-y-2 pt-2">
                {activeStage.activities.map((act) => (
                  <li key={act} className="flex items-start gap-2.5 text-sm text-[#DCE3EF]">
                    <CheckCircle2 className="h-4 w-4 text-[#246BCE] shrink-0 mt-0.5" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5 rounded-xl border border-[#DCE3EF]/12 bg-[#101A2D]/80 p-5 space-y-3">
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#246BCE] uppercase">
                {data.labsUi.journey.clientOutcome}
              </span>
              <p className="text-sm text-white leading-relaxed">{activeStage.clientOutcome}</p>
              <div className="pt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setActiveStageIdx((prev) => (prev + 1) % data.processStages.length)}
                  className="text-xs font-mono text-[#246BCE] hover:text-white transition cursor-pointer"
                >
                  {data.labsUi.journey.nextStage}
                </button>
                <span className="font-mono text-[10px] text-[#DCE3EF]/50">{data.labsUi.journey.noDeposit}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* IDEA 05 — SMART PROJECT BRIEF GENERATOR */}
      {activeTab === 'brief' && (
        <div className="luxury-panel rounded-2xl p-6 md:p-10 space-y-6">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-[#246BCE] uppercase">
              {data.labsUi.brief.eyebrow}
            </span>
            <h3 className="mt-2 font-display text-2xl md:text-3xl font-bold text-white">
              {data.labsUi.brief.title}
            </h3>
            <p className="mt-2 text-sm text-[#DCE3EF]/80 max-w-2xl">{data.labsUi.brief.desc}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {data.briefSamples.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => setIdeaInput(sample)}
                className="rounded-full border border-[#DCE3EF]/15 bg-[#080D19] px-3.5 py-1.5 text-xs text-[#DCE3EF]/80 hover:border-[#246BCE] hover:text-white transition cursor-pointer"
              >
                {data.labsUi.brief.trySample} “{sample.slice(0, 44)}...”
              </button>
            ))}
          </div>

          <div className="space-y-3">
            <textarea
              rows={4}
              value={ideaInput}
              onChange={(e) => setIdeaInput(e.target.value)}
              placeholder={data.labsUi.brief.placeholder}
              className="w-full rounded-xl border border-[#DCE3EF]/15 bg-[#080D19] p-4 text-sm text-white placeholder-[#DCE3EF]/40 focus:border-[#246BCE] focus:outline-none"
            />
            <div className="flex flex-wrap gap-3">
              <MagneticButton onClick={handleGenerateBrief}>
                <FileText className="h-4 w-4" />
                {data.labsUi.brief.cta}
              </MagneticButton>
            </div>
          </div>

          {generatedBrief && (
            <div className="rounded-2xl border border-[#246BCE]/45 bg-[#080D19]/95 p-6 md:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE3EF]/10 pb-4">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#246BCE] uppercase">
                    {data.labsUi.brief.outputEyebrow}
                  </span>
                  <h4 className="font-display text-xl font-bold text-white mt-1">
                    {data.labsUi.brief.outputTitle}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE3EF]/20 px-4 py-2 text-xs text-[#DCE3EF] hover:border-[#246BCE] hover:text-white cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {copiedBrief ? data.labsUi.brief.copied : data.labsUi.brief.copy}
                  </button>
                  <MagneticButton
                    href={buildWhatsAppLink(generatedBrief.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageSquare className="h-4 w-4" />
                    {data.labsUi.brief.sendWhatsapp}
                  </MagneticButton>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 text-sm">
                <div className="space-y-4">
                  <div>
                    <h5 className="font-mono text-xs uppercase tracking-wider text-[#246BCE] mb-1.5">
                      {data.labsUi.brief.overview}
                    </h5>
                    <p className="text-[#DCE3EF] leading-relaxed">{generatedBrief.projectOverview}</p>
                  </div>
                  <div>
                    <h5 className="font-mono text-xs uppercase tracking-wider text-[#246BCE] mb-1.5">
                      {data.labsUi.brief.objectives}
                    </h5>
                    <ul className="space-y-1.5 text-[#DCE3EF]/85">
                      {generatedBrief.businessObjectives.map((o) => (
                        <li key={o}>• {o}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-mono text-xs uppercase tracking-wider text-[#246BCE] mb-1.5">
                      {data.labsUi.brief.features}
                    </h5>
                    <ul className="space-y-1.5 text-[#DCE3EF]/85">
                      {generatedBrief.mainFeatures.map((f) => (
                        <li key={f}>• {f}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h5 className="font-mono text-xs uppercase tracking-wider text-[#246BCE] mb-1.5">
                      {data.labsUi.brief.modules}
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {generatedBrief.requiredModules.map((m) => (
                        <span
                          key={m}
                          className="rounded-lg border border-[#246BCE]/40 bg-[#101A2D] px-3 py-1.5 text-xs text-white"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h5 className="font-mono text-xs uppercase tracking-wider text-[#246BCE] mb-1.5">
                      {data.labsUi.brief.tech}
                    </h5>
                    <ul className="space-y-1 text-[#DCE3EF]/85">
                      {generatedBrief.suggestedTechnologies.map((t) => (
                        <li key={t}>• {t}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-mono text-xs uppercase tracking-wider text-[#246BCE] mb-1.5">
                      {data.labsUi.brief.questions}
                    </h5>
                    <ul className="space-y-1 text-[#DCE3EF]/75 text-xs">
                      {generatedBrief.importantQuestions.map((q) => (
                        <li key={q}>? {q}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
