import type {
  ClassificationCandidate,
  ClassificationResult,
  ContractModuleId,
  ContractRecord,
  RiskLevel,
} from '../types/clm';

interface Rule {
  term: string;
  weight: number;
  label?: string;
}

const MODULE_RULES: Record<ContractModuleId, Rule[]> = {
  jugadores: [
    { term: 'futbolista', weight: 12, label: 'Futbolista profesional' },
    { term: 'jugador', weight: 10, label: 'Jugador' },
    { term: 'derechos deportivos', weight: 14, label: 'Derechos deportivos' },
    { term: 'derechos federativos', weight: 14, label: 'Derechos federativos' },
    { term: 'derechos de imagen', weight: 8, label: 'Derechos de imagen' },
    { term: 'ligapro', weight: 10, label: 'LigaPro' },
    { term: 'fef', weight: 9, label: 'FEF' },
    { term: 'fifa', weight: 8, label: 'Normativa FIFA' },
    { term: 'clausula de rescision', weight: 11, label: 'Cláusula de rescisión' },
    { term: 'prestamo deportivo', weight: 11, label: 'Préstamo deportivo' },
    { term: 'cesion temporal', weight: 11, label: 'Cesión temporal' },
    { term: 'transferencia', weight: 8, label: 'Transferencia / Pase' },
    { term: 'plantel profesional', weight: 12, label: 'Plantel profesional' },
    { term: 'prima por rendimiento', weight: 10, label: 'Prima por rendimiento' },
    { term: 'goles', weight: 7, label: 'Bonos por goles/partidos' },
    { term: 'temporada', weight: 6, label: 'Temporada deportiva' },
    { term: 'pase internacional', weight: 12, label: 'CTI / Pase internacional' },
    { term: 'delantero', weight: 6 },
    { term: 'mediocampista', weight: 6 },
    { term: 'defensa', weight: 5 },
    { term: 'arquero', weight: 6 },
  ],
  auspicios: [
    { term: 'auspicio', weight: 14, label: 'Contrato de auspicio' },
    { term: 'auspiciante', weight: 14, label: 'Auspiciante' },
    { term: 'patrocinio', weight: 13, label: 'Patrocinio' },
    { term: 'patrocinador', weight: 13, label: 'Patrocinador' },
    { term: 'sponsor', weight: 12, label: 'Sponsor oficial' },
    { term: 'camiseta oficial', weight: 12, label: 'Presencia en camiseta' },
    { term: 'camiseta', weight: 7, label: 'Indumentaria / Camiseta' },
    { term: 'vallas', weight: 10, label: 'Vallas publicitarias' },
    { term: 'led', weight: 7, label: 'Pantallas LED' },
    { term: 'estadio monumental', weight: 6, label: 'Estadio Monumental' },
    { term: 'activacion', weight: 9, label: 'Activaciones de marca' },
    { term: 'exclusividad comercial', weight: 10, label: 'Exclusividad de categoría' },
    { term: 'visibilidad de marca', weight: 11, label: 'Visibilidad de marca' },
    { term: 'naming', weight: 10, label: 'Naming rights' },
    { term: 'publicidad', weight: 8, label: 'Publicidad institucional' },
    { term: 'indumentaria', weight: 7, label: 'Indumentaria oficial' },
  ],
  administradores: [
    { term: 'administrador', weight: 13, label: 'Cargo de Administrador' },
    { term: 'gerente general', weight: 14, label: 'Gerente General' },
    { term: 'director deportivo', weight: 13, label: 'Director Deportivo' },
    { term: 'director tecnico', weight: 12, label: 'Director Técnico' },
    { term: 'cuerpo tecnico', weight: 11, label: 'Cuerpo Técnico' },
    { term: 'director financiero', weight: 12, label: 'Director Financiero' },
    { term: 'alta direccion', weight: 11, label: 'Alta Dirección' },
    { term: 'gerencia', weight: 9, label: 'Gerencia ejecutiva' },
    { term: 'representacion legal', weight: 10, label: 'Representación legal' },
    { term: 'poder especial', weight: 9, label: 'Poder / Mandato' },
    { term: 'mandato', weight: 8, label: 'Mandato administrativo' },
    { term: 'directorio', weight: 7, label: 'Directorio BSC' },
    { term: 'confidencialidad ejecutiva', weight: 10, label: 'Confidencialidad ejecutiva' },
    { term: 'servicios profesionales directivos', weight: 12, label: 'Servicios directivos' },
  ],
  creditos: [
    { term: 'credito', weight: 12, label: 'Operación de crédito' },
    { term: 'linea de credito', weight: 14, label: 'Línea de crédito' },
    { term: 'prestamo bancario', weight: 14, label: 'Préstamo bancario' },
    { term: 'mutuo', weight: 12, label: 'Contrato de mutuo' },
    { term: 'pagare', weight: 11, label: 'Pagaré a la orden' },
    { term: 'fideicomiso', weight: 12, label: 'Fideicomiso financiero' },
    { term: 'tasa de interes', weight: 13, label: 'Tasa de interés' },
    { term: 'desembolso', weight: 11, label: 'Desembolso bancario' },
    { term: 'institucion financiera', weight: 12, label: 'Institución financiera' },
    { term: 'banco', weight: 8, label: 'Entidad bancaria' },
    { term: 'cooperativa', weight: 9, label: 'Cooperativa financiera' },
    { term: 'garantia prendaria', weight: 11, label: 'Garantía prendaria' },
    { term: 'hipoteca', weight: 11, label: 'Garantía hipotecaria' },
    { term: 'capital e intereses', weight: 11, label: 'Capital e intereses' },
    { term: 'covenants', weight: 11, label: 'Covenants financieros' },
  ],
  licencias: [
    { term: 'licencia', weight: 13, label: 'Contrato de licencia' },
    { term: 'licenciamiento', weight: 14, label: 'Licenciamiento' },
    { term: 'licenciante', weight: 14, label: 'Licenciante' },
    { term: 'licenciatario', weight: 14, label: 'Licenciatario' },
    { term: 'propiedad intelectual', weight: 12, label: 'Propiedad intelectual' },
    { term: 'uso de marca', weight: 12, label: 'Uso de marca BSC' },
    { term: 'escudo oficial', weight: 11, label: 'Uso de escudo oficial' },
    { term: 'merchandising', weight: 12, label: 'Merchandising oficial' },
    { term: 'regalias', weight: 11, label: 'Pago de regalías' },
    { term: 'royalties', weight: 11, label: 'Royalties' },
    { term: 'senadi', weight: 12, label: 'Registro SENADI' },
    { term: 'software', weight: 10, label: 'Licencia de software' },
    { term: 'saas', weight: 11, label: 'Suscripción SaaS' },
    { term: 'productos oficiales', weight: 10, label: 'Productos oficiales' },
  ],
  acuerdos_pagos: [
    { term: 'acuerdo de pago', weight: 16, label: 'Acuerdo de pago' },
    { term: 'acuerdos de pago', weight: 16, label: 'Acuerdo de pago' },
    { term: 'convenio de pago', weight: 16, label: 'Convenio de pago' },
    { term: 'reconocimiento de deuda', weight: 15, label: 'Reconocimiento de deuda' },
    { term: 'tabla de amortizacion', weight: 11, label: 'Tabla de amortización' },
    { term: 'cuotas vencidas', weight: 13, label: 'Cuotas vencidas' },
    { term: 'saldo insoluto', weight: 13, label: 'Saldo insoluto' },
    { term: 'finiquito', weight: 12, label: 'Acta de finiquito' },
    { term: 'cronograma de pagos', weight: 12, label: 'Cronograma de pagos' },
    { term: 'obligaciones pendientes', weight: 12, label: 'Obligaciones pendientes' },
    { term: 'reprogramacion', weight: 11, label: 'Reprogramación de deuda' },
    { term: 'acreedor', weight: 10, label: 'Acreedor' },
    { term: 'levantamiento de prohibicion', weight: 13, label: 'Levantamiento de sanción' },
    { term: 'liquidacion de haberes', weight: 11, label: 'Liquidación de haberes' },
  ],
  proveedores: [
    { term: 'proveedor', weight: 14, label: 'Contrato de proveedor' },
    { term: 'suministro', weight: 12, label: 'Suministro de bienes' },
    { term: 'prestacion de servicios', weight: 11, label: 'Prestación de servicios' },
    { term: 'mantenimiento', weight: 10, label: 'Mantenimiento operativo' },
    { term: 'cesped', weight: 11, label: 'Cuidado de césped' },
    { term: 'seguridad privada', weight: 12, label: 'Seguridad y vigilancia' },
    { term: 'limpieza', weight: 10, label: 'Servicios de limpieza' },
    { term: 'orden de compra', weight: 10, label: 'Orden de compra' },
    { term: 'insumos', weight: 10, label: 'Insumos operativos' },
    { term: 'logistica', weight: 9, label: 'Logística y traslados' },
    { term: 'hoteleria', weight: 10, label: 'Hotelería y concentración' },
    { term: 'catering', weight: 10, label: 'Alimentación / Catering' },
    { term: 'nivel de servicio', weight: 10, label: 'Acuerdo SLA' },
    { term: 'facturacion mensual', weight: 8, label: 'Facturación mensual' },
    { term: 'equipamiento medico', weight: 10, label: 'Equipamiento médico' },
  ],
};

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parseMonetaryValue(text: string): number {
  const patterns = [
    /(?:USD|US\$|\$)\s*([0-9]{1,3}(?:[.,][0-9]{3})*(?:[.,][0-9]{2})?|[0-9]+(?:[.,][0-9]{2})?)/gi,
    /([0-9]{1,3}(?:[.,][0-9]{3})*(?:[.,][0-9]{2})?)\s*(?:dolares|dólares|usd)/gi,
  ];
  let maxVal = 0;
  for (const regex of patterns) {
    let match: RegExpExecArray | null;
    while ((match = regex.exec(text)) !== null) {
      let raw = match[1].trim();
      // Normalize thousands and decimals cleanly
      if (/^\d{1,3}(\.\d{3})+(,\d{2})?$/.test(raw)) {
        raw = raw.replace(/\./g, '').replace(',', '.');
      } else if (/^\d{1,3}(,\d{3})+(\.\d{2})?$/.test(raw)) {
        raw = raw.replace(/,/g, '');
      } else {
        raw = raw.replace(',', '.');
      }
      const num = parseFloat(raw);
      if (!Number.isNaN(num) && num > maxVal && num < 500_000_000) {
        maxVal = num;
      }
    }
  }
  return Math.round(maxVal);
}

