import {
  COMPANY_INFO,
  EXPERTISE_PILLARS,
  INDUSTRIES,
  POLICIES,
  PROCESS_STAGES,
  SERVICES,
} from '../data/knowledgeBase';
import { SOLUTION_MODULES, type SolutionModuleOption } from '../data/solutionModules';
import type { IndustryItem, PageId, PolicyItem, ProcessStage, ServiceItem } from '../types';
import type { Lang } from './LanguageContext';

export interface LocalizedData {
  company: {
    name: string;
    shortName: string;
    subtitle: string;
    founder: string;
    founderRole: string;
    founderExperience: string;
    tagline: string;
    heroHeadline: string;
    heroSupporting: string;
  };
  nav: Record<PageId, string> & {
    askAi: string;
    startProject: string;
    whatsappShort: string;
  };
  hero: {
    primaryCta: string;
    secondaryCta: string;
    pillar1Title: string;
    pillar1Desc: string;
    pillar2Title: string;
    pillar2Desc: string;
    pillar3Title: string;
    pillar3Desc: string;
  };
  about: {
    eyebrow: string;
    body: string;
    founderLabel: string;
    philosophyLabel: string;
    philosophyTitle: string;
    philosophyDesc: string;
    exploreServices: string;
    readPolicies: string;
    badgeCaption: string;
  };
  servicesUi: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    inspect: string;
    viewCapabilities: string;
    modalServiceOf: string;
    coreCapabilities: string;
    keyDeliverables: string;
    askMascot: string;
    startWhatsapp: string;
  };
  expertiseUi: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    executiveLeadership: string;
    connectFounder: string;
  };
  industriesUi: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    consultCta: string;
  };
  policiesUi: {
    badge: string;
    heading: string;
    subtitle: string;
    importantNoteLabel: string;
  };
  processUi: {
    eyebrow: string;
    heading: string;
    openSimulator: string;
  };
  labsUi: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    studioEyebrow: string;
    studioHeading: string;
    tabs: {
      dna: string;
      builder: string;
      journey: string;
      brief: string;
    };
    dna: {
      eyebrow: string;
      title: string;
      desc: string;
      q1: string;
      q2: string;
      q3: string;
      q3Placeholder: string;
      q4: string;
      cta: string;
      emptyTitle: string;
      emptyDesc: string;
      resultEyebrow: string;
      memorySaved: string;
      recServices: string;
      recArch: string;
      discussWhatsapp: string;
      continueMascot: string;
    };
    builder: {
      eyebrow: string;
      title: string;
      desc: string;
      activeModules: string;
      assembledLabel: string;
      cta: string;
    };
    journey: {
      eyebrow: string;
      title: string;
      desc: string;
      stageOf: string;
      clientOutcome: string;
      nextStage: string;
      noDeposit: string;
    };
    brief: {
      eyebrow: string;
      title: string;
      desc: string;
      trySample: string;
      placeholder: string;
      cta: string;
      outputEyebrow: string;
      outputTitle: string;
      copy: string;
      copied: string;
      sendWhatsapp: string;
      overview: string;
      objectives: string;
      features: string;
      modules: string;
      tech: string;
      questions: string;
    };
  };
  assistantUi: {
    title: string;
    stateLabel: string;
    verifiedKb: string;
    whatsappBtn: string;
    sessionMemory: string;
    testStates: string;
    placeholder: string;
    officialChannels: string;
    whatsappNotice: string;
    openWhatsappNow: string;
    callLabel: string;
    pageBadge: string;
    pageTitle: string;
    pageDesc: string;
    activeMemoryTitle: string;
    businessTypeLabel: string;
    challengesLabel: string;
    notSpecified: string;
    recordHint: string;
    attentionDefault: string;
    attentionWithBiz: (biz: string) => string;
    tipLabel: string;
  };
  contactUi: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    clickToCall: string;
    officialEmail: string;
    instantWhatsapp: string;
    chatWhatsapp: string;
    instagramLabel: string;
    instagramCta: string;
    assuranceTitle: string;
    assuranceBody: string;
    consultAi: string;
    formEyebrow: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    serviceLabel: string;
    detailsLabel: string;
    detailsPlaceholder: string;
    openWhatsapp: string;
    sendEmail: string;
    preparedNotice: string;
  };
  footerUi: {
    desc: string;
    replayIntro: string;
    navTitle: string;
    contactTitle: string;
    founderLabel: string;
    phoneLabel: string;
    emailLabel: string;
    whatsappDirect: string;
    instagramDirect: string;
    rights: string;
  };
  introUi: {
    skip: string;
  };
  services: ServiceItem[];
  industries: IndustryItem[];
  expertisePillars: typeof EXPERTISE_PILLARS;
  processStages: ProcessStage[];
  policies: PolicyItem[];
  solutionModules: SolutionModuleOption[];
  dnaBusinessOptions: string[];
  dnaChallengeOptions: string[];
  dnaGoalOptions: string[];
  briefSamples: string[];
}

