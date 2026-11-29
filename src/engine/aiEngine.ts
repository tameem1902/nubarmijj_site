import { COMPANY_INFO, POLICIES, SERVICES, buildWhatsAppLink } from '../data/knowledgeBase';
import type { Lang } from '../i18n/LanguageContext';
import { getLocalizedData } from '../i18n/translations';
import type {
  BusinessBlueprint,
  ChatMessage,
  MascotState,
  StructuredProjectBrief,
  VisitorMemory,
} from '../types';

const MEMORY_STORAGE_KEY = 'nubarmij_living_mascot_memory_v1';

export function loadVisitorMemory(): VisitorMemory {
  try {
    const raw = sessionStorage.getItem(MEMORY_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as VisitorMemory;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return {
    challenges: [],
    goals: [],
    interestedServices: [],
    lastUpdated: new Date().toISOString(),
  };
}

export function saveVisitorMemory(memory: VisitorMemory): void {
  try {
    sessionStorage.setItem(
      MEMORY_STORAGE_KEY,
      JSON.stringify({ ...memory, lastUpdated: new Date().toISOString() }),
    );
  } catch {
    // Ignore storage errors
  }
}

const BUSINESS_PATTERNS: { pattern: RegExp; labelEn: string; labelAr: string; serviceIds: string[] }[] = [
  {
    pattern: /(import|export|shipping|customs|freight|logistics|استيراد|تصدير|شحن|جمارك|لوجست)/i,
    labelEn: 'Import & Export Company',
    labelAr: 'شركة استيراد وتصدير',
    serviceIds: ['erp-systems', 'customized-business-systems', 'ai-business-automation'],
  },
  {
    pattern: /(restaurant|cafe|food|kitchen|menu|dining|catering|مطعم|مطاعم|كافيه|مطبخ|وجبات)/i,
    labelEn: 'Restaurant / Food Service',
    labelAr: 'مطعم / قطاع أغذية',
    serviceIds: ['customized-business-systems', 'mobile-applications', 'website-development'],
  },
  {
    pattern: /(pharmacy|pharmacies|medicine|drugstore|dispensary|صيدلية|صيدليات|أدوية|دواء)/i,
    labelEn: 'Pharmacy',
    labelAr: 'صيدلية',
    serviceIds: ['erp-systems', 'customized-business-systems', 'mobile-applications'],
  },
  {
    pattern: /(clinic|medical|hospital|doctor|patient|healthcare|dental|عيادة|عيادات|طبي|مركز طبي|مستشفى|مرضى|أطباء)/i,
    labelEn: 'Medical Clinic',
    labelAr: 'عيادة / مركز طبي',
    serviceIds: ['web-applications', 'customized-business-systems', 'website-development'],
  },
  {
    pattern: /(manufactur|factory|production|plant|industrial|مصنع|مصانع|تصنيع|إنتاج|صناعي)/i,
    labelEn: 'Manufacturing Company',
    labelAr: 'شركة تصنيع / مصنع',
    serviceIds: ['erp-systems', 'customized-business-systems', 'ai-business-automation'],
  },
  {
    pattern: /(trading|wholesale|retail|distributor|store|shop|commerce|تجارة|تجاري|جملة|تجزئة|موزع|متجر)/i,
    labelEn: 'Trading Business',
    labelAr: 'نشاط تجاري',
    serviceIds: ['erp-systems', 'web-applications', 'mobile-applications'],
  },
  {
    pattern: /(agricultur|farm|crop|harvest|agro|زراعة|زراعي|مزارع|محاصيل)/i,
    labelEn: 'Food & Agriculture',
    labelAr: 'الغذاء والزراعة',
    serviceIds: ['erp-systems', 'customized-business-systems', 'web-applications'],
  },
];

const CHALLENGE_PATTERNS: { pattern: RegExp; labelEn: string; labelAr: string }[] = [
  {
    pattern: /(inventory|stock|warehouse|expiry|batch|مخزون|مخزن|مستودع|صلاحية|تشغيلة|جرد)/i,
    labelEn: 'Inventory & stock tracking accuracy',
    labelAr: 'دقة متابعة المخزون والصلاحية',
  },
  {
    pattern: /(manual|excel|spreadsheet|paper|repetitive|يدوي|إكسل|اكسل|ورقي|متكرر)/i,
    labelEn: 'Manual workflows & disconnected spreadsheets',
    labelAr: 'الإجراءات اليدوية وملفات الإكسل المتفرقة',
  },
  {
    pattern: /(slow|scale|scaling|growth|branch|branches|multi|فرع|فروع|توسع|بطء)/i,
    labelEn: 'Multi-branch coordination & scaling bottlenecks',
    labelAr: 'تنسيق الفروع المتعددة وعوائق التوسع',
  },
  {
    pattern: /(sales|lead|customer|client|crm|order|booking|appointment|عملاء|عميل|مبيعات|حجز|حجوزات|طلبات|مواعيد)/i,
    labelEn: 'Customer management, orders & lead conversion',
    labelAr: 'إدارة العملاء والطلبات والحجوزات',
  },
  {
    pattern: /(brand|portfolio|presence|website|trust|look|هوية|موقع|بورتفوليو|واجهة|حضور)/i,
    labelEn: 'Digital brand presence & executive credibility',
    labelAr: 'الحضور الرقمي والهوية التنفيذية',
  },
  {
    pattern: /(ai|automat|chatbot|report|dashboard|analytics|ذكاء|أتمتة|تقارير|لوحة|روبوت)/i,
    labelEn: 'Workflow automation & real-time executive reporting',
    labelAr: 'أتمتة العمليات والتقارير اللحظية',
  },
];

export function extractMemoryUpdates(input: string, current: VisitorMemory, lang: Lang = 'en'): VisitorMemory {
  const next: VisitorMemory = {
    ...current,
    challenges: [...current.challenges],
    goals: [...current.goals],
    interestedServices: [...current.interestedServices],
    lastUpdated: new Date().toISOString(),
  };

  for (const bp of BUSINESS_PATTERNS) {
    if (bp.pattern.test(input)) {
      next.businessType = lang === 'ar' ? bp.labelAr : bp.labelEn;
      for (const sid of bp.serviceIds) {
        if (!next.interestedServices.includes(sid)) {
          next.interestedServices.push(sid);
        }
      }
      break;
    }
  }

  for (const cp of CHALLENGE_PATTERNS) {
    const label = lang === 'ar' ? cp.labelAr : cp.labelEn;
    if (cp.pattern.test(input) && !next.challenges.includes(label)) {
      next.challenges.push(label);
    }
  }

  for (const svc of SERVICES) {
    const keywords = svc.title.toLowerCase().split(/\s+/);
    if (keywords.some((kw) => kw.length > 3 && input.toLowerCase().includes(kw))) {
      if (!next.interestedServices.includes(svc.id)) {
        next.interestedServices.push(svc.id);
      }
    }
  }

  return next;
}

export interface AssistantReply {
  message: ChatMessage;
  mascotState: MascotState;
  updatedMemory: VisitorMemory;
}

export function createInitialGreeting(memory: VisitorMemory, lang: Lang = 'en'): ChatMessage {
  if (lang === 'ar') {
    if (memory.businessType) {
      return {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        timestamp: new Date().toISOString(),
        content: `مرحباً بعودتك! أتذكر أنك تستكشف حلولاً لنشاطك (**${memory.businessType}**)${
          memory.challenges.length > 0 ? ` مع التركيز على **${memory.challenges[0]}**` : ''
        }. هل تود استكمال ترشيح النظام المناسب أو التواصل مباشرة مع **م. تميم حماد** عبر واتساب؟`,
        quickReplies: [
          'رشّح لي أفضل نظام لنشاطي',
          'اشرح ضمان مدى الحياة وسياسة الدفع',
          'تواصل مع م. تميم عبر واتساب',
        ],
      };
    }

    return {
      id: `msg-${Date.now()}`,
      role: 'assistant',
      timestamp: new Date().toISOString(),
      content: `أهلاً بك! أنا **الممثل الذكي لشركة نبرمج (NUBARMIJ)**، التي تأسست عام ${COMPANY_INFO.founded} على يد **م. تميم حماد**. نهندس أنظمة الأعمال المخصصة، حلول ERP، تطبيقات الويب والموبايل، وأتمتة الأعمال بالذكاء الاصطناعي.\n\nلكي أقدم لك أدق توصية: **ما نوع نشاطك التجاري، وما التحدي الرئيسي الذي ترغب في حله؟**`,
      quickReplies: [
        'استعرض جميع خدمات نبرمج',
        'كيف تعمل سياسات الدفع والضمان؟',
        'لدي مشروع وأحتاج نظام مخصص',
        'التواصل عبر واتساب',
      ],
    };
  }

  if (memory.businessType) {
    return {
      id: `msg-${Date.now()}`,
      role: 'assistant',
      timestamp: new Date().toISOString(),
      content: `Welcome back! I remember you're exploring solutions for your **${memory.businessType}**${
        memory.challenges.length > 0 ? ` (focusing on ${memory.challenges[0].toLowerCase()})` : ''
      }. Would you like to continue refining your system recommendations or connect directly with **${COMPANY_INFO.founder}** on WhatsApp?`,
      quickReplies: [
        'Recommend the best system for me',
        'Explain Lifetime Warranty & Payment Policy',
        'Connect with ENG. Tameem on WhatsApp',
      ],
    };
  }

  return {
    id: `msg-${Date.now()}`,
    role: 'assistant',
    timestamp: new Date().toISOString(),
    content: `Hello! I am the **NUBARMIJ AI Representative**. Founded in ${COMPANY_INFO.founded} by **${COMPANY_INFO.founder}**, NUBARMIJ engineers customized business systems, ERP platforms, web & mobile applications, and AI automation.\n\nTo give you the most relevant recommendation, **what type of business do you operate, and what operational challenge are you looking to solve?**`,
    quickReplies: [
      'Explore all NUBARMIJ services',
      'How do Payment & Warranty policies work?',
      'I run a business & need a custom system',
      'Contact NUBARMIJ on WhatsApp',
    ],
  };
}

export function generateVerifiedAIResponse(
  userInput: string,
  currentMemory: VisitorMemory,
  uiLang: Lang = 'en',
): AssistantReply {
  const text = userInput.trim();
  const hasArabicChars = /[\u0600-\u06FF]/.test(text);
  const lang: Lang = hasArabicChars ? 'ar' : uiLang;
  const loc = getLocalizedData(lang);
  const lower = text.toLowerCase();

  const updatedMemory = extractMemoryUpdates(text, currentMemory, lang);
  saveVisitorMemory(updatedMemory);

  const id = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const timestamp = new Date().toISOString();

  // Guardrail 1: Pricing, timelines, fake client refs, awards
  if (
    /(price|pricing|cost|budget|how much|quote|fee|dollar|egp|usd|discount|timeline|how long|delivery date|deadline|weeks|months|client list|references|case studies|portfolio clients|awards|certifications|سعر|أسعار|اسعار|تكلفة|بكام|كام|ميزانية|مدة|وقت|تسليم|ميعاد|عملاء|سابقة|شهادات|جوائز)/i.test(
      lower,
    ) &&
    !/(cancellation|10%|testing period|one week|إلغاء|الغاء|اختبار|تجربة|أسبوع)/i.test(lower)
  ) {
    const prefill = buildProjectWhatsAppSummary(updatedMemory, text, lang);
    return {
      mascotState: 'SPEAKING',
      updatedMemory,
      message: {
        id,
        role: 'assistant',
        timestamp,
        content:
          lang === 'ar'
            ? `لأكون شفافاً معك تماماً: **نبرمج لا تعلن أسعاراً ثابتة أو مواعيد تسليم مسبقة أو بيانات عملاء سابقين**، لأن كل نظام يُصمم ويُسعّر حسب متطلبات عملك الفعلية.\n\nما أؤكده لك من سياساتنا الرسمية:\n• **بدون مقدم مالي:** نبرمج لا تحصل أي دفعة مقدمة.\n• **فترة اختبار مجانية:** تحصل على فترة تجربة واختبار مجانية غير مدفوعة لمدة **أسبوع أو أكثر** بعد اكتمال المشروع.\n• **ضمان خدمة مدى الحياة:** يشمل متابعة مستمرة وفق نطاق الضمان والاستثناءات.\n\nلمعرفة التكلفة والمدة الدقيقة لمشروعك، يمكنك التحدث مباشرة مع **م. تميم حماد** عبر زر واتساب بالأسفل (يفتح واتساب برسالة مجهزة دون إرسال تلقائي).`
            : `I want to be completely transparent: **NUBARMIJ does not publish fixed prices, preset delivery dates, or external client references**, because every system is scoped around your exact operational requirements.\n\nWhat I *can* confirm from our official policy:\n• **Zero Advance Deposit:** NUBARMIJ does not collect an advance deposit.\n• **Free Testing Period:** You receive a free, unpaid testing period of **one week or more** after full project completion.\n• **Lifetime Service Warranty:** Delivered services include ongoing follow-up subject to warranty scope and exclusions.\n\nFor an exact scope assessment and custom quotation, please speak directly with **${COMPANY_INFO.founder}** using the WhatsApp button below—clicking it opens WhatsApp with a prepared summary of your inquiry (nothing is sent automatically).`,
        showContactCard: true,
        whatsappPrefill: prefill,
        quickReplies:
          lang === 'ar'
            ? ['اشرح سياسة الإلغاء وفترة الاختبار', 'حدثني عن أنظمة ERP والأنظمة المخصصة', 'جهز رسالة واتساب لمشروعي']
            : [
                'Explain full Cancellation & Testing terms',
                'Tell me about ERP & Custom Systems',
                'Prepare my WhatsApp project message',
              ],
      },
    };
  }

  // Contact / WhatsApp / Phone / Email
  if (/(contact|whatsapp|phone|call|number|email|talk to|speak|reach|founder|tameem|connect|تواصل|واتساب|واتس|رقم|هاتف|اتصال|تليفون|ايميل|بريد|تميم|مؤسس)/i.test(lower)) {
    const prefill = buildProjectWhatsAppSummary(updatedMemory, undefined, lang);
    return {
      mascotState: 'HAPPY',
      updatedMemory,
      message: {
        id,
        role: 'assistant',
        timestamp,
        content:
          lang === 'ar'
            ? `يمكنك التواصل مع **${loc.company.name}** مباشرة عبر القنوات الرسمية:\n\n• **الهاتف / واتساب:** ${COMPANY_INFO.phoneDisplay}\n• **البريد الإلكتروني:** ${COMPANY_INFO.email}\n• **المؤسس والرئيس التنفيذي:** ${loc.company.founder} (${loc.company.founderExperience})\n\nالضغط على زر **فتح واتساب الآن** بالأسفل سيفتح واتساب برسالة ملخص مجهزة لتراجعها وترسلها بنفسك—ولا نقوم أبداً بإرسال أي رسالة تلقائياً.`
            : `You can reach **${COMPANY_INFO.name}** directly through our official channels:\n\n• **Phone / WhatsApp:** ${COMPANY_INFO.phoneDisplay}\n• **Email:** ${COMPANY_INFO.email}\n• **Founder & CEO:** ${COMPANY_INFO.founder} (${COMPANY_INFO.founderExperience})\n\nClicking the **Open WhatsApp** button below will open WhatsApp in your browser/app with a pre-filled project summary so you can review and send it whenever you're ready—I never send messages automatically on your behalf.`,
        showContactCard: true,
        whatsappPrefill: prefill,
        quickReplies:
          lang === 'ar'
            ? ['استعرض خدمات نبرمج', 'اشرح ضمان مدى الحياة', 'ما هي مراحل تنفيذ المشروع؟']
            : ['Explore NUBARMIJ services', 'Explain Lifetime Warranty', 'What is your project process?'],
      },
    };
  }

  // Policies & Lifetime Warranty
  if (
    /(policy|policies|warranty|guarantee|deposit|advance|payment|cancel|cancellation|trial|testing|refund|10%|سياس|ضمان|مدى الحياة|مقدم|دفع|إلغاء|الغاء|تجرب|اختبار|أسبوع)/i.test(
      lower,
    )
  ) {
    return {
      mascotState: 'SPEAKING',
      updatedMemory,
      message: {
        id,
        role: 'assistant',
        timestamp,
        content:
          lang === 'ar'
            ? `إليك **السياسات الرسمية لشركة نبرمج** ("نحن لا نسلم المشروع فحسب. بل نضمن عملنا بالكامل."):\n\n1. **ضمان خدمة مدى الحياة:** ${loc.policies[0].details.join(' ')}\n2. **سياسة الدفع:** ${loc.policies[1].details[0]}\n3. **سياسة الإلغاء:**\n   • أثناء تنفيذ المشروع: يُستحق دفع **10% من إجمالي تكلفة المشروع**.\n   • بعد اكتمال المشروع: يظل **كامل مبلغ المشروع** مستحق السداد.\n4. **فترة التجربة والاختبار المجانية:** ${loc.policies[3].details.join(' ')} **تنبيه مهم:** ${loc.policies[3].importantNote}\n\nهل ترغب في مناقشة مشروعك وفق هذه الشروط؟`
            : `Here are **NUBARMIJ's Official Policies** ("We don't just deliver. We stand behind our work."):\n\n1. **Lifetime Service Warranty:** ${POLICIES[0].details.join(' ')}\n2. **Payment Policy:** ${POLICIES[1].details[0]}\n3. **Cancellation Policy:**\n   • During project execution: **10% of the total project cost** is payable.\n   • After project completion: **The full project amount** remains payable.\n4. **Free Trial / Testing Period:** ${POLICIES[3].details.join(' ')} **Note:** ${POLICIES[3].importantNote}\n\nWould you like to discuss a project under these terms?`,
        quickReplies:
          lang === 'ar'
            ? ['تواصل مع م. تميم عبر واتساب', 'كيف تعمل مراحل التنفيذ السبع؟', 'أي خدمة تناسب نشاطي؟']
            : [
                'Connect with ENG. Tameem on WhatsApp',
                'How does the 7-stage process work?',
                'Which service fits my business?',
              ],
      },
    };
  }

  // Founder / About / Team
  if (/(about|who|founder|tameem|hammad|company|team|experience|founded|2025|عن|من أنتم|من انتم|تميم|حماد|شركة|فريق|خبرة|تأسيس|تأسست)/i.test(lower)) {
    return {
      mascotState: 'SPEAKING',
      updatedMemory,
      message: {
        id,
        role: 'assistant',
        timestamp,
        content:
          lang === 'ar'
            ? `تأسست **${loc.company.name}** عام ${COMPANY_INFO.founded} بقيادة **${loc.company.founder}** (${loc.company.founderRole})، بخبرة تتجاوز **5 سنوات في مجال الأعمال وصناعة البرمجيات**.\n\nيضم هيكلنا الهندسي:\n• **مصممي UI/UX ذوي مهارة عالية**\n• **فريق تطوير واجهات أمامية (Frontend) ذي خبرة**\n• **فريق تطوير أنظمة خلفية (Backend) ذي خبرة**\n• **خبرة تقنية موجهة لاحتياجات الأعمال**\n\nشعارنا الرسمي: *"${loc.company.tagline}"*`
            : `**${COMPANY_INFO.name}** (Founded ${COMPANY_INFO.founded}) is led by **${COMPANY_INFO.founder}**, Founder & CEO, bringing **more than 5 years of experience in business and the software industry**.\n\nOur multidisciplinary engineering structure brings together:\n• **Highly skilled UI/UX designers**\n• **Experienced frontend development team**\n• **Experienced backend development team**\n• **Business-focused technical expertise**\n\nOur guiding philosophy: *"${COMPANY_INFO.tagline}"*`,
        quickReplies:
          lang === 'ar'
            ? ['استعرض الخدمات الثماني', 'القطاعات التي تخدمها نبرمج', 'اشرح السياسات والضمان']
            : ['Explore all 8 services', 'Industries NUBARMIJ serves', 'Explain Company Policies'],
      },
    };
  }

  // Process / Journey
  if (/(process|stage|stages|step|steps|workflow|journey|how do you work|methodology|مراحل|خطوات|منهجية|آلية|كيف تعمل|رحلة)/i.test(lower)) {
    const stagesText = loc.processStages.map((s) => `**${s.step}. ${s.title}** — ${s.summary}`).join('\n');
    return {
      mascotState: 'SPEAKING',
      updatedMemory,
      message: {
        id,
        role: 'assistant',
        timestamp,
        content:
          lang === 'ar'
            ? `تنفذ نبرمج كل مشروع عبر **7 مراحل منظمة**:\n\n${stagesText}\n\nيمكنك استعراض كل مرحلة تفاعلياً داخل **محاكي رحلة المشروع** في المختبر التفاعلي.`
            : `NUBARMIJ executes every project through **7 structured stages**:\n\n${stagesText}\n\nYou can also explore each stage interactively in our **Project Journey Simulator** inside the Interactive Labs.`,
        quickReplies:
          lang === 'ar'
            ? ['اشرح فترة الاختبار المجانية', 'رشح خدمات لنشاطي', 'تواصل عبر واتساب']
            : ['Explain Free Testing Period', 'Recommend services for my business', 'Contact via WhatsApp'],
      },
    };
  }

  // Specific service inquiries
  const matchedIdx = SERVICES.findIndex((svc) => {
    const t = svc.title.toLowerCase();
    return (
      lower.includes(t) ||
      (svc.id === 'erp-systems' && /(erp|موارد|محاسب)/i.test(lower)) ||
      (svc.id === 'ai-business-automation' && /(ai|automation|automate|bot|ذكاء|أتمتة|اتمتة)/i.test(lower)) ||
      (svc.id === 'mobile-applications' && /(mobile|ios|android|app|موبايل|هاتف|تطبيق جوال|أندرويد|ايفون)/i.test(lower) && !/web app|تطبيق ويب/i.test(lower)) ||
      (svc.id === 'web-applications' && /(web app|saas|portal|dashboard|تطبيق ويب|تطبيقات ويب|لوحة تحكم|بوابة)/i.test(lower)) ||
      (svc.id === 'company-portfolios' && /(portfolio|بورتفوليو|ملف شركة|تعريفي)/i.test(lower)) ||
      (svc.id === 'website-development' && /(website|site|landing|موقع|مواقع)/i.test(lower)) ||
      (svc.id === 'ui-ux-design' && /(ui|ux|design|wireframe|prototype|تصميم|واجهات|تجربة مستخدم)/i.test(lower)) ||
      (svc.id === 'customized-business-systems' && /(custom|business system|نظام مخصص|أنظمة مخصصة|انظمة مخصصة)/i.test(lower))
    );
  });

  if (matchedIdx !== -1 && !/(all.*services|جميع خدمات|كل الخدمات)/i.test(lower)) {
    const matched = loc.services[matchedIdx];
    const prefill = buildProjectWhatsAppSummary(
      updatedMemory,
      lang === 'ar' ? `مهتم بخدمة: ${matched.title}` : `Interested in ${matched.title}`,
      lang,
    );
    return {
      mascotState: 'HAPPY',
      updatedMemory,
      message: {
        id,
        role: 'assistant',
        timestamp,
        content:
          lang === 'ar'
            ? `**${matched.title}**\n*${matched.tagline}*\n\n${matched.description}\n\n**أهم القدرات:**\n${matched.capabilities.map((c) => `• ${c}`).join('\n')}\n\n**ما نوع نشاطك التجاري الذي ترغب في تطبيق هذه الخدمة له؟** أخبرني وسأقترح عليك الوحدات المناسبة.`
            : `**${matched.title}**\n*${matched.tagline}*\n\n${matched.description}\n\n**Key Capabilities:**\n${matched.capabilities.map((c) => `• ${c}`).join('\n')}\n\n**What kind of business would you like to deploy this for?** Share your workflow or goals and I can suggest the ideal modules.`,
        whatsappPrefill: prefill,
        quickReplies:
          lang === 'ar'
            ? ['اقترح وحدات لنشاطي', 'اشرح ضمان مدى الحياة', 'ناقش هذه الخدمة عبر واتساب']
            : ['Suggest modules for my business', 'Explain Lifetime Warranty', 'Discuss this on WhatsApp'],
      },
    };
  }

  // All Services overview
  if (/(service|services|offer|what do you do|solutions|capabilities|خدمات|الخدمات|تقدم|حلول)/i.test(lower)) {
    const list = loc.services.map((s) => `• **${s.title}** — ${s.tagline}`).join('\n');
    return {
      mascotState: 'SPEAKING',
      updatedMemory,
      message: {
        id,
        role: 'assistant',
        timestamp,
        content:
          lang === 'ar'
            ? `تقدم نبرمج **8 خدمات برمجية ورقمية متخصصة**:\n\n${list}\n\nأخبرني بالخدمة التي تهمك—أو صف لي نشاطك—وسأرشح لك المعمارية الأنسب.`
            : `NUBARMIJ delivers **8 specialized software & digital engineering services**:\n\n${list}\n\nTell me which area interests you—or describe your business—and I'll recommend the right architecture.`,
        quickReplies:
          lang === 'ar'
            ? ['أنظمة ERP', 'أنظمة الأعمال المخصصة', 'الذكاء الاصطناعي والأتمتة', 'المواقع وتطبيقات الموبايل']
            : ['ERP Systems', 'Customized Business Systems', 'AI & Business Automation', 'Website & Mobile Apps'],
      },
    };
  }

  // Personalized business context detected
  if (
    updatedMemory.businessType &&
    (/(recommend|suggest|fit|need|help|run|have|own|business|company|system|أحتاج|احتاج|أدير|ادير|لدي|عندي|نشاط|شركة|نظام|رشح|اقترح)/i.test(
      lower,
    ) ||
      BUSINESS_PATTERNS.some((bp) => bp.pattern.test(lower)))
  ) {
    const recServices = loc.services.filter((s) => updatedMemory.interestedServices.includes(s.id));
    const chosen = recServices.length > 0 ? recServices : [loc.services[0], loc.services[4], loc.services[5]];
    const prefill = buildProjectWhatsAppSummary(updatedMemory, text, lang);

    return {
      mascotState: 'HAPPY',
      updatedMemory,
      message: {
        id,
        role: 'assistant',
        timestamp,
        content:
          lang === 'ar'
            ? `فهمت تماماً—سجلت في ذاكرتي أن نشاطك هو **${updatedMemory.businessType}**${
                updatedMemory.challenges.length > 0 ? ` وتركز على **${updatedMemory.challenges.join('، ')}**` : ''
              }.\n\nبناءً على قدرات نبرمج المؤكدة، أرشح لك:\n${chosen
                .map((s) => `• **${s.title}:** ${s.tagline}`)
                .join('\n')}\n\nلتخصيص الحل أكثر: **كم عدد الفروع أو الموظفين المستخدمين للنظام، وهل تستخدمون حالياً ملفات إكسل أو برنامجاً قائماً؟** أو يمكنك فتح واتساب بالأسفل لإرسال هذا الملخص مباشرة إلى م. تميم حماد.`
            : `Got it—I've noted that you are operating in **${updatedMemory.businessType}**${
                updatedMemory.challenges.length > 0
                  ? ` and looking to solve **${updatedMemory.challenges.join(', ')}**`
                  : ''
              }.\n\nBased on NUBARMIJ's verified capabilities, here is what I recommend:\n${chosen
                .map((s) => `• **${s.title}:** ${s.tagline}`)
                .join('\n')}\n\nTo tailor this further: **how many branches or team members will use the system, and do you currently rely on spreadsheets or existing software?** Or you can open WhatsApp below to share this summary directly with ${COMPANY_INFO.founder}.`,
        showContactCard: true,
        whatsappPrefill: prefill,
        quickReplies:
          lang === 'ar'
            ? ['اشرح فترة الاختبار وسياسة الدفع', 'افتح واتساب بهذا الملخص', 'استكشف فحص DNA الأعمال']
            : [
                'Open WhatsApp with this summary',
                'Explain Free Testing & Payment Policy',
                'Explore Interactive Business DNA Scanner',
              ],
      },
    };
  }

  // Industries list
  if (/(industr|sector|sectors|restaurant|pharmacy|clinic|import|export|manufactur|trading|agricultur|قطاع|قطاعات|مجال|مجالات)/i.test(lower)) {
    return {
      mascotState: 'SPEAKING',
      updatedMemory,
      message: {
        id,
        role: 'assistant',
        timestamp,
        content:
          lang === 'ar'
            ? `تخدم نبرمج قطاعات **الاستيراد والتصدير، المطاعم، الصيدليات، العيادات الطبية، المصانع، الشركات التجارية، الغذاء والزراعة، ومختلف قطاعات الأعمال الأخرى** بأنظمة مخصصة بالكامل.\n\nأي قطاع يصف نشاطك التجاري؟`
            : `NUBARMIJ serves businesses across **Import & Export Companies, Restaurants, Pharmacies, Medical Clinics, Manufacturing Companies, Trading Businesses, Food & Agriculture**, and **Other Business Sectors** with custom-engineered systems.\n\nWhich sector best describes your business, and what operational challenge would you like to streamline first?`,
        quickReplies:
          lang === 'ar'
            ? ['الاستيراد والتصدير / التجارة', 'صيدلية / عيادة طبية', 'مطعم / مصنع']
            : ['Import & Export / Trading', 'Pharmacy / Medical Clinic', 'Restaurant / Manufacturing'],
      },
    };
  }

  // Farewell
  if (/(bye|goodbye|thanks|thank you|see you|شكراً|شكرا|وداعا|مع السلامة|تسلم)/i.test(lower)) {
    return {
      mascotState: 'GOODBYE',
      updatedMemory,
      message: {
        id,
        role: 'assistant',
        timestamp,
        content:
          lang === 'ar'
            ? `شكراً لزيارتك **${loc.company.name}**! سأحتفظ ببيانات جلستك الحالية هنا متى عدت. وعندما تكون جاهزاً لتحويل أعمالك إلى نظام واحد قوي، تواصل معنا على **${COMPANY_INFO.phoneDisplay}** أو عبر واتساب.`
            : `Thank you for visiting **${COMPANY_INFO.name}**! I'll keep your preferences in mind for the rest of this session. Whenever you're ready to turn your business vision into one powerful system, you can reach us at **${COMPANY_INFO.phoneDisplay}** or via WhatsApp.`,
        showContactCard: true,
        whatsappPrefill: buildProjectWhatsAppSummary(updatedMemory, undefined, lang),
      },
    };
  }

  // Unknown / general fallback without hallucination
  const prefill = buildProjectWhatsAppSummary(updatedMemory, text, lang);
  return {
    mascotState: 'THINKING',
    updatedMemory,
    message: {
      id,
      role: 'assistant',
      timestamp,
      content:
        lang === 'ar'
          ? `شكراً لمشاركة ذلك${updatedMemory.businessType ? ` بخصوص نشاطك (**${updatedMemory.businessType}**)` : ''}. ولكي لا أقدم أي معلومات غير مؤكدة، هل يمكنك توضيح:\n\n1. **قطاع عملك وسير العمل اليومي**\n2. **أكبر تحدٍ أو مهمة يدوية ترغب في حلها**\n3. **هل تحتاج نظام ERP أو نظام مخصص أو موقع أو تطبيق ويب/موبايل أو أتمتة بالذكاء الاصطناعي**\n\nأو يمكنك التحدث مباشرة مع **م. تميم حماد** عبر واتساب بالأسفل.`
          : `Thank you for sharing that${updatedMemory.businessType ? ` regarding your **${updatedMemory.businessType}**` : ''}. To ensure I never guess or provide unverified details, could you tell me a bit more about:\n\n1. **Your business sector & daily workflow**\n2. **The main challenge or manual bottleneck you want solved**\n3. **Whether you need an ERP, Customized System, Website, Web/Mobile App, or AI Automation**\n\nOr, if you prefer to discuss your exact requirements directly with **${COMPANY_INFO.founder}**, you can click below to open WhatsApp.`,
      whatsappPrefill: prefill,
      quickReplies:
        lang === 'ar'
          ? ['استعرض خدمات نبرمج', 'اشرح السياسات والضمان', 'تواصل عبر واتساب']
          : ['Explore NUBARMIJ Services', 'Explain Company Policies & Warranty', 'Connect on WhatsApp'],
    },
  };
}

export function buildProjectWhatsAppSummary(
  memory: VisitorMemory,
  latestNote?: string,
  lang: Lang = 'en',
): string {
  const loc = getLocalizedData(lang);
  if (lang === 'ar') {
    const lines = [
      `أهلاً م. تميم / فريق نبرمج،`,
      `أود مناقشة حل برمجي مع شركة نبرمج.`,
    ];
    if (memory.businessType) lines.push(`• نوع النشاط: ${memory.businessType}`);
    if (memory.challenges.length > 0) lines.push(`• التحديات الرئيسية: ${memory.challenges.join('؛ ')}`);
    if (memory.interestedServices.length > 0) {
      const names = loc.services.filter((s) => memory.interestedServices.includes(s.id)).map((s) => s.title);
      if (names.length > 0) lines.push(`• الخدمات المطلوبة: ${names.join('، ')}`);
    }
    if (latestNote && latestNote.trim().length > 4) {
      lines.push(`• تفاصيل الاستفسار: ${latestNote.trim()}`);
    }
    return lines.join('\n');
  }

  const lines = [
    `Hello ENG. Tameem / NUBARMIJ Team,`,
    `I would like to discuss a software solution with NUBARMIJ.`,
  ];
  if (memory.businessType) lines.push(`• Business Type: ${memory.businessType}`);
  if (memory.challenges.length > 0) lines.push(`• Key Challenges: ${memory.challenges.join('; ')}`);
  if (memory.interestedServices.length > 0) {
    const names = loc.services.filter((s) => memory.interestedServices.includes(s.id)).map((s) => s.title);
    if (names.length > 0) lines.push(`• Areas of Interest: ${names.join(', ')}`);
  }
  if (latestNote && latestNote.trim().length > 4) {
    lines.push(`• Inquiry Note: ${latestNote.trim()}`);
  }
  return lines.join('\n');
}

export function generateBusinessBlueprint(
  params: {
    businessType: string;
    challenges: string[];
    existingTools: string;
    goals: string[];
  },
  lang: Lang = 'en',
): BusinessBlueprint {
  const loc = getLocalizedData(lang);
  const combined = `${params.businessType} ${params.challenges.join(' ')} ${params.existingTools} ${params.goals.join(' ')}`.toLowerCase();

  const recommendedIds = new Set<string>();
  recommendedIds.add('customized-business-systems');

  if (/(erp|inventory|warehouse|finance|accounting|supply|manufactur|pharmacy|trading|import|export|مخزون|مخازن|صلاحية|تصنيع|صيدلية|استيراد|تصدير|تجاري|مالية)/i.test(combined)) {
    recommendedIds.add('erp-systems');
  }
  if (/(ai|automat|manual|report|chatbot|workflow|repetitive|أتمتة|تقارير|يدوية|إكسل)/i.test(combined)) {
    recommendedIds.add('ai-business-automation');
  }
  if (/(mobile|field|delivery|driver|app|ios|android|customer app|موبايل|تطبيق|توصيل|مندوب)/i.test(combined)) {
    recommendedIds.add('mobile-applications');
  }
  if (/(portal|saas|dashboard|booking|web app|multi-user|فروع|بوابة|حجز|ويب)/i.test(combined)) {
    recommendedIds.add('web-applications');
  }
  if (/(brand|portfolio|credibility|website|online presence|seo|leads|موقع|حضور رقمي|علامة)/i.test(combined)) {
    recommendedIds.add('website-development');
    recommendedIds.add('company-portfolios');
  }
  if (/(ux|ui|interface|usability|redesign|experience|واجهة|تجربة)/i.test(combined)) {
    recommendedIds.add('ui-ux-design');
  }

  const recommendedServices = loc.services.filter((s) => recommendedIds.has(s.id)).slice(0, 4);

  const suggestedArchitecture =
    lang === 'ar'
      ? [
          {
            layer: 'طبقة الواجهات وتجربة الاستخدام',
            components: [
              recommendedIds.has('mobile-applications') ? 'بوابة ويب متجاوبة + تطبيق موبايل' : 'واجهة ويب تنفيذية متجاوبة',
              'صلاحيات دقيقة حسب الدور الوظيفي وتصميم UI/UX واضح',
            ],
            purpose: `تمنح فريقك تحكماً يومياً سريعاً ومفصلاً لنشاط (${params.businessType}).`,
          },
          {
            layer: 'نواة التشغيل المركزية',
            components: [
              recommendedIds.has('erp-systems') ? 'نواة ERP ومخزون متزامنة' : 'محرك عمليات أعمال مخصص',
              'قاعدة بيانات موحدة وسجل مراجعة (Audit Trail)',
            ],
            purpose: `تستبدل الأدوات المتفرقة (${params.existingTools || 'الجداول والدفاتر'}) بمصدر حقيقة مركزي واحد.`,
          },
          {
            layer: 'طبقة الذكاء والأتمتة',
            components: [
              recommendedIds.has('ai-business-automation') ? 'أتمتة مسارات العمل والتنبيهات الذكية' : 'لوحات مؤشرات الأداء والتقارير اللحظية',
              'ربط إشعارات وتواصل واتساب',
            ],
            purpose: 'تحوّل البيانات التشغيلية إلى قرارات سريعة وتقلل المتابعة اليدوية المتكررة.',
          },
        ]
      : [
          {
            layer: 'Experience & Access Layer',
            components: [
              recommendedIds.has('mobile-applications') ? 'Responsive Web Portal + Mobile App' : 'Responsive Executive Web Interface',
              'Role-Based Permissions & Clean UI/UX System',
            ],
            purpose: `Delivers fast, intuitive daily control tailored for ${params.businessType || 'your organization'}.`,
          },
          {
            layer: 'Core Operational Engine',
            components: [
              recommendedIds.has('erp-systems') ? 'Synchronized ERP & Inventory Core' : 'Customized Business Workflow Engine',
              'Centralized Database & Audit Trail',
            ],
            purpose: `Replaces fragmented tools (${params.existingTools || 'spreadsheets & manual logs'}) with one unified source of truth.`,
          },
          {
            layer: 'Intelligence & Automation Layer',
            components: [
              recommendedIds.has('ai-business-automation') ? 'AI Workflow & Alert Automation' : 'Executive Reporting & KPI Dashboards',
              'WhatsApp / Notification Escalation Hooks',
            ],
            purpose: 'Turns operational data into actionable clarity and eliminates repetitive manual follow-ups.',
          },
        ];

  const recommendedNextSteps =
    lang === 'ar'
      ? [
          'مراجعة هذا المخطط مع م. تميم حماد في جلسة استكشاف (بدون أي دفعة مقدمة).',
          'اعتماد الوحدات الدقيقة وصلاحيات المستخدمين أثناء مرحلة التخطيط.',
          'مراجعة النماذج الأولية للواجهات قبل بدء التطوير البرمجي.',
          'تجربة النظام بالكامل خلال فترة الاختبار المجانية (أسبوع فأكثر) بعد الاكتمال.',
        ]
      : [
          'Review this blueprint with ENG. Tameem Hammad in a Discovery conversation (zero advance deposit required).',
          'Finalize exact module boundaries, user roles, and integration priorities during Planning.',
          'Validate interactive UI/UX wireframes before core engineering begins.',
          'Evaluate the finished product during NUBARMIJ’s free 1+ week testing period after completion.',
        ];

  const whatsappSummary =
    lang === 'ar'
      ? [
          `أهلاً فريق نبرمج، لقد أجريت فحص Business DNA على الموقع:`,
          `• نوع النشاط: ${params.businessType}`,
          `• التحديات: ${params.challenges.join('، ')}`,
          `• الأدوات الحالية: ${params.existingTools}`,
          `• الأهداف: ${params.goals.join('، ')}`,
          `• الخدمات المرشحة: ${recommendedServices.map((s) => s.title).join('، ')}`,
          `أود مناقشة بناء هذه المعمارية مع م. تميم حماد.`,
        ].join('\n')
      : [
          `Hello NUBARMIJ Team, I completed the Business DNA Scanner:`,
          `• Business Type: ${params.businessType}`,
          `• Challenges: ${params.challenges.join(', ')}`,
          `• Existing Tools: ${params.existingTools}`,
          `• Primary Goals: ${params.goals.join(', ')}`,
          `• Recommended Blueprint Services: ${recommendedServices.map((s) => s.title).join(', ')}`,
          `I would like to discuss building this architecture with ENG. Tameem Hammad.`,
        ].join('\n');

  return {
    businessType: params.businessType,
    identifiedChallenges: params.challenges,
    recommendedServices,
    suggestedArchitecture,
    recommendedNextSteps,
    whatsappSummary,
  };
}

export function generateStructuredBrief(ideaText: string, uiLang: Lang = 'en'): StructuredProjectBrief {
  const clean = ideaText.trim();
  const hasArabicChars = /[\u0600-\u06FF]/.test(clean);
  const lang: Lang = hasArabicChars ? 'ar' : uiLang;
  const lower = clean.toLowerCase();
  const memoryUpdate = extractMemoryUpdates(clean, loadVisitorMemory(), lang);
  saveVisitorMemory(memoryUpdate);

  const isAr = lang === 'ar';
  const modules: string[] = [isAr ? 'نظام الدخول وصلاحيات المستخدمين الأساسية' : 'Core Authentication & Role Permissions'];
  const tech: string[] = [
    isAr ? 'واجهات أمامية حديثة بـ TypeScript و React' : 'Modern TypeScript / React Frontend',
    isAr ? 'معمارية API وقواعد بيانات علائقية قابلة للتوسع' : 'Scalable API & Relational Database Architecture',
  ];
  const features: string[] = [
    isAr ? 'لوحة متابعة تشغيلية موحدة برؤية لحظية' : 'Unified operational dashboard with real-time status visibility',
  ];

  if (/(inventory|stock|warehouse|pharmacy|product|batch|expiry|مخزون|مخزن|مستودع|صيدلي|صلاحية|منتج)/i.test(lower)) {
    modules.push(isAr ? 'وحدة المخزون والمستودعات وتتبع التشغيلات' : 'Inventory, Warehouse & Batch Tracking Module');
    features.push(isAr ? 'أرصدة لحظية وتنبيهات النواقص وسجل الحركات' : 'Real-time stock levels, low-stock alerts, and movement history');
  }
  if (/(erp|account|invoice|finance|billing|payment|pos|sales|purchase|فواتير|حسابات|كاشير|مبيعات|مشتريات|مالي|erp)/i.test(lower)) {
    modules.push(isAr ? 'وحدة المبيعات والفوترة والحسابات المالية' : 'Sales, Invoicing & Financial Ledger Module');
    features.push(isAr ? 'فوترة آلية ومتابعة أرصدة العملاء والموردين والهوامش' : 'Automated invoicing, supplier/client balances, and margin reporting');
  }
  if (/(customer|client|patient|booking|appointment|crm|order|عميل|عملاء|مريض|مرضى|حجز|مواعيد|طلبات)/i.test(lower)) {
    modules.push(isAr ? 'بوابة العملاء وإدارة الطلبات والحجوزات' : 'Customer / Client Portal & Order Workflow');
    features.push(isAr ? 'ملفات عملاء منظمة وجدولة طلبات/مواعيد ومتابعة الحالة' : 'Structured customer profiles, requests/bookings, and status tracking');
  }
  if (/(mobile|android|ios|app|field|delivery|موبايل|تطبيق|أندرويد|ايفون|مندوب|توصيل)/i.test(lower)) {
    modules.push(isAr ? 'تطبيق موبايل متكامل مع النظام' : 'Cross-Platform Mobile Application');
    tech.push(isAr ? 'طبقة تطبيق موبايل متزامنة لحظياً' : 'Synchronized Mobile Client Layer');
    features.push(isAr ? 'وصول سريع عبر الهاتف للعملاء أو فرق الميدان' : 'On-the-go mobile access for customers or field teams');
  }
  if (/(ai|automat|smart|chatbot|whatsapp|recommend|predict|ذكاء|أتمتة|واتساب|تلقائي|توصيات)/i.test(lower)) {
    modules.push(isAr ? 'محرك الذكاء الاصطناعي وأتمتة المهام' : 'AI & Workflow Automation Engine');
    tech.push(isAr ? 'ذكاء اصطناعي موثق المعرفة ومحفزات أتمتة' : 'Verified Knowledge AI & Automated Task Triggers');
    features.push(isAr ? 'توجيه ذكي للطلبات وملخصات وتنبيهات تلقائية' : 'Intelligent request routing, automated summaries, and operational triggers');
  }
  if (/(website|portfolio|landing|brand|seo|موقع|تعريفي|بورتفوليو|هوية)/i.test(lower)) {
    modules.push(isAr ? 'موقع تعريفي فخم وجذب عملاء' : 'Brand Showcase & Conversion Website');
    tech.push(isAr ? 'موقع ويب سريع مهيأ لمحركات البحث والحركة ثلاثية الأبعاد' : 'SEO-Optimized Motion & 3D Web Showcase');
    features.push(isAr ? 'عرض احترافي للعلامة التجارية مع ربط مباشر بواتساب' : 'High-impact brand presentation with direct WhatsApp lead capture');
  }

  if (modules.length === 1) {
    modules.push(
      isAr ? 'محرك سير عمل مخصص للأعمال' : 'Customized Business Workflow Engine',
      isAr ? 'وحدة التقارير والتحليلات التنفيذية' : 'Executive Reporting & Analytics Module',
    );
    features.push(
      isAr ? 'مسارات تشغيل مفصلة لهيكل فريقك' : 'Tailored operational pipelines aligned with your team structure',
      isAr ? 'تقارير أداء قابلة للتصدير والمراجعة' : 'Exportable business performance reports',
    );
  }

  const businessObjectives = isAr
    ? [
        `توحيد العمليات الأساسية${memoryUpdate.businessType ? ` لنشاط (${memoryUpdate.businessType})` : ''} في نظام واحد قوي.`,
        'إلغاء الأخطاء اليدوية وتشتت جداول البيانات المتفرقة.',
        'بناء أساس رقمي قابل للتوسع مدعوم بضمان الخدمة مدى الحياة من نبرمج.',
      ]
    : [
        `Consolidate core operations${memoryUpdate.businessType ? ` for your ${memoryUpdate.businessType}` : ''} into one unified system.`,
        'Eliminate manual errors, fragmented spreadsheets, and operational bottlenecks.',
        'Establish a scalable digital foundation backed by NUBARMIJ’s Lifetime Service Warranty.',
      ];

  const importantQuestions = isAr
    ? [
        'كم عدد الأدوار الوظيفية أو الأقسام أو الفروع التي ستستخدم النظام؟',
        'هل توجد ملفات إكسل أو قواعد بيانات قديمة تحتاج للترحيل أو الربط؟',
        'هل تحتاجون دعماً ثنائي اللغة (العربية والإنجليزية) في الشاشات والفواتير؟',
        'ما أهم التقارير اليومية التي تحتاجها الإدارة لمتابعة الأداء؟',
      ]
    : [
        'How many user roles, departments, or branches will access the system?',
        'Are there existing spreadsheets, legacy databases, or third-party tools to migrate or integrate?',
        'Do you require multi-language support (e.g., Arabic & English) across interfaces and invoices?',
        'What are the critical operational reports your management team needs daily?',
      ];

  const recommendedNextSteps = isAr
    ? [
        'إرسال هذا الملخص إلى م. تميم حماد عبر واتساب لبدء جلسة الاستكشاف.',
        'تحديد النطاق التفصيلي والوحدات والخطة التقنية (بدون أي مقدم مالي).',
        'مراجعة واعتماد تصميمات UI/UX قبل التطوير وفترة الاختبار المجانية (أسبوع+).',
      ]
    : [
        'Send this structured brief to ENG. Tameem Hammad via WhatsApp for an initial Discovery review.',
        'Refine exact module scope and technical plan (with zero advance deposit required).',
        'Approve UI/UX wireframes before full engineering and the free 1+ week testing period.',
      ];

  const whatsappText = isAr
    ? [
        `أهلاً م. تميم / فريق نبرمج،`,
        `إليك ملخص المشروع الذكي الذي أنشأته على منصة نبرمج:`,
        ``,
        `*فكرة المشروع:* ${clean}`,
        `*الوحدات المطلوبة:* ${modules.join('، ')}`,
        `*الأهداف الرئيسية:* ${businessObjectives.join(' | ')}`,
        ``,
        `لنتواصل لمناقشة تفاصيل المشروع.`,
      ].join('\n')
    : [
        `Hello ENG. Tameem / NUBARMIJ Team,`,
        `Here is my Smart Project Brief generated on the NUBARMIJ platform:`,
        ``,
        `*Project Idea:* ${clean}`,
        `*Required Modules:* ${modules.join(', ')}`,
        `*Key Objectives:* ${businessObjectives.join(' | ')}`,
        ``,
        `Let's schedule a Discovery discussion.`,
      ].join('\n');

  return {
    projectOverview: clean,
    businessObjectives,
    mainFeatures: features,
    requiredModules: modules,
    suggestedTechnologies: tech,
    importantQuestions,
    recommendedNextSteps,
    whatsappText,
  };
}

export { buildWhatsAppLink };