const SPANISH_MONTHS: Record<string, string> = {
  enero: '01',
  febrero: '02',
  marzo: '03',
  abril: '04',
  mayo: '05',
  junio: '06',
  julio: '07',
  agosto: '08',
  septiembre: '09',
  setiembre: '09',
  octubre: '10',
  noviembre: '11',
  diciembre: '12',
};

function extractDates(text: string): { start: string; end: string } {
  const found: string[] = [];

  // ISO YYYY-MM-DD
  const isoMatches = text.match(/\b(202[0-9]|203[0-5])-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])\b/g);
  if (isoMatches) {
    found.push(...isoMatches);
  }

  // DD/MM/YYYY or DD-MM-YYYY
  const dmyRegex = /\b(0?[1-9]|[12][0-9]|3[01])[/-](0?[1-9]|1[0-2])[/-](202[0-9]|203[0-5])\b/g;
  let m: RegExpExecArray | null;
  while ((m = dmyRegex.exec(text)) !== null) {
    const day = m[1].padStart(2, '0');
    const month = m[2].padStart(2, '0');
    found.push(`${m[3]}-${month}-${day}`);
  }

  // Spanish textual dates: "15 de enero de 2026"
  const textDateRegex =
    /\b(0?[1-9]|[12][0-9]|3[01])\s+de\s+(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)\s+(?:de|del)\s+(202[0-9]|203[0-5])\b/gi;
  while ((m = textDateRegex.exec(normalizeText(text))) !== null) {
    const day = m[1].padStart(2, '0');
    const month = SPANISH_MONTHS[m[2]];
    if (month) found.push(`${m[3]}-${month}-${day}`);
  }

  const unique = Array.from(new Set(found)).sort();
  if (unique.length >= 2) {
    return { start: unique[0], end: unique[unique.length - 1] };
  }
  if (unique.length === 1) {
    const startYear = parseInt(unique[0].slice(0, 4), 10);
    return { start: unique[0], end: `${startYear + 1}${unique[0].slice(4)}` };
  }
  return { start: '2026-01-15', end: '2027-01-15' };
}

