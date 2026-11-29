import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Compass, MessageCircle, Sparkles } from 'lucide-react';
import { AssistantConsole, FloatingMascotLauncher } from './components/AssistantExperience';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero3DScene } from './components/Hero3DScene';
import { InstagramIcon } from './components/InstagramIcon';
import { InteractiveLabs } from './components/InteractiveLabs';
import { MagneticButton } from './components/MagneticButton';
import { Mascot3D } from './components/Mascot3D';
import { Navbar } from './components/Navbar';
import {
  AboutSection,
  ExpertiseSection,
  IndustriesSection,
  PoliciesSection,
  ProcessOverviewSection,
  ServicesSection,
} from './components/PageSections';
import { PixelLogoReveal } from './components/PixelLogoReveal';
import { ServiceModal } from './components/ServiceModal';
import { COMPANY_INFO } from './data/knowledgeBase';
import {
  buildWhatsAppLink,
  createInitialGreeting,
  loadVisitorMemory,
  saveVisitorMemory,
} from './engine/aiEngine';
import { useLanguage } from './i18n/LanguageContext';
import { getLocalizedData } from './i18n/translations';
import type { ChatMessage, MascotState, PageId, ServiceItem, VisitorMemory } from './types';

gsap.registerPlugin(ScrollTrigger);

const INTRO_SEEN_KEY = 'nubarmij_intro_seen_v1';

