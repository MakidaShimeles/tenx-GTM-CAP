export type PersonaId = 'government' | 'enterprise' | 'reseller';

export interface Persona {
  id: PersonaId;
  emoji: string;
  title: string;
  subtitle: string;
  hook: string;
  challenges: string[];
  dealSize: string;
  salesCycle: string;
  examples: string;
  ctaLabel: string;
}

export interface Competitor {
  id: string;
  name: string;
  tagline: string;
  strength: string;
  gap: string;
  verdict: string;
}

export interface CalcResults {
  persona: PersonaId;
  // gov
  annualKnowledgeDebt?: number;
  debtEliminated?: number;
  currentPlatformCost?: number;
  netROI?: number;
  tenxCost?: number;
  platformSavings?: number;
  annualReportHours?: number;
  annualReportCost?: number;
  // enterprise
  currentHireCost?: number;
  tenxHireCost?: number;
  hireSavings?: number;
  annualGradingSavings?: number;
  additionalGrads?: number;
  // reseller
  wholesaleCost?: number;
  resaleRevenue?: number;
  grossProfit?: number;
  grossMarginPct?: number;
  annualGrossProfit?: number;
  year1Revenue?: number;
  year2Revenue?: number;
  year3Revenue?: number;
}