function extractCounterparty(text: string, fileName?: string): string {
  const patterns = [
    /(?:CONTRAPARTE|CONTRATISTA|EL JUGADOR|EL FUTBOLISTA|EL AUSPICIANTE|PATROCINADOR|LICENCIATARIO|EL PROVEEDOR|EL ACREEDOR|ENTIDAD FINANCIERA|INSTITUCI[OÓ]N FINANCIERA|EL ADMINISTRADOR)\s*:\s*([^\n,;]{3,75})/i,
    /entre\s+Barcelona Sporting Club[^,\n]*?\by\b\s+(?:el\s+señor\s+|la\s+compañía\s+|la\s+empresa\s+|el\s+banco\s+)?([A-ZÁÉÍÓÚÑ][^\n,;]{3,65})/i,
    /suscrito\s+(?:con|por)\s+([A-ZÁÉÍÓÚÑ][^\n,;]{3,60})/i,
  ];
  for (const regex of patterns) {
    const match = text.match(regex);
    if (match?.[1]) {
      return match[1]
        .trim()
        .replace(/\.\s*$/, '')
        .replace(/\s+(?:con\s+RUC|con\s+C[eé]dula|en\s+calidad).*$/i, '')
        .replace(/\s+/g, ' ');
    }
  }
  if (fileName) {
    const clean = fileName
      .replace(/\.[^.]+$/, '')
      .replace(/[_-]+/g, ' ')
      .replace(/contrato|acuerdo|convenio|bsc|barcelona/gi, '')
      .trim();
    if (clean.length > 3) {
      return clean.replace(/\b\w/g, (c) => c.toUpperCase());
    }
  }
  return 'Contraparte por confirmar';
}

