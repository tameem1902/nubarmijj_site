export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'industries'
  | 'expertise'
  | 'process'
  | 'policies'
  | 'labs'
  | 'assistant'
  | 'contact';

export type MascotState =
  | 'IDLE'
  | 'GREETING'
  | 'TYPING'
  | 'THINKING'
  | 'SPEAKING'
  | 'LISTENING'
  | 'HAPPY'
  | 'GOODBYE'
  | 'ATTENTION';

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  tagline: string;
  visualConcept: string;
  description: string;
  capabilities: string[];
  deliverables: string[];
  idealFor: string[];
  visualType:
    | 'ecosystem'
    | 'portfolio'
    | 'browser'
    | 'webapp'
    | 'erp'
    | 'automation'
    | 'mobile'
    | 'uiux';
}

export interface IndustryItem {
  id: string;
  title: string;
  summary: string;
  challenges: string[];
  solutions: string[];
  geometryType:
    | 'logistics'
    | 'hospitality'
    | 'pharma'
    | 'clinic'
    | 'manufacturing'
    | 'trading'
    | 'agriculture'
    | 'custom';
}

export interface ProcessStage {
  step: string;
  id: string;
  title: string;
  summary: string;
  activities: string[];
  clientOutcome: string;
}

export interface PolicyItem {
  id: string;
  category: string;
  title: string;
  highlight: string;
  details: string[];
  importantNote?: string;
}

export interface VisitorMemory {
  visitorName?: string;
  businessType?: string;
  challenges: string[];
  goals: string[];
  interestedServices: string[];
  existingTools?: string;
  projectNotes?: string;
  lastUpdated: string;
}

export interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  timestamp: string;
  quickReplies?: string[];
  whatsappPrefill?: string;
  showContactCard?: boolean;
}

export interface BusinessBlueprint {
  businessType: string;
  identifiedChallenges: string[];
  recommendedServices: ServiceItem[];
  suggestedArchitecture: {
    layer: string;
    components: string[];
    purpose: string;
  }[];
  recommendedNextSteps: string[];
  whatsappSummary: string;
}

export interface StructuredProjectBrief {
  projectOverview: string;
  businessObjectives: string[];
  mainFeatures: string[];
  requiredModules: string[];
  suggestedTechnologies: string[];
  importantQuestions: string[];
  recommendedNextSteps: string[];
  whatsappText: string;
}

