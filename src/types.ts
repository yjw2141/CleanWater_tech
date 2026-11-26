export type PageRoute =
  | 'home'
  | 'ro-solutions'
  | 'maintenance-om'
  | 'case-studies'
  | 'specs-docs'
  | 'support';

export type ModalType =
  | null
  | 'warranty'
  | 'privacy-policy'
  | 'terms-of-service'
  | 'safety-guide'
  | 'portal';

export interface TelemetrySite {
  id: string;
  code: string;
  name: string;
  location: string;
  uptime: string;
  statusLabel: string;
  flowRate: string;
  tdsRejection: string;
  differentialPressure: string;
  dpNumeric: number;
  recoveryRate: number;
  temperatureC: number;
  feedConductivity: number;
  permeateConductivity: number;
  lastCipDate: string;
  nextScheduledCip: string;
  dpHistory: { day: string; dp: number; normalizedFlow: number }[];
}

export interface ProcessStage {
  step: string;
  title: string;
  subtitle: string;
  metric: string;
  accent: 'neutral' | 'primary' | 'tertiary';
  details: string;
  sensors: string[];
  targetSpec: string;
}

export interface ServiceItem {
  id: string;
  icon: string;
  accent: 'primary' | 'tertiary';
  title: string;
  description: string;
  linkLabel: string;
  targetRoute: PageRoute;
  deliverables: string[];
}

export interface CaseStudy {
  id: string;
  industry: '반도체·전자' | '제약·바이오' | '발전·해수담수화' | '식품·정밀화학';
  badge: string;
  client: string;
  issue: string;
  action: string;
  savings: string;
  bottomMetric: string;
  bottomStatus: string;
  beforeStats: { label: string; value: string }[];
  afterStats: { label: string; value: string }[];
  engineeringSummary: string;
}

export interface Testimonial {
  initial: string;
  accent: 'primary' | 'tertiary';
  quote: string;
  name: string;
  company: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface SolutionSystem {
  id: string;
  category: string;
  name: string;
  capacityRange: string;
  targetQuality: string;
  recoveryRange: string;
  summary: string;
  keyModules: string[];
  applications: string[];
}

export interface MembraneSpec {
  model: string;
  manufacturer: string;
  category: '초저압 고유량' | '고염제거 순수' | '해수담수화 SWRO' | '고온·위생용';
  diameter: string;
  activeArea: string;
  permeateFlow: string;
  saltRejection: string;
  maxPressure: string;
  phRange: string;
}

export interface RegionalHub {
  region: string;
  centerName: string;
  responseSla: string;
  coverage: string;
  mobileUnits: number;
  leadEngineer: string;
}

export interface AuditSubmission {
  id: string;
  company: string;
  contactName: string;
  phone: string;
  email: string;
  systemType: string;
  details: string;
  submittedAt: string;
}