function extractCounterpartyId(text: string): string {
  const rucMatch = text.match(/\b(\d{10}001)\b/);
  if (rucMatch) return `RUC ${rucMatch[1]}`;
  const cedMatch = text.match(/(?:c[eé]dula|ruc|pasaporte|ci)\s*(?:no\.?|n[uú]mero|#|:)?\s*([A-Z0-9-]{7,15})/i);
  if (cedMatch) return cedMatch[1].trim();
  return 'Pendiente verificación';
}

function extractClauses(normText: string): string[] {
  const clauseChecks: Array<[string, string]> = [
    ['rescision|terminacion anticipada', 'Cláusula de Rescisión / Terminación'],
    ['exclusividad', 'Exclusividad Comercial o Deportiva'],
    ['confidencialidad|reserva', 'Confidencialidad y Reserva'],
    ['mora|penalidad|multa|interes moratorio', 'Penalidades y Mora'],
    ['arbitraje|camara de comercio|jurisdiccion|tas|fifa', 'Jurisdicción / Arbitraje / TAS-FIFA'],
    ['garantia|fianza|poliza|hipoteca|prenda', 'Garantías y Pólizas'],
    ['renovacion automatica|prorroga', 'Renovación / Prórroga'],
    ['derechos de imagen|propiedad intelectual|marca', 'Propiedad Intelectual / Imagen'],
  ];
  const found: string[] = [];
  for (const [pattern, label] of clauseChecks) {
    if (new RegExp(pattern, 'i').test(normText)) {
      found.push(label);
    }
  }
  return found.length > 0 ? found : ['Cláusula General de Objeto y Plazo'];
}

function inferRisk(normText: string, valueUSD: number): RiskLevel {
  let riskPoints = 0;
  if (valueUSD >= 300000) riskPoints += 2;
  else if (valueUSD >= 80000) riskPoints += 1;

  const highRiskKeywords = [
    'prohibicion de fichar',
    'embargo',
    'garantia hipotecaria',
    'fideicomiso',
    'rescision unilateral',
    'indemnizacion',
    'tas',
    'mora',
    'incumplimiento grave',
  ];
  for (const kw of highRiskKeywords) {
    if (normText.includes(kw)) riskPoints += 1;
  }

  if (riskPoints >= 3) return 'alto';
  if (riskPoints >= 1) return 'medio';
  return 'bajo';
}

function inferFrequency(normText: string): ContractRecord['paymentFrequency'] {
  if (/mensual|cada mes|haberes mensuales/i.test(normText)) return 'Mensual';
  if (/cuota|amortizacion|cronograma/i.test(normText)) return 'Cuotas';
  if (/trimestral/i.test(normText)) return 'Trimestral';
  if (/objetivo|prima|rendimiento|campeonato/i.test(normText)) return 'Por objetivos';
  if (/anual|temporada/i.test(normText)) return 'Anual';
  return 'Único';
}

export function classifyContractText(rawText: string, fileName?: string): ClassificationResult {
  const combined = `${fileName ?? ''}\n${rawText}`;
  const norm = normalizeText(combined);
  const normFile = normalizeText(fileName ?? '');

  const rawScores: Array<{
    moduleId: ContractModuleId;
    score: number;
    matchedTerms: string[];
  }> = [];

  (Object.keys(MODULE_RULES) as ContractModuleId[]).forEach((moduleId) => {
    let score = 0;
    const matched = new Set<string>();

    for (const rule of MODULE_RULES[moduleId]) {
      const regex = new RegExp(`\\b${escapeRegex(rule.term)}\\b`, 'gi');
      const bodyMatches = norm.match(regex);
      if (bodyMatches && bodyMatches.length > 0) {
        const occurrences = Math.min(bodyMatches.length, 4);
        score += rule.weight + (occurrences - 1) * 2;
        matched.add(rule.label ?? rule.term);
      }
      if (normFile && normFile.includes(rule.term)) {
        score += Math.round(rule.weight * 0.7);
        matched.add(rule.label ?? rule.term);
      }
    }

    rawScores.push({
      moduleId,
      score,
      matchedTerms: Array.from(matched),
    });
  });

  rawScores.sort((a, b) => b.score - a.score);
  const totalScore = rawScores.reduce((acc, item) => acc + item.score, 0);
  const top = rawScores[0];

  const candidates: ClassificationCandidate[] = rawScores.map((item) => {
    const conf =
      totalScore > 0
        ? Math.min(99, Math.max(4, Math.round((item.score / totalScore) * 100)))
        : item.moduleId === 'proveedores'
          ? 25
          : 12;
    return {
      moduleId: item.moduleId,
      score: item.score,
      confidence: conf,
      matchedTerms: item.matchedTerms,
    };
  });

  // Boost top confidence cleanly when there is a decisive lead
  const second = rawScores[1];
  let finalConfidence = candidates[0].confidence;
  if (top.score > 0 && second) {
    const margin = top.score - second.score;
    if (margin >= 25) finalConfidence = Math.min(98, Math.max(finalConfidence, 88));
    else if (margin >= 12) finalConfidence = Math.min(93, Math.max(finalConfidence, 76));
    else if (top.score >= 10) finalConfidence = Math.max(finalConfidence, 62);
  } else if (top.score === 0) {
    finalConfidence = 35;
  }

  candidates[0].confidence = finalConfidence;

  const valueUSD = parseMonetaryValue(rawText);
  const dates = extractDates(rawText);
  const counterparty = extractCounterparty(rawText, fileName);
  const counterpartyId = extractCounterpartyId(rawText);
  const extractedClauses = extractClauses(norm);
  const suggestedRisk = inferRisk(norm, valueUSD);
  const suggestedFrequency = inferFrequency(norm);

  const firstLine = rawText
    .split('\n')
    .map((l) => l.trim())
    .find((l) => l.length > 8 && l.length < 95);

  const extractedTitle =
    firstLine && /contrato|convenio|acuerdo|licencia|pagare|auspicio/i.test(firstLine)
      ? firstLine.replace(/[:.]+$/, '')
      : fileName
        ? fileName.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ')
        : `Contrato — ${counterparty}`;

  return {
    predictedModule: top.moduleId,
    confidence: finalConfidence,
    candidates,
    matchedTerms: top.matchedTerms,
    extractedTitle,
    extractedCounterparty: counterparty,
    extractedCounterpartyId: counterpartyId,
    extractedValueUSD: valueUSD,
    extractedStartDate: dates.start,
    extractedEndDate: dates.end,
    extractedClauses,
    suggestedRisk,
    suggestedFrequency,
  };
}
