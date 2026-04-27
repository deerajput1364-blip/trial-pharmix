
export interface ClinicalTrial {
  trialTitle: string;
  summary: string;
  phase: string;
  keyOutcomes: string;
  status: 'ongoing' | 'completed' | 'discontinued' | 'unknown';
  nctNumber?: string;
}

export interface ChemicalInfo {
  description: string;
  molecularType: string;
  routeOfAdministration: string;
  sourceUrl?: string;
}

export interface Pharmacokinetics {
  molecularWeight: string;
  solubility: string;
  bioavailability: string;
  halfLife: string;
  metabolicRoutes: string;
  cypInteractions: string;
  sourceUrl?: string;
}

export interface EvidenceItem {
  description: string;
  sourceUrl?: string;
}

export interface DrugNews {
  headline: string;
  date: string;
  summary: string;
  sourceName?: string;
  url?: string;
}

export interface PatentInfo {
  status: 'Patented' | 'Generic' | 'Expired' | 'Unknown';
  issueDate?: string;
  expiryDate?: string;
  patentNumber?: string;
}

export interface DrugInfo {
  id: string;
  genericName: string;
  brandNames: string[];
  category: string;
  indications: string[];
  offLabelUses: string[];
  stageOfUse: string;
  mechanismOfAction: string;
  chemicalInfo: ChemicalInfo;
  pharmacokinetics?: Pharmacokinetics;
  patentInfo?: PatentInfo;
  clinicalTrials: ClinicalTrial[];
  benefits: EvidenceItem[];
  risks: EvidenceItem[];
  regulatoryStatus: string;
  regulatorySourceUrl?: string;
  fdaAccessLink?: string;
  summary: string;
  sourceUrls: string[];
  latestNews?: DrugNews[];
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface IntelligenceReport {
  condition: string;
  drugs: DrugInfo[];
  sources: GroundingSource[];
}

export type ViewMode = 'search' | 'report' | 'research' | 'methodology' | 'compare';
