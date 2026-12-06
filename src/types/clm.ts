export type ContractModuleId =
  | 'jugadores'
  | 'auspicios'
  | 'administradores'
  | 'creditos'
  | 'licencias'
  | 'acuerdos_pagos'
  | 'proveedores';

export type ContractStage =
  | 'borrador'
  | 'revision_legal'
  | 'aprobacion_financiera'
  | 'firma_directiva'
  | 'vigente'
  | 'por_vencer'
  | 'finalizado';

export type RiskLevel = 'bajo' | 'medio' | 'alto';

export interface AuditEvent {
  id: string;
  date: string;
  actor: string;
  action: string;
  note: string;
  stage?: ContractStage;
}

export interface ContractRecord {
  id: string;
  code: string;
  title: string;
  moduleId: ContractModuleId;
  counterparty: string;
  counterpartyId: string;
  valueUSD: number;
  paymentFrequency: 'Mensual' | 'Trimestral' | 'Anual' | 'Cuotas' | 'Único' | 'Por objetivos';
  startDate: string;
  endDate: string;
  stage: ContractStage;
  riskLevel: RiskLevel;
  owner: string;
  fileName?: string;
  fileType?: string;
  fileSize?: number;
  rawText: string;
  extractedClauses: string[];
  classificationConfidence: number;
  classificationReasons: string[];
  autoRenew: boolean;
  notes: string;
  auditTrail: AuditEvent[];
  createdAt: string;
  updatedAt: string;
}

export interface ModuleConfig {
  id: ContractModuleId;
  number: number;
  name: string;
  shortName: string;
  codePrefix: string;
  description: string;
  legalFocus: string;
  defaultOwner: string;
  accentColor: string;
  sampleHint: string;
}

export interface ClassificationCandidate {
  moduleId: ContractModuleId;
  score: number;
  confidence: number;
  matchedTerms: string[];
}

export interface ClassificationResult {
  predictedModule: ContractModuleId;
  confidence: number;
  candidates: ClassificationCandidate[];
  matchedTerms: string[];
  extractedTitle: string;
  extractedCounterparty: string;
  extractedCounterpartyId: string;
  extractedValueUSD: number;
  extractedStartDate: string;
  extractedEndDate: string;
  extractedClauses: string[];
  suggestedRisk: RiskLevel;
  suggestedFrequency: ContractRecord['paymentFrequency'];
}