const VALID_PAGES: PageId[] = [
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

function getInitialPageFromHash(): PageId {
  const h = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(h) ? h : 'home';
}

export function App() {
  const { lang, isRtl } = useLanguage();
  const data = getLocalizedData(lang);

  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(INTRO_SEEN_KEY) !== 'true';
    } catch {
      return true;
    }
  });

  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPageFromHash);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [labInitialTab, setLabInitialTab] = useState<'dna' | 'builder' | 'journey' | 'brief'>('dna');

  const [memory, setMemory] = useState<VisitorMemory>(() => loadVisitorMemory());
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [mascotState, setMascotState] = useState<MascotState>('IDLE');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);
  const [attentionTip, setAttentionTip] = useState<string | null>(null);

  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const homeScrollRef = useRef<HTMLDivElement | null>(null);

  const displayedMessages = messages.length > 0 ? messages : [createInitialGreeting(memory, lang)];

  const navigate = (page: PageId) => {
    setCurrentPage(page);
    window.history.replaceState(null, '', page === 'home' ? '#home' : `#${page}`);
  };

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getInitialPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleIntroComplete = () => {
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
    setShowIntro(false);
    setMascotState('GREETING');
    window.setTimeout(() => setMascotState('IDLE'), 2600);
  };

  const handleReplayIntro = () => {
    setShowIntro(true);
  };

  useEffect(() => {
    if (showIntro || isDrawerOpen || currentPage === 'assistant') return;
    const timer = window.setTimeout(() => {
      setMascotState('ATTENTION');
      setAttentionTip(
        memory.businessType
          ? data.assistantUi.attentionWithBiz(memory.businessType)
          : data.assistantUi.attentionDefault,
      );
      window.setTimeout(() => setMascotState('IDLE'), 3500);
    }, 18000);
    return () => clearTimeout(timer);
  }, [showIntro, isDrawerOpen, currentPage, memory.businessType, data.assistantUi]);

  useEffect(() => {
    const el = spotlightRef.current;
    if (!el || window.innerWidth < 768) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onMove = (e: PointerEvent) => {
      el.style.background = `radial-gradient(620px circle at ${e.clientX}px ${e.clientY}px, rgba(36, 107, 206, 0.085), transparent 65%)`;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    if (currentPage !== 'home' || showIntro) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((section) => {
        gsap.from(section, {
          y: 34,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, homeScrollRef);

    return () => ctx.revert();
  }, [currentPage, showIntro]);

  const openAssistantWithPrompt = (prompt: string) => {
    setAttentionTip(null);
    setPendingPrompt(prompt);
    if (currentPage !== 'assistant') {
      setIsDrawerOpen(true);
    }
  };

  const handleUpdateMemory = (next: VisitorMemory) => {
    setMemory(next);
    saveVisitorMemory(next);
  };

  const heroWhatsAppMsg =
    lang === 'ar'
      ? 'أهلاً م. تميم / فريق نوبارمج، أود بدء مشروع برمجي جديد.'
      : 'Hello ENG. Tameem / NUBARMIJ Team, I would like to start a project.';

  return (
    <div className="relative min-h-screen bg-[#080D19] text-white grid-architectural">
      <div ref={spotlightRef} className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-300" />

      {showIntro && <PixelLogoReveal onComplete={handleIntroComplete} />}

      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        onOpenChat={() => {
          setMascotState('GREETING');
          setIsDrawerOpen(true);
        }}
      />

      <main className="relative z-20">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home"
              ref={homeScrollRef}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              {/* FULL-SCREEN CINEMATIC HERO */}
              <section className="relative flex min-h-[calc(100vh-70px)] items-center overflow-hidden border-b border-[#DCE3EF]/10">
                <Hero3DScene isRtl={isRtl} />

                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 ${
                    isRtl
                      ? 'bg-gradient-to-l from-[#080D19] via-[#080D19]/84 to-transparent'
                      : 'bg-gradient-to-r from-[#080D19] via-[#080D19]/84 to-transparent'
                  }`}
                />

                <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 w-full">
                  <div className="max-w-2xl space-y-7">
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      className="inline-flex items-center gap-2.5 rounded-full border border-[#246BCE]/50 bg-[#101A2D]/85 px-4 py-1.5 backdrop-blur-md"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#246BCE] animate-pulse" />
                      <span className="font-mono text-[11px] tracking-[0.14em] text-[#DCE3EF] uppercase">
                        {data.company.name} • {data.company.tagline}
                      </span>
                    </motion.div>

                    <motion.h1
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.75, delay: 0.2 }}
                      className="font-display text-4xl sm:text-5xl lg:text-[3.55rem] font-bold leading-[1.12] tracking-tight platinum-text"
                    >
                      {data.company.heroHeadline}
                    </motion.h1>

                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.75, delay: 0.32 }}
                      className="text-base sm:text-lg text-[#DCE3EF]/85 leading-relaxed max-w-xl"
                    >
                      {data.company.heroSupporting}
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.45 }}
                      className="flex flex-wrap items-center gap-4 pt-2"
                    >
                      <MagneticButton href={buildWhatsAppLink(heroWhatsAppMsg)} target="_blank" rel="noopener noreferrer">
                        {data.hero.primaryCta}
                        <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                      </MagneticButton>

                      <MagneticButton
                        variant="secondary"
                        onClick={() => {
                          document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        <Compass className="h-4 w-4 text-[#246BCE]" />
                        {data.hero.secondaryCta}
                      </MagneticButton>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.6 }}
                      className="pt-8 grid grid-cols-3 gap-4 border-t border-[#DCE3EF]/12 max-w-xl"
                    >
                      <div>
                        <p className="font-display text-lg font-bold text-white">{data.hero.pillar1Title}</p>
                        <p className="text-[11px] text-[#DCE3EF]/65">{data.hero.pillar1Desc}</p>
                      </div>
                      <div>
                        <p className="font-display text-lg font-bold text-white">{data.hero.pillar2Title}</p>
                        <p className="text-[11px] text-[#DCE3EF]/65">{data.hero.pillar2Desc}</p>
                      </div>
                      <div>
                        <p className="font-display text-lg font-bold text-white">{data.hero.pillar3Title}</p>
                        <p className="text-[11px] text-[#DCE3EF]/65">{data.hero.pillar3Desc}</p>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </section>

              <div className="gsap-reveal">
                <AboutSection onNavigate={navigate} />
              </div>

              <div className="gsap-reveal">
                <ServicesSection onSelectService={setSelectedService} />
              </div>

              <section className="gsap-reveal mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                <div className="mb-10 max-w-3xl">
                  <span className="font-mono text-xs tracking-[0.22em] text-[#246BCE] uppercase">
                    {data.labsUi.eyebrow}
                  </span>
                  <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-white">
                    {data.labsUi.heading}
                  </h2>
                  <p className="mt-3 text-sm md:text-base text-[#DCE3EF]/80">{data.labsUi.subtitle}</p>
                </div>
                <InteractiveLabs
                  memory={memory}
                  onUpdateMemory={handleUpdateMemory}
                  onOpenAssistantWithPrompt={openAssistantWithPrompt}
                  initialTab={labInitialTab}
                />
              </section>

              <div className="gsap-reveal">
                <ExpertiseSection />
              </div>

              <div className="gsap-reveal">
                <IndustriesSection
                  onDiscussIndustry={(ind) =>
                    openAssistantWithPrompt(
                      lang === 'ar'
                        ? `أدير عملاً في قطاع (${ind}). ما الحلول التي ترشحونها لي؟`
                        : `I run a business in the ${ind} sector. What solutions do you recommend?`,
                    )
                  }
                />
              </div>

              <div className="gsap-reveal">
                <PoliciesSection />
              </div>

              <div className="gsap-reveal">
                <ContactSection onOpenAssistant={() => setIsDrawerOpen(true)} />
              </div>
            </motion.div>
          )}

          {currentPage === 'about' && (
            <motion.div key="about" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <AboutSection onNavigate={navigate} />
              <ExpertiseSection />
            </motion.div>
          )}

          {currentPage === 'services' && (
            <motion.div key="services" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <ServicesSection onSelectService={setSelectedService} />
            </motion.div>
          )}

          {currentPage === 'industries' && (
            <motion.div key="industries" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <IndustriesSection
                onDiscussIndustry={(ind) =>
                  openAssistantWithPrompt(
                    lang === 'ar'
                      ? `أدير عملاً في قطاع (${ind}). ما الحلول التي ترشحونها لي؟`
                      : `I run a business in the ${ind} sector. What solutions do you recommend?`,
                  )
                }
              />
            </motion.div>
          )}

          {currentPage === 'expertise' && (
            <motion.div key="expertise" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <ExpertiseSection />
            </motion.div>
          )}

          {currentPage === 'process' && (
            <motion.div key="process" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <ProcessOverviewSection
                onOpenSimulator={() => {
                  setLabInitialTab('journey');
                  navigate('labs');
                }}
              />
              <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
                <InteractiveLabs
                  memory={memory}
                  onUpdateMemory={handleUpdateMemory}
                  onOpenAssistantWithPrompt={openAssistantWithPrompt}
                  initialTab="journey"
                />
              </section>
            </motion.div>
          )}

          {currentPage === 'policies' && (
            <motion.div key="policies" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <PoliciesSection />
            </motion.div>
          )}

          {currentPage === 'labs' && (
            <motion.div
              key="labs"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
            >
              <div className="mb-10 max-w-3xl">
                <span className="font-mono text-xs tracking-[0.22em] text-[#246BCE] uppercase">
                  {data.labsUi.studioEyebrow}
                </span>
                <h1 className="mt-3 font-display text-3xl md:text-5xl font-bold text-white">
                  {data.labsUi.studioHeading}
                </h1>
              </div>
              <InteractiveLabs
                memory={memory}
                onUpdateMemory={handleUpdateMemory}
                onOpenAssistantWithPrompt={openAssistantWithPrompt}
                initialTab={labInitialTab}
              />
            </motion.div>
          )}

          {currentPage === 'assistant' && (
            <motion.div
              key="assistant"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
            >
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4 luxury-panel rounded-3xl p-6 flex flex-col items-center text-center space-y-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#246BCE]/20 border border-[#246BCE]/50 px-3 py-1 font-mono text-[10px] uppercase text-[#DCE3EF]">
                    <Sparkles className="h-3 w-3 text-[#246BCE]" />
                    {data.assistantUi.pageBadge}
                  </span>
                  <Mascot3D state={mascotState} size={220} interactive />
                  <div>
                    <h1 className="font-display text-2xl font-bold text-white">{data.assistantUi.pageTitle}</h1>
                    <p className="mt-1 text-xs text-[#DCE3EF]/75 leading-relaxed">{data.assistantUi.pageDesc}</p>
                  </div>
                  <div className="w-full rounded-xl border border-[#DCE3EF]/12 bg-[#080D19] p-3.5 text-start text-xs space-y-1.5">
                    <p className="font-mono text-[10px] text-[#246BCE] uppercase">
                      {data.assistantUi.activeMemoryTitle}
                    </p>
                    <p className="text-[#DCE3EF]">
                      {data.assistantUi.businessTypeLabel}{' '}
                      <strong className="text-white">{memory.businessType || data.assistantUi.notSpecified}</strong>
                    </p>
                    <p className="text-[#DCE3EF]">
                      {data.assistantUi.challengesLabel}{' '}
                      <strong className="text-white">
                        {memory.challenges.length > 0 ? memory.challenges.join(', ') : data.assistantUi.recordHint}
                      </strong>
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <AssistantConsole
                    mode="page"
                    messages={displayedMessages}
                    setMessages={setMessages}
                    memory={memory}
                    setMemory={handleUpdateMemory}
                    mascotState={mascotState}
                    setMascotState={setMascotState}
                    pendingPrompt={pendingPrompt}
                    onConsumedPrompt={() => setPendingPrompt(null)}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {currentPage === 'contact' && (
            <motion.div key="contact" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <ContactSection onOpenAssistant={() => setIsDrawerOpen(true)} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} onReplayIntro={handleReplayIntro} />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onAskMascot={(svc) =>
          openAssistantWithPrompt(
            lang === 'ar'
              ? `أخبرني المزيد عن خدمة (${svc.title}) وكيف تناسب عملي.`
              : `Tell me more about ${svc.title} and how it fits my business.`,
          )
        }
      />

      <div className="fixed bottom-6 start-5 z-40 flex items-center gap-2.5">
        <a
          href={buildWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact NUBARMIJ on WhatsApp"
          className="inline-flex items-center gap-2 rounded-full border border-[#246BCE]/60 bg-[#101A2D]/95 px-4 py-3 text-xs font-semibold text-white shadow-[0_12px_34px_rgba(0,0,0,0.65)] backdrop-blur-md hover:bg-[#246BCE] transition"
        >
          <MessageCircle className="h-4 w-4 text-[#246BCE]" />
          <span className="hidden sm:inline">{data.assistantUi.whatsappBtn}</span>
        </a>

        <a
          href={COMPANY_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit NUBARMIJ Instagram"
          title="Instagram (@nubarmij)"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE3EF]/25 bg-[#101A2D]/95 text-[#DCE3EF] shadow-[0_12px_34px_rgba(0,0,0,0.65)] backdrop-blur-md hover:border-[#246BCE] hover:bg-[#246BCE] hover:text-white transition"
        >
          <InstagramIcon className="h-4 w-4" />
        </a>
      </div>

      {currentPage !== 'assistant' && (
        <FloatingMascotLauncher
          isOpen={isDrawerOpen}
          onToggle={() => {
            setAttentionTip(null);
            setMascotState('GREETING');
            setIsDrawerOpen(true);
          }}
          mascotState={mascotState}
          attentionMessage={attentionTip}
          onDismissAttention={() => setAttentionTip(null)}
        />
      )}

      {isDrawerOpen && currentPage !== 'assistant' && (
        <div className="fixed bottom-5 end-5 z-50">
          <AssistantConsole
            mode="drawer"
            messages={displayedMessages}
            setMessages={setMessages}
            memory={memory}
            setMemory={handleUpdateMemory}
            mascotState={mascotState}
            setMascotState={setMascotState}
            onClose={() => setIsDrawerOpen(false)}
            pendingPrompt={pendingPrompt}
            onConsumedPrompt={() => setPendingPrompt(null)}
          />
        </div>
      )}
    </div>
  );
}

export default App;