const EN_DATA: LocalizedData = {
  company: {
    name: COMPANY_INFO.name,
    shortName: COMPANY_INFO.shortName,
    subtitle: 'SOFTWARE SOLUTIONS',
    founder: COMPANY_INFO.founder,
    founderRole: COMPANY_INFO.founderRole,
    founderExperience: COMPANY_INFO.founderExperience,
    tagline: COMPANY_INFO.tagline,
    heroHeadline: COMPANY_INFO.heroHeadline,
    heroSupporting: COMPANY_INFO.heroSupporting,
  },
  nav: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    industries: 'Industries',
    expertise: 'Expertise',
    process: 'Process',
    policies: 'Policies',
    labs: 'Interactive Labs',
    assistant: 'AI Assistant',
    contact: 'Contact',
    askAi: 'Ask AI',
    startProject: 'START PROJECT',
    whatsappShort: 'WHATSAPP',
  },
  hero: {
    primaryCta: 'START YOUR PROJECT',
    secondaryCta: 'EXPLORE OUR SERVICES',
    pillar1Title: '0% Deposit',
    pillar1Desc: 'No advance deposit collected',
    pillar2Title: '1+ Week',
    pillar2Desc: 'Free testing after completion',
    pillar3Title: 'Lifetime',
    pillar3Desc: 'Service warranty & follow-up',
  },
  about: {
    eyebrow: `ABOUT NUBARMIJ • FOUNDED ${COMPANY_INFO.founded}`,
    body: `${COMPANY_INFO.name} was established in ${COMPANY_INFO.founded} with a clear mission: to bridge complex commercial reality and world-class software engineering. We replace fragmented spreadsheets and disconnected tools with cohesive, intelligent digital ecosystems.`,
    founderLabel: 'FOUNDER & CEO',
    philosophyLabel: 'BRAND PHILOSOPHY',
    philosophyTitle: 'Precision & Accountability',
    philosophyDesc: 'Zero advance deposit, free post-completion testing period, and lifetime service follow-up.',
    exploreServices: 'EXPLORE SERVICES',
    readPolicies: 'READ POLICIES & WARRANTY',
    badgeCaption: `Authentic Brand Identity • Est. ${COMPANY_INFO.founded}`,
  },
  servicesUi: {
    eyebrow: 'INTERACTIVE 3D SERVICE UNIVERSE',
    heading: 'Eight Capabilities. One Unified Engineering Standard.',
    subtitle: 'Select any service module below to inspect its 3D architectural concept, core capabilities, and deliverables.',
    inspect: 'Inspect →',
    viewCapabilities: 'View Capabilities & Deliverables',
    modalServiceOf: 'SERVICE',
    coreCapabilities: 'Core Capabilities',
    keyDeliverables: 'Key Deliverables',
    askMascot: 'Ask AI Mascot',
    startWhatsapp: 'START PROJECT VIA WHATSAPP',
  },
  expertiseUi: {
    eyebrow: 'OUR TEAM & TECHNICAL EXPERTISE',
    heading: 'Multidisciplinary Engineering Led by Commercial Insight.',
    subtitle: 'Every NUBARMIJ system emerges from synchronized collaboration across four specialized disciplines—ensuring design, frontend, backend, and business strategy operate as one.',
    executiveLeadership: 'EXECUTIVE LEADERSHIP',
    connectFounder: 'CONNECT WITH FOUNDER',
  },
  industriesUi: {
    eyebrow: 'INDUSTRIES WE SERVE',
    heading: 'Engineered for Real-World Commercial Sectors.',
    subtitle: 'Every visual identity below is an original geometric abstraction built exclusively for NUBARMIJ—never generic stock imagery or client screenshots.',
    consultCta: 'Consult AI Mascot for',
  },
  policiesUi: {
    badge: 'COMPANY POLICIES & LIFETIME WARRANTY',
    heading: "WE DON'T JUST DELIVER. WE STAND BEHIND OUR WORK.",
    subtitle: 'Transparent commercial terms built on engineering confidence, mutual commitment, and long-term accountability.',
    importantNoteLabel: 'Important Policy Condition',
  },
  processUi: {
    eyebrow: 'OUR ENGINEERING PROCESS',
    heading: 'From Idea to Lifetime Follow-Up.',
    openSimulator: 'OPEN INTERACTIVE JOURNEY SIMULATOR',
  },
  labsUi: {
    eyebrow: 'FIVE SIGNATURE INTERACTIVE EXPERIENCES',
    heading: 'Architect Your System Before We Build It.',
    subtitle: 'Scan your Business DNA, assemble your 3D system live, simulate our 7-stage delivery journey, and generate a structured brief ready for WhatsApp.',
    studioEyebrow: 'NUBARMIJ INTERACTIVE LABS',
    studioHeading: 'Interactive Solution Architecture Studio',
    tabs: {
      dna: '01 / Business DNA Scanner',
      builder: '02 / Live 3D Solution Builder',
      journey: '04 / Project Journey Simulator',
      brief: '05 / Smart Project Brief Generator',
    },
    dna: {
      eyebrow: 'IDEA 01 • INTERACTIVE DIAGNOSTIC',
      title: 'The Business DNA Scanner',
      desc: 'Share your operational profile and receive a tailored Business Technology Blueprint—automatically remembered by the NUBARMIJ AI Mascot for this session.',
      q1: '1. Business Type',
      q2: '2. Current Operational Challenges (Select one or more)',
      q3: '3. Existing Digital Tools',
      q3Placeholder: 'e.g., Excel, paper logs, legacy POS...',
      q4: '4. Primary Goal',
      cta: 'GENERATE TECHNOLOGY BLUEPRINT',
      emptyTitle: 'Ready to Scan Your Business DNA',
      emptyDesc: 'Configure your business profile and click Generate to synthesize a personalized 3-layer digital architecture blueprint.',
      resultEyebrow: 'PERSONALIZED BLUEPRINT',
      memorySaved: 'SAVED TO MASCOT MEMORY',
      recServices: 'Recommended NUBARMIJ Services',
      recArch: 'Suggested Digital Architecture',
      discussWhatsapp: 'DISCUSS BLUEPRINT ON WHATSAPP',
      continueMascot: 'Continue with AI Mascot',
    },
    builder: {
      eyebrow: 'IDEA 02 • REAL-TIME 3D ECOSYSTEM',
      title: 'Live Solution Builder',
      desc: 'Toggle the business capabilities you need and watch your unified NUBARMIJ system assemble in real time around a single intelligent core.',
      activeModules: 'ACTIVE MODULES',
      assembledLabel: 'YOUR ASSEMBLED SYSTEM',
      cta: 'BUILD THIS SYSTEM',
    },
    journey: {
      eyebrow: 'IDEA 04 • TRANSPARENT EXECUTION',
      title: 'Your Project Journey Simulator',
      desc: 'Explore every stage of how NUBARMIJ transforms your business idea into a finished digital product—from Discovery through Lifetime Service Follow-up.',
      stageOf: 'STAGE',
      clientOutcome: 'CLIENT OUTCOME',
      nextStage: 'NEXT STAGE →',
      noDeposit: 'NO ADVANCE DEPOSIT',
    },
    brief: {
      eyebrow: 'IDEA 05 • STRUCTURED INTAKE ENGINE',
      title: 'The Smart Project Brief Generator',
      desc: 'Describe your business idea in ordinary language. NUBARMIJ structures it into an executive-ready project brief you can send directly via WhatsApp.',
      trySample: 'Try sample:',
      placeholder: 'Describe your business, daily bottlenecks, what you want to build, and your main goals...',
      cta: 'GENERATE PROJECT BRIEF',
      outputEyebrow: 'NUBARMIJ STRUCTURED BRIEF',
      outputTitle: 'Project Architecture Overview',
      copy: 'Copy Brief',
      copied: 'Copied!',
      sendWhatsapp: 'SEND VIA WHATSAPP',
      overview: 'Project Overview',
      objectives: 'Business Objectives',
      features: 'Main Features',
      modules: 'Required Modules',
      tech: 'Suggested Technologies',
      questions: 'Discovery Questions',
    },
  },
  assistantUi: {
    title: 'NUBARMIJ AI Representative',
    stateLabel: 'STATE',
    verifiedKb: 'VERIFIED KB',
    whatsappBtn: 'WhatsApp',
    sessionMemory: 'Session Memory:',
    testStates: 'Test Mascot States:',
    placeholder: 'Ask about services, ERP, policies, or your business...',
    officialChannels: 'OFFICIAL CONTACT CHANNELS',
    whatsappNotice: 'Clicking below opens WhatsApp with a prepared project summary (messages are never sent automatically).',
    openWhatsappNow: 'Open WhatsApp Now',
    callLabel: 'Call',
    pageBadge: 'LIVING 3D REPRESENTATIVE',
    pageTitle: 'NUBARMIJ AI Mascot',
    pageDesc: 'Real-time interactive Three.js avatar with 9 expressive states, verified company knowledge, and session memory.',
    activeMemoryTitle: 'ACTIVE SESSION MEMORY (IDEA 03)',
    businessTypeLabel: 'Business Type:',
    challengesLabel: 'Challenges:',
    notSpecified: 'Not specified yet',
    recordHint: 'Tell the assistant to record',
    attentionDefault: 'Need help choosing between an ERP, Custom System, or Website? Ask me!',
    attentionWithBiz: (biz) => `Ready to continue tailoring systems for your ${biz}?`,
    tipLabel: 'NUBARMIJ AI Mascot',
  },
  contactUi: {
    eyebrow: 'DIRECT EXECUTIVE ACCESS',
    heading: 'Start Your Business Relationship with NUBARMIJ.',
    subtitle: `Reach ${COMPANY_INFO.founder} directly by phone, email, or WhatsApp—or prepare your project brief right here with zero advance deposit required to begin.`,
    clickToCall: 'CLICK TO CALL',
    officialEmail: 'OFFICIAL EMAIL',
    instantWhatsapp: 'INSTANT WHATSAPP',
    chatWhatsapp: 'Chat on WhatsApp →',
    instagramLabel: 'OFFICIAL INSTAGRAM',
    instagramCta: 'Follow @nubarmij →',
    assuranceTitle: 'NUBARMIJ ASSURANCE',
    assuranceBody: 'No advance deposit collected • 1+ week free testing period after completion • Lifetime Service Warranty with ongoing follow-up.',
    consultAi: 'Or consult the NUBARMIJ AI Representative first →',
    formEyebrow: 'START YOUR PROJECT',
    formTitle: 'Prepare Your Project Inquiry',
    formSubtitle: 'Complete the fields below to open a structured inquiry directly in WhatsApp or your email client.',
    nameLabel: 'Your Name',
    namePlaceholder: 'Your full name',
    companyLabel: 'Company / Business Sector',
    companyPlaceholder: 'e.g., Pharmacy, Trading, Clinic...',
    serviceLabel: 'Primary Service Needed',
    detailsLabel: 'Business Challenge or Vision',
    detailsPlaceholder: 'Tell us about your operations, workflows, or goals...',
    openWhatsapp: 'OPEN IN WHATSAPP',
    sendEmail: 'SEND VIA EMAIL',
    preparedNotice: 'WhatsApp was opened in a new tab with your prepared project message. Review and press send inside WhatsApp whenever ready.',
  },
  footerUi: {
    desc: `Founded in ${COMPANY_INFO.founded} by ${COMPANY_INFO.founder}. Engineering customized business systems, ERP platforms, web & mobile applications, and intelligent digital experiences.`,
    replayIntro: 'Replay Pixel Logo Reveal',
    navTitle: 'Navigation',
    contactTitle: 'Official Contact',
    founderLabel: 'Founder & CEO',
    phoneLabel: 'Phone:',
    emailLabel: 'Email:',
    whatsappDirect: 'WhatsApp Direct →',
    instagramDirect: 'Instagram (@nubarmij) →',
    rights: `© ${new Date().getFullYear()} ${COMPANY_INFO.name}. All rights reserved.`,
  },
  introUi: {
    skip: 'SKIP INTRO →',
  },
  services: SERVICES,
  industries: INDUSTRIES,
  expertisePillars: EXPERTISE_PILLARS,
  processStages: PROCESS_STAGES,
  policies: POLICIES,
  solutionModules: SOLUTION_MODULES,
  dnaBusinessOptions: [
    'Import & Export Company',
    'Restaurant',
    'Pharmacy',
    'Medical Clinic',
    'Manufacturing Company',
    'Trading Business',
    'Food & Agriculture',
    'Corporate / Other Sector',
  ],
  dnaChallengeOptions: [
    'Manual workflows & disconnected spreadsheets',
    'Inventory & stock tracking accuracy',
    'Multi-branch coordination & scaling bottlenecks',
    'Customer management, orders & lead conversion',
    'Digital brand presence & executive credibility',
    'Workflow automation & real-time executive reporting',
  ],
  dnaGoalOptions: [
    'Unify operations into one central system',
    'Automate repetitive daily workflows',
    'Launch an authoritative web & mobile presence',
    'Gain real-time financial & inventory visibility',
  ],
  briefSamples: [
    'We run 3 pharmacy branches and need batch expiry alerts, POS, and supplier ERP.',
    'Import & export trading company looking for shipment tracking, multi-currency invoices, and a flagship corporate website.',
    'Medical clinic needing online patient booking, doctor schedules, and automated WhatsApp reminders.',
  ],
};

const AR_DATA: LocalizedData = {
  company: {
    name: 'نبرمج للحلول البرمجية (NUBARMIJ)',
    shortName: 'NUBARMIJ | نبرمج',
    subtitle: 'للحلول البرمجية',
    founder: 'م. تميم حماد (ENG. Tameem Hammad)',
    founderRole: 'المؤسس والرئيس التنفيذي',
    founderExperience: 'أكثر من 5 سنوات من الخبرة في مجال الأعمال وصناعة البرمجيات.',
    tagline: 'أعمالك في نظام واحد قوي.',
    heroHeadline: 'نهندس حلولاً رقمية تدفع أعمالك نحو المستقبل.',
    heroSupporting:
      'من أنظمة الأعمال المخصصة إلى التجارب الرقمية الذكية، نحول احتياجات الأعمال المعقدة إلى تكنولوجيا قوية وموثوقة.',
  },
  nav: {
    home: 'الرئيسية',
    about: 'عن نبرمج',
    services: 'الخدمات',
    industries: 'القطاعات',
    expertise: 'الخبرات والفريق',
    process: 'منهجية العمل',
    policies: 'السياسات والضمان',
    labs: 'المختبر التفاعلي',
    assistant: 'المساعد الذكي',
    contact: 'تواصل معنا',
    askAi: 'اسأل المساعد',
    startProject: 'ابدأ مشروعك',
    whatsappShort: 'واتساب',
  },
  hero: {
    primaryCta: 'ابدأ مشروعك الآن',
    secondaryCta: 'استكشف خدماتنا',
    pillar1Title: '0% مقدم',
    pillar1Desc: 'لا يتم تحصيل أي دفعة مقدمة',
    pillar2Title: 'أسبوع+ مجاناً',
    pillar2Desc: 'فترة تجربة واختبار بعد التسليم',
    pillar3Title: 'ضمان مدى الحياة',
    pillar3Desc: 'ضمان خدمة ومتابعة مستمرة',
  },
  about: {
    eyebrow: 'عن شركة نبرمج • تأسست عام 2025',
    body: 'تأسست شركة نبرمج للحلول البرمجية (NUBARMIJ) عام 2025 برؤية واضحة: سد الفجوة بين متطلبات العمل الواقعية والهندسة البرمجية المتقدمة. نستبدل الجداول المتفرقة والأدوات غير المترابطة بمنظومات رقمية موحدة وذكية.',
    founderLabel: 'المؤسس والرئيس التنفيذي',
    philosophyLabel: 'فلسفة العمل',
    philosophyTitle: 'الدقة والالتزام الكامل',
    philosophyDesc: 'بدون مقدم مالي، مع فترة اختبار مجانية بعد اكتمال المشروع، وضمان خدمة مدى الحياة.',
    exploreServices: 'استكشف الخدمات',
    readPolicies: 'اطلع على السياسات والضمان',
    badgeCaption: 'الهوية الرسمية لشركة نبرمج • تأسست 2025',
  },
  servicesUi: {
    eyebrow: 'منظومة الخدمات ثلاثية الأبعاد',
    heading: 'ثماني قدرات هندسية. بمعيار جودة واحد.',
    subtitle: 'اضغط على أي خدمة لاستعراض المفهوم البصري ثلاثي الأبعاد، والقدرات التقنية، ومخرجات المشروع.',
    inspect: 'استعراض ←',
    viewCapabilities: 'عرض التفاصيل والمخرجات',
    modalServiceOf: 'الخدمة',
    coreCapabilities: 'القدرات الأساسية',
    keyDeliverables: 'المخرجات الرئيسية',
    askMascot: 'اسأل الروبوت الذكي',
    startWhatsapp: 'ابدأ المشروع عبر واتساب',
  },
  expertiseUi: {
    eyebrow: 'فريق العمل والخبرة التقنية',
    heading: 'هندسة برمجية متكاملة بقيادة رؤية تجارية.',
    subtitle: 'كل نظام في نبرمج يُبنى عبر تناغم كامل بين أربعة تخصصات أساسية—لضمان تكامل التصميم، الواجهات، الأنظمة الخلفية، وأهداف العمل.',
    executiveLeadership: 'القيادة التنفيذية',
    connectFounder: 'تواصل مع المؤسس مباشرة',
  },
  industriesUi: {
    eyebrow: 'القطاعات التي نخدمها',
    heading: 'أنظمة مصممة لمتطلبات القطاعات التجارية الحقيقية.',
    subtitle: 'جميع العناصر البصرية هنا مصممة هندسيًا خصيصًا لهوية نبرمج بدون استخدام صور عملاء أو قوالب جاهزة.',
    consultCta: 'استشر المساعد الذكي لقطاع',
  },
  policiesUi: {
    badge: 'سياسات الشركة وضمان مدى الحياة',
    heading: 'نحن لا نسلم المشروع فحسب. بل نضمن عملنا بالكامل.',
    subtitle: 'سياسات واضحة وشفافة تعكس ثقتنا الهندسية والتزامنا الكامل تجاه عملائنا.',
    importantNoteLabel: 'شرط أساسي في السياسة',
  },
  processUi: {
    eyebrow: 'منهجية التنفيذ الهندسية',
    heading: 'من الفكرة إلى المتابعة المستمرة مدى الحياة.',
    openSimulator: 'افتح محاكي رحلة المشروع التفاعلي',
  },
  labsUi: {
    eyebrow: 'خمس تجارب تفاعلية حصرية',
    heading: 'صمم معمارية نظامك قبل أن نبدأ التنفيذ.',
    subtitle: 'حلل الحمض النووي لأعمالك، ركّب نظامك ثلاثي الأبعاد مباشرة، استكشف مراحل التنفيذ السبع، وأنشئ ملخص مشروع احترافي جاهز للإرسال عبر واتساب.',
    studioEyebrow: 'مختبرات نبرمج التفاعلية',
    studioHeading: 'استوديو هندسة الحلول التفاعلي',
    tabs: {
      dna: '01 / فحص DNA الأعمال',
      builder: '02 / بناء النظام 3D مباشرة',
      journey: '04 / محاكي رحلة المشروع',
      brief: '05 / مولد ملخص المشروع الذكي',
    },
    dna: {
      eyebrow: 'التجربة 01 • التشخيص التفاعلي',
      title: 'ماسح الحمض النووي للأعمال (Business DNA)',
      desc: 'أدخل طبيعة عملك والتحديات الحالية لتحصل على مخطط تقني مخصص يتم حفظه تلقائيًا في ذاكرة الروبوت الذكي طوال جلستك.',
      q1: '1. نوع النشاط التجاري',
      q2: '2. التحديات التشغيلية الحالية (اختر واحداً أو أكثر)',
      q3: '3. الأدوات الرقمية الحالية',
      q3Placeholder: 'مثال: إكسل، دفاتر ورقية، نظام كاشير قديم...',
      q4: '4. الهدف الرئيسي',
      cta: 'توليد المخطط التكنولوجي',
      emptyTitle: 'جاهز لتحليل بصمة أعمالك التقنية',
      emptyDesc: 'حدد بيانات نشاطك واضغط على توليد المخطط للحصول على بنية تقنية مكونة من 3 طبقات.',
      resultEyebrow: 'المخطط التقني المخصص',
      memorySaved: 'تم الحفظ في ذاكرة المساعد',
      recServices: 'الخدمات المرشحة من نبرمج',
      recArch: 'المعمارية الرقمية المقترحة',
      discussWhatsapp: 'ناقش المخطط عبر واتساب',
      continueMascot: 'أكمل المحادثة مع المساعد الذكي',
    },
    builder: {
      eyebrow: 'التجربة 02 • نظام ثلاثي الأبعاد حي',
      title: 'مُنشئ الحلول المباشر (Live Solution Builder)',
      desc: 'فعّل الوحدات التي يحتاجها عملك وشاهد منظومة نبرمج تتجمع حول نواة ذكية واحدة في الوقت الفعلي.',
      activeModules: 'الوحدات المفعلة',
      assembledLabel: 'النظام المُركب الخاص بك',
      cta: 'اطلب بناء هذا النظام',
    },
    journey: {
      eyebrow: 'التجربة 04 • شفافية التنفيذ',
      title: 'محاكي رحلة المشروع',
      desc: 'تصفح كل مرحلة من المراحل السبع التي تحول فكرتك إلى منتج رقمي متكامل حتى المتابعة المستمرة مدى الحياة.',
      stageOf: 'المرحلة',
      clientOutcome: 'ما تحصل عليه في هذه المرحلة',
      nextStage: 'المرحلة التالية ←',
      noDeposit: 'بدون دفعة مقدمة',
    },
    brief: {
      eyebrow: 'التجربة 05 • محرك صياغة المشاريع',
      title: 'مولد ملخص المشروع الذكي',
      desc: 'اشرح فكرة مشروعك بكلماتك البسيطة، وسيقوم النظام بتحويلها إلى وثيقة مشروع منظمة جاهزة للإرسال عبر واتساب.',
      trySample: 'جرب مثالاً:',
      placeholder: 'صف نشاطك التجاري، المشكلات اليومية، وما الذي تريد بناءه وأهم أهدافك...',
      cta: 'إنشاء ملخص المشروع',
      outputEyebrow: 'ملخص المشروع المهيكل من نبرمج',
      outputTitle: 'نظرة عامة على معمارية المشروع',
      copy: 'نسخ الملخص',
      copied: 'تم النسخ!',
      sendWhatsapp: 'إرسال عبر واتساب',
      overview: 'نظرة عامة',
      objectives: 'أهداف العمل',
      features: 'المميزات الرئيسية',
      modules: 'الوحدات المطلوبة',
      tech: 'التقنيات المقترحة',
      questions: 'أسئلة استكشافية مهمة',
    },
  },
  assistantUi: {
    title: 'الممثل الذكي لشركة نبرمج',
    stateLabel: 'الحالة',
    verifiedKb: 'قاعدة معرفة موثقة',
    whatsappBtn: 'واتساب',
    sessionMemory: 'ذاكرة الجلسة:',
    testStates: 'جرب حالات الروبوت:',
    placeholder: 'اسأل عن الخدمات، أنظمة ERP، السياسات، أو اشرح نشاطك...',
    officialChannels: 'قنوات التواصل الرسمية',
    whatsappNotice: 'الضغط على الزر يفتح تطبيق واتساب برسالة مجهزة لتراجعها وترسلها بنفسك (لا يتم إرسال أي رسالة تلقائياً).',
    openWhatsappNow: 'فتح واتساب الآن',
    callLabel: 'اتصال',
    pageBadge: 'ممثل رقمي ثلاثي الأبعاد',
    pageTitle: 'روبوت نبرمج الذكي',
    pageDesc: 'أفاتار تفاعلي ثلاثي الأبعاد بـ 9 تعبيرات حية، مرتبط بقاعدة المعرفة الموثقة وذاكرة الجلسة.',
    activeMemoryTitle: 'ذاكرة الجلسة النشطة (IDEA 03)',
    businessTypeLabel: 'نوع النشاط:',
    challengesLabel: 'التحديات:',
    notSpecified: 'لم يُحدد بعد',
    recordHint: 'أخبر المساعد ليحفظها',
    attentionDefault: 'هل تحتاج مساعدة في الاختيار بين ERP أو نظام مخصص أو موقع؟ اسألني!',
    attentionWithBiz: (biz) => `هل نكمل تخصيص الحلول لنشاطك (${biz})؟`,
    tipLabel: 'روبوت نبرمج الذكي',
  },
  contactUi: {
    eyebrow: 'تواصل تنفيذي مباشر',
    heading: 'ابدأ شراكتك التقنية مع نبرمج.',
    subtitle: 'تواصل مباشرة مع م. تميم حماد عبر الهاتف أو البريد الإلكتروني أو واتساب، أو جهّز ملخص مشروعك الآن بدون أي مقدم مالي.',
    clickToCall: 'اتصال هاتفي مباشر',
    officialEmail: 'البريد الإلكتروني الرسمي',
    instantWhatsapp: 'تواصل فوري عبر واتساب',
    chatWhatsapp: 'محادثة واتساب ←',
    instagramLabel: 'الحساب الرسمي على إنستغرام',
    instagramCta: 'تابع @nubarmij ←',
    assuranceTitle: 'ضمان نبرمج',
    assuranceBody: 'بدون مقدم مالي • فترة اختبار مجانية أسبوع أو أكثر بعد الاكتمال • ضمان خدمة مدى الحياة مع متابعة مستمرة.',
    consultAi: 'أو استشر الممثل الذكي لنبرمج أولاً ←',
    formEyebrow: 'ابدأ مشروعك',
    formTitle: 'جهّز طلب مشروعك',
    formSubtitle: 'املأ البيانات التالية لفتح رسالة منظمة مباشرة في واتساب أو البريد الإلكتروني.',
    nameLabel: 'الاسم الكامل',
    namePlaceholder: 'اكتب اسمك',
    companyLabel: 'الشركة / القطاع التجاري',
    companyPlaceholder: 'مثال: صيدلية، شركة تجارة، عيادة...',
    serviceLabel: 'الخدمة المطلوبة',
    detailsLabel: 'تحديات العمل أو فكرة المشروع',
    detailsPlaceholder: 'حدثنا عن طبيعة العمل أو النظام المطلوب...',
    openWhatsapp: 'إرسال عبر واتساب',
    sendEmail: 'إرسال عبر البريد',
    preparedNotice: 'تم فتح واتساب في نافذة جديدة بالرسالة المجهزة. يمكنك مراجعتها وإرسالها متى شئت.',
  },
  footerUi: {
    desc: 'تأسست عام 2025 على يد م. تميم حماد. نهندس أنظمة الأعمال المخصصة، حلول ERP، تطبيقات الويب والموبايل، والتجارب الرقمية الذكية.',
    replayIntro: 'إعادة عرض مقدمة اللوجو التفاعلية',
    navTitle: 'التنقل السريع',
    contactTitle: 'بيانات التواصل الرسمية',
    founderLabel: 'المؤسس والرئيس التنفيذي',
    phoneLabel: 'الهاتف:',
    emailLabel: 'البريد:',
    whatsappDirect: 'واتساب مباشر ←',
    instagramDirect: 'إنستغرام (@nubarmij) ←',
    rights: `© ${new Date().getFullYear()} شركة نبرمج للحلول البرمجية (NUBARMIJ). جميع الحقوق محفوظة.`,
  },
  introUi: {
    skip: 'تخطي المقدمة ←',
  },
  services: [
    {
      ...SERVICES[0],
      title: 'أنظمة الأعمال المخصصة',
      shortTitle: 'أنظمة مخصصة',
      tagline: 'نواة تشغيلية مصممة خصيصاً حول دورة عملك الدقيقة.',
      visualConcept: 'معمارية رقمية معيارية تتجمع تلقائياً في منظومة أعمال متكاملة.',
      description: 'نهندس أنظمة برمجية مبنية خصيصاً لتطابق طريقة عمل شركتك الفعلية—لتوحيد العمليات، الاعتمادات، الصلاحيات، والتقارير في نظام واحد متماسك.',
      capabilities: [
        'أتمتة دورات العمل المخصصة وصلاحيات المستخدمين الدقيقة',
        'ربط المخزون والمشتريات والفواتير والفروع لحظياً',
        'لوحات تحكم تنفيذية وتقارير وسجلات تدقيق فورية',
        'تصميم معياري قابل للتوسع المستقبلي بسهولة',
      ],
      deliverables: [
        'تحليل المتطلبات وهندسة العمليات',
        'نظام تشغيل ويب/سحابي مخصص بالكامل',
        'نظام صلاحيات وتقارير متقدم',
        'فترة اختبار مجانية (أسبوع+) ومتابعة مدى الحياة',
      ],
      idealFor: ['الشركات التجارية', 'شركات الاستيراد والتصدير', 'الشركات متعددة الفروع'],
    },
    {
      ...SERVICES[1],
      title: 'ملفات تعريف الشركات (Portfolios)',
      shortTitle: 'بورتفوليو الشركات',
      tagline: 'حضور رقمي رفيع المستوى يعكس قوة ومكانة علامتك التجارية.',
      visualConcept: 'لوحات عرض رقمية عائمة تشكل هيكلاً فاخراً لهوية الشركة.',
      description: 'مواقع تعريفية احترافية للكيانات التجارية مصممة لترسيخ الثقة التنفيذية—تجمع بين الإخراج البصري الفاخر وسرد الهوية وتحويل الزوار إلى عملاء.',
      capabilities: [
        'إخراج بصري فاخر مخصص بالكامل لهوية الشركة',
        'عروض تفاعلية ثلاثية الأبعاد وحركية احترافية',
        'أداء فائق التجاوب ومهيأ لمحركات البحث (SEO)',
        'ربط مباشر مع واتساب وقنوات التواصل التنفيذية',
      ],
      deliverables: [
        'تصميم UI/UX مخصص لهوية العلامة',
        'موقع تعريفي تفاعلي متجاوب',
        'تهيئة SEO وتحسين سرعة التحميل',
        'حركات انتقال مدروسة وسلسة',
      ],
      idealFor: ['العلامات التجارية الكبرى', 'الشركات الهندسية والصناعية', 'مقدمي الخدمات'],
    },
    {
      ...SERVICES[2],
      title: 'تطوير المواقع الإلكترونية',
      shortTitle: 'تطوير المواقع',
      tagline: 'مواقع إلكترونية هندسية مبنية للسرعة والوضوح والنمو.',
      visualConcept: 'واجهة متصفح ثلاثية الأبعاد تنبثق من عناصر هندسية مضيئة.',
      description: 'مواقع نظيفة وسريعة وموجهة لتحقيق الأهداف التجارية، مبنية من الصفر بعيداً عن القوالب المكررة—بأعلى معايير السرعة وسهولة الاستخدام.',
      capabilities: [
        'بنية برمجية حديثة وأسس SEO احترافية',
        'توافق تام مع الهواتف والأجهزة اللوحية والشاشات الكبيرة',
        'مستكشفات خدمات تفاعلية ونماذج تواصل ذكية',
        'أنظمة ألوان متباينة وفخمة متوافقة مع الهوية',
      ],
      deliverables: [
        'موقع متعدد الصفحات أو تعريفي متكامل',
        'تكامل مباشر مع واتساب ونماذج الطلب',
        'اختبار شامل عبر المتصفحات وتحسين السرعة',
        'متابعة خدمة مستمرة مدى الحياة',
      ],
      idealFor: ['العيادات الطبية', 'المطاعم', 'الشركات النامية'],
    },
    {
      ...SERVICES[3],
      title: 'تطبيقات الويب التفاعلية',
      shortTitle: 'تطبيقات الويب',
      tagline: 'تطبيقات سحابية تفاعلية تدير فرق العمل والعملاء في الوقت الفعلي.',
      visualConcept: 'مكونات تطبيقية تفاعلية تتصل لتشكّل بيئة عمل رقمية حية.',
      description: 'تطبيقات ويب متقدمة تعمل عبر المتصفح لتوفير بوابات عملاء، أنظمة حجز، منصات SaaS، ولوحات تشغيل لحظية عالية الاعتمادية.',
      capabilities: [
        'بوابات عملاء ومنصات SaaS ومساحات عمل داخلية',
        'نماذج معقدة وجداول بيانات وفلاتر لحظية',
        'مصادقة آمنة وإدارة صلاحيات وتكامل APIs',
        'أداء سلس على أجهزة الكمبيوتر والتابلت',
      ],
      deliverables: [
        'تطبيق ويب تفاعلي ببنية مكونات قابلة للتوسع',
        'تصميم واجهات برمجية وقواعد بيانات محكمة',
        'دورة اختبار وتحقق جودة شاملة',
        'ضمان ومتابعة ما بعد التسليم',
      ],
      idealFor: ['مشاريع SaaS', 'البوابات الطبية والخدمية', 'فرق التشغيل'],
    },
    {
      ...SERVICES[4],
      title: 'أنظمة تخطيط موارد المؤسسات (ERP)',
      shortTitle: 'أنظمة ERP',
      tagline: 'كامل مؤسستك متزامنة حول نواة ذكية واحدة.',
      visualConcept: 'وحدات أعمال متعددة تدور وتتصل حول نواة مركزية ذكية.',
      description: 'أنظمة ERP موحدة تربط المالية والمخزون والمشتريات والمبيعات والموارد البشرية وتعدد المستودعات—للقضاء على الملفات المتفرقة والأخطاء اليدوية.',
      capabilities: [
        'إدارة مالية ومحاسبية مركزية ومتابعة التدفقات النقدية',
        'إدارة متعددة المستودعات والدفعات وتواريخ الصلاحية',
        'إدارة المبيعات ونقاط البيع والمشتريات وسلاسل الاعتماد',
        'مؤشرات أداء تنفيذية لحظية وتنبيهات ذكية',
      ],
      deliverables: [
        'تخطيط العمليات التجارية وبناء مخطط الـ ERP',
        'وحدات ERP متكاملة ومفصلة لقطاعك',
        'هيكلة البيانات وحزمة التقارير الإدارية',
        'فترة اختبار مجانية بعد الاكتمال (أسبوع فأكثر)',
      ],
      idealFor: ['المصانع', 'الصيدليات', 'الاستيراد والتصدير', 'التجارة'],
    },
    {
      ...SERVICES[5],
      title: 'الذكاء الاصطناعي وأتمتة الأعمال',
      shortTitle: 'الذكاء والأتمتة',
      tagline: 'سير عمل ذكي يقضي على المهام اليدوية المتكررة.',
      visualConcept: 'شبكة ذكية من العقد المترابطة ومسارات العمل المؤتمتة.',
      description: 'مساعدون أذكياء ومسارات أتمتة عملية تؤهل استفسارات العملاء، وتلخص التقارير، وتوجه الموافقات، وتوفر وقت فريقك بوضوح تام.',
      capabilities: [
        'مساعدو محادثة ذكيون مبنيون على معرفة الشركة الموثقة',
        'تأهيل العملاء تلقائياً وتنظيم بيانات المشاريع',
        'معالجة المستندات والتنبيهات التشغيلية الفورية',
        'إشراف بشري واضح وتحويل سلس للتواصل المباشر',
      ],
      deliverables: [
        'خريطة فرص الأتمتة داخل الشركة',
        'تطوير ودمج المساعد الذكي أو مسار الأتمتة',
        'ضوابط أمان ومنع المعلومات غير المؤكدة',
        'تقييم شامل ومتابعة دعم مدى الحياة',
      ],
      idealFor: ['العمليات ذات التواصل الكثيف', 'التجارة واللوجستيات', 'العيادات والشركات'],
    },
    {
      ...SERVICES[6],
      title: 'تطبيقات الهواتف الذكية',
      shortTitle: 'تطبيقات الموبايل',
      tagline: 'تجارب هاتفية سلسة تضع أعمالك في متناول اليد.',
      visualConcept: 'نماذج هواتف ذكية أنيقة عائمة بعناصر واجهة تفاعلية.',
      description: 'تطبيقات موبايل عملية وأنيقة للعملاء، ومندوبي المبيعات الميدانيين، وفرق التوصيل، والمديرين التنفيذيين—متزامنة لحظياً مع نظامك المركزي.',
      capabilities: [
        'تطبيقات طلبات وحجوزات وولاء للعملاء',
        'تطبيقات فرق الميدان وجرد المخزون وتتبع التوصيل',
        'لوحات متابعة تنفيذية وإشعارات فورية للمديرين',
        'هوية بصرية متناسقة وتجربة استخدام سريعة',
      ],
      deliverables: [
        'نماذج وتصميم واجهات الموبايل وتدفقاتها',
        'بناء تطبيق الموبايل الجاهز للإنتاج',
        'مزامنة تامة مع النظام المركزي',
        'فترة اختبار موجهة وضمان مدى الحياة',
      ],
      idealFor: ['المطاعم', 'الصيدليات', 'عمليات التوصيل والمندوبين'],
    },
    {
      ...SERVICES[7],
      title: 'تصميم واجهات وتجربة المستخدم (UI/UX)',
      shortTitle: 'تصميم UI/UX',
      tagline: 'من المخططات الهيكلية إلى واجهات رقمية متقنة وسهلة.',
      visualConcept: 'مكونات واجهة ثلاثية الأبعاد تتحول من مخططات سلكية إلى تجربة مصقولة.',
      description: 'تصميم تجربة مستخدم مبني على فهم رحلة العميل والموظف، يحوّل الأنظمة المعقدة إلى واجهات فخمة وبديهية وسريعة التعلم.',
      capabilities: [
        'هندسة المعلومات ورسم رحلات المستخدم',
        'مخططات هيكلية (Wireframes) ونماذج تفاعلية',
        'أنظمة تصميم متكاملة ومكتبات مكونات موحدة',
        'معايير وضوح القراءة والتدرج البصري والحركة',
      ],
      deliverables: [
        'مخطط تدفقات المستخدمين والواجهات الأولية',
        'نظام تصميم UI عالي الدقة متجاوب مع كل الشاشات',
        'نموذج تفاعلي للمراجعة والاعتماد',
        'ملفات تصميم جاهزة للتنفيذ البرمجي',
      ],
      idealFor: ['المنتجات الرقمية الجديدة', 'تحديث الأنظمة القديمة', 'المنصات المؤسسية'],
    },
  ],
  industries: [
    {
      ...INDUSTRIES[0],
      title: 'شركات الاستيراد والتصدير',
      summary: 'مزامنة الشحنات، ومستندات الجمارك، والفواتير متعددة العملات، وحسابات الموردين، وتتبع الحاويات في نظام تشغيلي واحد.',
      challenges: ['تشتت متابعة الشحنات والجمارك', 'صعوبة حساب الهوامش متعددة العملات', 'تأخر مطابقة حسابات الموردين'],
      solutions: ['نظام ERP مخصص للتجارة الدولية', 'أتمتة مستندات الشحن', 'لوحات متابعة الأرباح والشحنات'],
    },
    {
      ...INDUSTRIES[1],
      title: 'المطاعم والكافيهات',
      summary: 'ربط عمليات المطبخ، طلبات الصالة والتوصيل، مخزون الخامات، أداء الفروع، وبرامج ولاء العملاء بانسيابية تامة.',
      challenges: ['هدر الخامات وعدم تطابق المخزون', 'انفصال الكاشير عن قنوات التوصيل', 'صعوبة ضبط تكاليف كل فرع'],
      solutions: ['تطبيقات نقاط البيع والمطبخ', 'ربط الوصفات بالمخزون الفعلي', 'تطبيقات طلب للعملاء وموقع رسمي'],
    },
    {
      ...INDUSTRIES[2],
      title: 'الصيدليات',
      summary: 'تتبع دقيق للتشغيلات وتواريخ الصلاحية، نقاط بيع سريعة، تنبيهات إعادة الطلب، ورؤية فورية لمخزون كل الفروع.',
      challenges: ['خسائر انتهاء صلاحية الأدوية', 'بطء الجرد ومطابقة المخزون', 'الحاجة لدقة وسرعة الكاشير'],
      solutions: ['وحدات ERP لتتبع الصلاحية والدفعات', 'تنبيهات تلقائية للنواقص', 'بوابة وتطبيق لطلبات العملاء'],
    },
    {
      ...INDUSTRIES[3],
      title: 'العيادات والمراكز الطبية',
      summary: 'تنظيم حجوزات المرضى، السجلات الطبية الرقمية، الفواتير، وتنسيق جداول الأطباء والأقسام بأعلى كفاءة.',
      challenges: ['تكدس وتعارض المواعيد', 'البحث اليدوي في ملفات المرضى', 'متابعة الفواتير والمراجعات'],
      solutions: ['تطبيقات ويب لإدارة العيادات', 'تذكير تلقائي بالمواعيد', 'موقع إلكتروني لحجز المرضى'],
    },
    {
      ...INDUSTRIES[4],
      title: 'شركات التصنيع والمصانع',
      summary: 'ربط شراء المواد الخام، قوائم المكونات (BOM)، مراحل خط الإنتاج، فحوصات الجودة، وتوزيع المنتجات النهائية.',
      challenges: ['عدم وضوح التكلفة من الخام للنهائي', 'تأخر جدولة خطوط الإنتاج', 'انفصال المستودعات عن التوريد'],
      solutions: ['وحدات ERP للإنتاج والتصنيع', 'تتبع مراحل التشغيل لحظياً', 'توحيد سلاسل الإمداد والمخازن'],
    },
    {
      ...INDUSTRIES[5],
      title: 'الشركات والمؤسسات التجارية',
      summary: 'تحكم لحظي بمخزون الجملة والتجزئة، مندوبي المبيعات، الحدود الائتمانية، شرائح الأسعار، والفوترة الآلية.',
      challenges: ['أخطاء قوائم الأسعار والائتمان', 'صعوبة متابعة المناديب ميدانياً', 'غياب الرصيد اللحظي للمستودعات'],
      solutions: ['نظام ERP وCRM مخصص للتجارة', 'تطبيق موبايل لمندوبي المبيعات', 'تحليلات الهوامش والتدفق النقدي'],
    },
    {
      ...INDUSTRIES[6],
      title: 'الغذاء والزراعة',
      summary: 'تتبع كامل للتشغيلات من الحصاد أو التوريد مروراً بالتصنيع والتخزين المبرد ومراقبة الجودة حتى التوزيع التجاري.',
      challenges: ['تتبع المواسم وسلاسل التبريد', 'حساب الهدر والإنتاجية', 'تنسيق طلبات الموزعين'],
      solutions: ['أنظمة تتبع الإمداد والتشغيلات', 'ERP للمستودعات والتوزيع', 'أتمتة الطلبات والشحن'],
    },
    {
      ...INDUSTRIES[7],
      title: 'قطاعات الأعمال الأخرى',
      summary: 'لكل شركة طموحة قواعد تشغيل خاصة. نبرمج تهندس أنظمة مفصلة خصيصاً لتطابق نموذجك التجاري بدقة.',
      challenges: ['قصور البرامج الجاهزة', 'الاعتماد على ملفات إكسل متفرقة', 'عوائق التوسع الإداري'],
      solutions: ['أنظمة مخصصة تبدأ بالتحليل', 'منظومة ويب وموبايل متكاملة', 'أتمتة العمليات بالذكاء الاصطناعي'],
    },
  ],
  expertisePillars: [
    {
      ...EXPERTISE_PILLARS[0],
      title: 'فريق تصميم UI/UX',
      role: 'هندسة التجربة والواجهات',
      summary: 'مصممو واجهات وتجربة مستخدم ذوو مهارة عالية يحوّلون العمليات المعقدة إلى تجارب سلسة وفاخرة.',
      connectsTo: 'يحولون متطلبات العمل إلى أنظمة تصميم واضحة لفريق الواجهات الأمامية.',
    },
    {
      ...EXPERTISE_PILLARS[1],
      title: 'فريق تطوير الواجهات الأمامية (Frontend)',
      role: 'الهندسة التفاعلية للمستخدم',
      summary: 'مطورو Frontend أصحاب خبرة يبنون واجهات سريعة، متجاوبة، ومصقولة حركياً بأعلى معايير الدقة.',
      connectsTo: 'يجسدون التصاميم في واجهات حية متكاملة بسلاسة مع الأنظمة الخلفية.',
    },
    {
      ...EXPERTISE_PILLARS[2],
      title: 'فريق تطوير الأنظمة الخلفية (Backend)',
      role: 'منطق الأعمال وقواعد البيانات',
      summary: 'مطورو Backend أصحاب خبرة يبنون قواعد البيانات، منطق الـ ERP، الصلاحيات، وخطوط الأتمتة الموثوقة.',
      connectsTo: 'يدعمون كل تفاعل في الواجهة ببيانات تشغيلية آمنة وقابلة للتوسع.',
    },
    {
      ...EXPERTISE_PILLARS[3],
      title: 'خبرة تقنية موجهة للأعمال',
      role: 'المواءمة التجارية والاستراتيجية',
      summary: 'بقيادة المؤسس م. تميم حماد بخبرة تتجاوز 5 سنوات في ربط هندسة البرمجيات بواقع إدارة الأعمال.',
      connectsTo: 'تضمن أن التصميم والبرمجة يحققان عائداً ونتائج تجارية ملموسة.',
    },
  ],
  processStages: [
    {
      ...PROCESS_STAGES[0],
      title: 'الاستكشاف (Discovery)',
      summary: 'فهم عميق لنموذج عملك، التحديات التشغيلية اليومية، والأهداف الاستراتيجية.',
      activities: ['مقابلات تحليل سير العمل', 'رصد الاختناقات والمشكلات المتكررة', 'تحديد نطاق العمل ومعايير النجاح'],
      clientOutcome: 'وضوح كامل للمشكلة التجارية الحقيقية قبل كتابة أول سطر برمجي.',
    },
    {
      ...PROCESS_STAGES[1],
      title: 'التخطيط (Planning)',
      summary: 'ترجمة احتياجات العمل إلى معمارية تقنية دقيقة وخارطة تنفيذ واضحة.',
      activities: ['تصميم معمارية النظام وقواعد البيانات', 'تقسيم الوحدات والتكاملات', 'تخطيط مراحل التسليم والاختبار'],
      clientOutcome: 'مخطط تقني شفاف ومعياري متوافق تماماً مع أولوياتك.',
    },
    {
      ...PROCESS_STAGES[2],
      title: 'تصميم UI/UX',
      summary: 'تصميم رحلات مستخدم بديهية وواجهات عالية الدقة مخصصة لفريقك وعملائك.',
      activities: ['هيكلة الشاشات والمخططات الأولية', 'تصميم الهوية البصرية الفاخرة', 'مراجعة النموذج التفاعلي واعتماده'],
      clientOutcome: 'رؤية واضحة لكل شاشة وتجربة استخدام قبل بدء البرمجة الكاملة.',
    },
    {
      ...PROCESS_STAGES[3],
      title: 'التطوير والبرمجة (Development)',
      summary: 'برمجة متزامنة للواجهات الأمامية والخلفية والأتمتة بكود نظيف قابل للصيانة.',
      activities: ['هندسة الواجهات والتجربة التفاعلية', 'تطوير المنطق الخلفي وقواعد البيانات والـ APIs', 'دمج الذكاء الاصطناعي والأتمتة عند الحاجة'],
      clientOutcome: 'نظام رقمي متماسك وعالي الأداء مبني وفق المعايير الهندسية العالمية.',
    },
    {
      ...PROCESS_STAGES[4],
      title: 'الاختبار والتجربة (Testing)',
      summary: 'فحص هندسي صارم يتبعه فترة اختبار مجانية مخصصة لك بعد اكتمال المشروع.',
      activities: ['اختبار الأداء والتوافق عبر الأجهزة والمتصفحات', 'التحقق من قواعد العمل والحالات الدقيقة', 'فترة تجربة مجانية غير مدفوعة لمدة أسبوع أو أكثر بعد اكتمال المشروع'],
      clientOutcome: 'تجربة عملية كاملة للنظام في سيناريوهات حقيقية قبل الالتزام النهائي.',
    },
    {
      ...PROCESS_STAGES[5],
      title: 'التسليم والتشغيل (Delivery)',
      summary: 'إطلاق سلس لبيئة الإنتاج، وتوجيه الفريق، وتسليم منظم للنظام الكامل.',
      activities: ['رفع وتشغيل النظام والتحقق من البيئة', 'شرح تشغيل النظام وتسليم الوثائق', 'الاعتماد النهائي وسداد القيمة المتفق عليها'],
      clientOutcome: 'نظام تشغيلي جاهز لدفع أعمالك للأمام منذ اليوم الأول.',
    },
    {
      ...PROCESS_STAGES[6],
      title: 'متابعة الخدمة مدى الحياة',
      summary: 'علاقتنا لا تنتهي بالتسليم—نبرمج تقف خلف كل نظام تسلمه.',
      activities: ['ضمان خدمة مدى الحياة (وفق نطاق الضمان والاستثناءات)', 'متابعة مستمرة واستقرار تشغيلي', 'توجيه تقني مع توسع أعمالك'],
      clientOutcome: 'اطمئنان طويل الأمد بوجود شريك تقني ملتزم معك بعد الإطلاق.',
    },
  ],
  policies: [
    {
      ...POLICIES[0],
      category: '01 / التزام الضمان',
      title: 'ضمان خدمة مدى الحياة',
      highlight: 'ضمان مدى الحياة ومتابعة مستمرة على الخدمات المسلمة.',
      details: [
        'تقدم نبرمج ضماناً مدى الحياة على الخدمات التي يتم تسليمها، بما في ذلك المتابعة المستمرة للخدمة.',
        'يخضع الضمان لنطاق الضمان والاستثناءات المطبقة على النظام المسلم.',
      ],
    },
    {
      ...POLICIES[1],
      category: '02 / سياسة الدفع',
      title: 'بدون دفعة مقدمة (0% مقدم)',
      highlight: 'نبرمج لا تحصل أي دفعة مقدمة قبل البدء.',
      details: ['نحن لا نطلب أي مقدم مالي لبدء العمل—تعبيرًا عن ثقتنا بجودة هندستنا وشفافية تعاملنا.'],
    },
    {
      ...POLICIES[2],
      category: '03 / سياسة الإلغاء',
      title: 'شروط إلغاء واضحة',
      highlight: '10% أثناء التنفيذ • 100% بعد الاكتمال.',
      details: [
        'في حالة الإلغاء أثناء تنفيذ المشروع: يُستحق دفع 10% من إجمالي تكلفة المشروع.',
        'في حالة الإلغاء بعد اكتمال المشروع: يظل كامل مبلغ المشروع مستحق السداد.',
      ],
    },
    {
      ...POLICIES[3],
      category: '04 / فترة الاختبار والتجربة',
      title: 'فترة تجربة واختبار مجانية',
      highlight: 'فترة تجربة مجانية غير مدفوعة لمدة أسبوع أو أكثر بعد الاكتمال الكامل.',
      details: [
        'تُمنح فترة تجربة واختبار مجانية غير مدفوعة لمدة أسبوع أو أكثر بعد اكتمال المشروع بالكامل.',
        'تُخصص هذه الفترة لأغراض التقييم والاختبار فقط.',
      ],
      importantNote:
        'لا يُسمح بالإلغاء خلال فترة الاختبار المجانية، ويظل العميل ملتزماً بدفع كامل قيمة المشروع.',
    },
  ],
  solutionModules: [
    { ...SOLUTION_MODULES[0], label: 'نواة الـ ERP', description: 'المالية، الحسابات، وإدارة تعدد الفروع' },
    { ...SOLUTION_MODULES[1], label: 'موقع الشركة الرسمي', description: 'حضور رقمي فاخر وجذب العملاء' },
    { ...SOLUTION_MODULES[2], label: 'إدارة المخزون', description: 'تتبع لحظي للمخازن والتشغيلات' },
    { ...SOLUTION_MODULES[3], label: 'إدارة العملاء (CRM)', description: 'العملاء، الطلبات، الحجوزات والمتابعة' },
    { ...SOLUTION_MODULES[4], label: 'أتمتة بالذكاء الاصطناعي', description: 'مسارات عمل ذكية وتنبيهات تلقائية' },
    { ...SOLUTION_MODULES[5], label: 'تطبيق موبايل', description: 'وصول فوري للعملاء وفرق الميدان' },
    { ...SOLUTION_MODULES[6], label: 'تحليلات تنفيذية', description: 'لوحات مؤشرات الأداء والأرباح لحظياً' },
  ],
  dnaBusinessOptions: [
    'شركة استيراد وتصدير',
    'مطعم / كافيه',
    'صيدلية',
    'عيادة طبية',
    'شركة تصنيع / مصنع',
    'نشاط تجاري',
    'غذاء وزراعة',
    'شركة / قطاع آخر',
  ],
  dnaChallengeOptions: [
    'إجراءات يدوية وملفات إكسل متفرقة',
    'دقة متابعة المخزون والصلاحية',
    'تنسيق الفروع المتعددة وعوائق التوسع',
    'إدارة العملاء والطلبات وتحويل المبيعات',
    'الحضور الرقمي والثقة التنفيذية للعلامة',
    'أتمتة العمل والتقارير الإدارية اللحظية',
  ],
  dnaGoalOptions: [
    'توحيد كافة العمليات في نظام مركزي واحد',
    'أتمتة المهام اليومية المتكررة',
    'إطلاق موقع وتطبيق موبايل احترافي',
    'تحقيق رؤية لحظية للمالية والمخزون',
  ],
  briefSamples: [
    'لدينا 3 فروع صيدليات ونحتاج نظام ERP لتنبيهات انتهاء الصلاحية والكاشير والموردين.',
    'شركة استيراد وتصدير تبحث عن نظام متابعة شحنات وفواتير متعددة العملات مع موقع تعريفي فاخر.',
    'عيادة طبية تحتاج نظام حجز مواعيد أونلاين وجداول أطباء وتنبيهات واتساب تلقائية.',
  ],
};

export function getLocalizedData(lang: Lang): LocalizedData {
  return lang === 'ar' ? AR_DATA : EN_DATA;
}

