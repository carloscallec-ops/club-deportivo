import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Sparkles,
  UploadCloud,
  X,
} from 'lucide-react';
import { CONTRACT_MODULES, MODULE_MAP } from '../data/modules';
import { SAMPLE_CONTRACTS_TO_CLASSIFY } from '../data/seedContracts';
import type {
  ClassificationResult,
  ContractModuleId,
  ContractRecord,
  ContractStage,
  RiskLevel,
} from '../types/clm';
import { classifyContractText } from '../utils/classifier';
import { parseUploadedContract } from '../utils/fileParser';
import { ModuleIcon } from './BscEmblem';

interface SmartUploadModalProps {
  isOpen: boolean;
  initialFile?: File | null;
  defaultModuleHint?: ContractModuleId;
  existingContracts: ContractRecord[];
  onClose: () => void;
  onSaveContract: (newContract: ContractRecord) => void;
}

export function SmartUploadModal({
  isOpen,
  initialFile,
  defaultModuleHint,
  existingContracts,
  onClose,
  onSaveContract,
}: SmartUploadModalProps) {
  const [rawText, setRawText] = useState('');
  const [fileMeta, setFileMeta] = useState<{
    fileName?: string;
    fileType?: string;
    fileSize?: number;
  }>({});
  const [parseWarning, setParseWarning] = useState<string | undefined>();
  const [isParsing, setIsParsing] = useState(false);

  const [analysis, setAnalysis] = useState<ClassificationResult | null>(null);
  const [selectedModule, setSelectedModule] = useState<ContractModuleId>(
    defaultModuleHint ?? 'jugadores',
  );
  const [title, setTitle] = useState('');
  const [counterparty, setCounterparty] = useState('');
  const [counterpartyId, setCounterpartyId] = useState('');
  const [valueUSD, setValueUSD] = useState<number>(0);
  const [frequency, setFrequency] = useState<ContractRecord['paymentFrequency']>('Mensual');
  const [startDate, setStartDate] = useState('2026-01-15');
  const [endDate, setEndDate] = useState('2027-01-15');
  const [stage, setStage] = useState<ContractStage>('revision_legal');
  const [riskLevel, setRiskLevel] = useState<RiskLevel>('medio');
  const [owner, setOwner] = useState('Abg. Carolina Mendoza');
  const [autoRenew, setAutoRenew] = useState(false);
  const [notes, setNotes] = useState('');

  const runClassification = (text: string, fName?: string) => {
    if (!text.trim() && !fName) return;
    const res = classifyContractText(text, fName);
    setAnalysis(res);
    setSelectedModule(res.predictedModule);
    setTitle(res.extractedTitle);
    setCounterparty(res.extractedCounterparty);
    setCounterpartyId(res.extractedCounterpartyId);
    setValueUSD(res.extractedValueUSD);
    setFrequency(res.suggestedFrequency);
    setStartDate(res.extractedStartDate);
    setEndDate(res.extractedEndDate);
    setRiskLevel(res.suggestedRisk);
    setOwner(MODULE_MAP[res.predictedModule].defaultOwner);
  };

  const handleFile = async (file: File) => {
    setIsParsing(true);
    setParseWarning(undefined);
    const parsed = await parseUploadedContract(file);
    setIsParsing(false);
    setFileMeta({
      fileName: parsed.fileName,
      fileType: parsed.fileType,
      fileSize: parsed.fileSize,
    });
    setRawText(parsed.text);
    setParseWarning(parsed.extractionWarning);
    runClassification(parsed.text || parsed.fileName, parsed.fileName);
  };

  useEffect(() => {
    if (isOpen && initialFile) {
      void handleFile(initialFile);
    } else if (isOpen && defaultModuleHint && !analysis) {
      setSelectedModule(defaultModuleHint);
      setOwner(MODULE_MAP[defaultModuleHint].defaultOwner);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialFile, defaultModuleHint]);

  if (!isOpen) return null;

  const generateNextCode = (modId: ContractModuleId): string => {
    const prefix = MODULE_MAP[modId].codePrefix;
    const count = existingContracts.filter((c) => c.moduleId === modId).length + 1;
    return `${prefix}-2026-${String(count).padStart(3, '0')}`;
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date().toISOString();
    const modName = MODULE_MAP[selectedModule].name;
    const confidence = analysis?.confidence ?? 85;
    const reasons = analysis?.matchedTerms.length
      ? analysis.matchedTerms
      : [`Asignado al módulo ${modName}`];

    const record: ContractRecord = {
      id: `ctr-${Date.now()}`,
      code: generateNextCode(selectedModule),
      title: title.trim() || `Contrato ${modName} — ${counterparty || 'BSC'}`,
      moduleId: selectedModule,
      counterparty: counterparty.trim() || 'Contraparte por confirmar',
      counterpartyId: counterpartyId.trim() || 'Pendiente',
      valueUSD: Number(valueUSD) || 0,
      paymentFrequency: frequency,
      startDate,
      endDate,
      stage,
      riskLevel,
      owner,
      fileName: fileMeta.fileName,
      fileType: fileMeta.fileType,
      fileSize: fileMeta.fileSize,
      rawText: rawText.trim() || `Documento registrado manualmente en el módulo ${modName}.`,
      extractedClauses: analysis?.extractedClauses ?? ['Cláusula General de Objeto y Plazo'],
      classificationConfidence: confidence,
      classificationReasons: reasons,
      autoRenew,
      notes: notes.trim(),
      auditTrail: [
        {
          id: `aud-${Date.now()}`,
          date: now.slice(0, 10),
          actor: owner,
          action: `Clasificado y almacenado en Módulo ${modName}`,
          note: `Confianza automática ${confidence}%. Etapa inicial: ${stage}.`,
          stage,
        },
      ],
      createdAt: now,
      updatedAt: now,
    };

    onSaveContract(record);
    // Reset form
    setRawText('');
    setFileMeta({});
    setAnalysis(null);
    setParseWarning(undefined);
    onClose();
  };

  const loadSample = (sampleIndex: number) => {
    const tpl = SAMPLE_CONTRACTS_TO_CLASSIFY[sampleIndex];
    if (!tpl) return;
    setFileMeta({
      fileName: tpl.fileName,
      fileType: 'text/plain',
      fileSize: tpl.content.length,
    });
    setParseWarning(undefined);
    setRawText(tpl.content);
    runClassification(tpl.content, tpl.fileName);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Subir y Clasificar Contrato">
      <div className="modal-panel">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="module-icon-box" style={{ width: 34, height: 34 }}>
              <Sparkles size={17} />
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: 16.5, fontWeight: 800 }}>
                Smart Import & Clasificador Automático BSC
              </h2>
              <span style={{ fontSize: 12, color: 'var(--bsc-text-muted)' }}>
                Sube un contrato o pega su texto: el sistema detectará a cuál de los 7 módulos pertenece
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              border: 'none',
              background: 'var(--bsc-surface-muted)',
              borderRadius: 6,
              padding: 7,
              cursor: 'pointer',
            }}
            aria-label="Cerrar"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
          <div className="modal-body">
            {/* Step 1: Upload / Paste / Samples */}
            <div style={{ marginBottom: 18 }}>
              <label
                style={{
                  display: 'block',
                  border: '2px dashed #b9bec9',
                  borderRadius: 10,
                  padding: '18px 20px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  background: '#fafafa',
                }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const f = e.dataTransfer.files?.[0];
                  if (f) void handleFile(f);
                }}
              >
                <input
                  type="file"
                  accept=".pdf,.docx,.txt,.md,.csv"
                  style={{ display: 'none' }}
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) void handleFile(f);
                  }}
                />
                <UploadCloud size={26} color="#000" />
                <div style={{ fontWeight: 700, fontSize: 13.5, marginTop: 6 }}>
                  {isParsing
                    ? 'Extrayendo texto del documento...'
                    : fileMeta.fileName
                      ? `Archivo cargado: ${fileMeta.fileName}`
                      : 'Haz clic o arrastra aquí un contrato (PDF, DOCX o TXT)'}
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--bsc-text-muted)', marginTop: 3 }}>
                  Procesamiento 100% local en tu navegador · Almacenamiento seguro en el dispositivo
                </div>
              </label>

              {/* Sample Contracts Strip */}
              <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--bsc-text-muted)' }}>
                  Probar con plantilla de ejemplo:
                </span>
                {SAMPLE_CONTRACTS_TO_CLASSIFY.map((tpl, idx) => (
                  <button
                    key={tpl.moduleId}
                    type="button"
                    className="filter-pill"
                    style={{ padding: '4px 10px', fontSize: 11 }}
                    onClick={() => loadSample(idx)}
                  >
                    {MODULE_MAP[tpl.moduleId].name}
                  </button>
                ))}
              </div>

              {parseWarning && (
                <div
                  style={{
                    marginTop: 10,
                    padding: '9px 12px',
                    borderRadius: 8,
                    background: '#FFFBEB',
                    border: '1px solid #FDE68A',
                    color: '#92400E',
                    fontSize: 12,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <AlertCircle size={15} />
                  {parseWarning}
                </div>
              )}

              <div className="form-field" style={{ marginTop: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label>Texto o extracto del contrato</label>
                  <button
                    type="button"
                    className="btn-bsc-dark"
                    style={{ padding: '5px 11px', fontSize: 11.5 }}
                    onClick={() => runClassification(rawText, fileMeta.fileName)}
                  >
                    <Sparkles size={13} />
                    Analizar y Clasificar Ahora
                  </button>
                </div>
                <textarea
                  rows={4}
                  placeholder="Pega aquí las cláusulas o el texto completo del contrato para detectar automáticamente el módulo, contraparte, monto y fechas..."
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                />
              </div>
            </div>

            {/* Step 2: Classification Result Box */}
            {analysis && (
              <div
                style={{
                  background: '#141414',
                  color: '#fff',
                  borderRadius: 10,
                  padding: '16px 18px',
                  marginBottom: 18,
                  borderLeft: '5px solid #FFD500',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: 8,
                        background: '#FFD500',
                        color: '#000',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <ModuleIcon moduleId={analysis.predictedModule} size={22} />
                    </div>
                    <div>
                      <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: 1.2, textTransform: 'uppercase', color: '#FFD500' }}>
                        Tipo de Contrato Detectado Automáticamente
                      </div>
                      <div style={{ fontSize: 17, fontWeight: 800 }}>
                        Módulo {MODULE_MAP[analysis.predictedModule].number}:{' '}
                        {MODULE_MAP[analysis.predictedModule].name}
                      </div>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 22, fontWeight: 900, color: '#FFD500' }}>
                      {analysis.confidence}%
                    </div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>
                      Confianza de clasificación
                    </div>
                  </div>
                </div>

                {analysis.matchedTerms.length > 0 && (
                  <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                    <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.72)' }}>
                      Criterios detectados:
                    </span>
                    {analysis.matchedTerms.slice(0, 7).map((term) => (
                      <span
                        key={term}
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          padding: '3px 8px',
                          borderRadius: 999,
                          background: 'rgba(255,213,0,0.16)',
                          color: '#FFD500',
                        }}
                      >
                        {term}
                      </span>
                    ))}
                  </div>
                )}

                {/* Top 3 Candidates bar */}
                <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
                  {analysis.candidates.slice(0, 3).map((cand) => (
                    <button
                      key={cand.moduleId}
                      type="button"
                      onClick={() => {
                        setSelectedModule(cand.moduleId);
                        setOwner(MODULE_MAP[cand.moduleId].defaultOwner);
                      }}
                      style={{
                        background:
                          selectedModule === cand.moduleId
                            ? 'rgba(255,213,0,0.2)'
                            : 'rgba(255,255,255,0.06)',
                        border:
                          selectedModule === cand.moduleId
                            ? '1px solid #FFD500'
                            : '1px solid rgba(255,255,255,0.12)',
                        borderRadius: 7,
                        padding: '7px 10px',
                        color: '#fff',
                        textAlign: 'left',
                        cursor: 'pointer',
                        fontSize: 11.5,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                        <span>{MODULE_MAP[cand.moduleId].name}</span>
                        <span style={{ color: '#FFD500' }}>{cand.confidence}%</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Metadata Form */}
            <div className="form-grid">
              <div className="form-field">
                <label>Módulo de Destino (1 al 7)</label>
                <select
                  value={selectedModule}
                  onChange={(e) => {
                    const mod = e.target.value as ContractModuleId;
                    setSelectedModule(mod);
                    setOwner(MODULE_MAP[mod].defaultOwner);
                  }}
                >
                  {CONTRACT_MODULES.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.number}. {m.name} ({m.codePrefix})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label>Título del Contrato *</label>
                <input
                  required
                  type="text"
                  placeholder="Ej. Contrato Auspicio Oficial..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label>Contraparte (Jugador / Empresa / Banco)</label>
                <input
                  type="text"
                  placeholder="Nombre o Razón Social"
                  value={counterparty}
                  onChange={(e) => setCounterparty(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label>RUC / Cédula / Pasaporte</label>
                <input
                  type="text"
                  placeholder="Ej. RUC 099..."
                  value={counterpartyId}
                  onChange={(e) => setCounterpartyId(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label>Monto Contractual (USD)</label>
                <input
                  type="number"
                  min={0}
                  value={valueUSD}
                  onChange={(e) => setValueUSD(Number(e.target.value))}
                />
              </div>

              <div className="form-field">
                <label>Frecuencia de Pago</label>
                <select
                  value={frequency}
                  onChange={(e) =>
                    setFrequency(e.target.value as ContractRecord['paymentFrequency'])
                  }
                >
                  <option value="Mensual">Mensual</option>
                  <option value="Trimestral">Trimestral</option>
                  <option value="Anual">Anual</option>
                  <option value="Cuotas">Cuotas</option>
                  <option value="Por objetivos">Por objetivos</option>
                  <option value="Único">Único</option>
                </select>
              </div>

              <div className="form-field">
                <label>Fecha de Inicio</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label>Fecha de Vencimiento</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label>Etapa Inicial en Flujo</label>
                <select
                  value={stage}
                  onChange={(e) => setStage(e.target.value as ContractStage)}
                >
                  <option value="borrador">Borrador / Carga Inicial</option>
                  <option value="revision_legal">Revisión Legal BSC</option>
                  <option value="aprobacion_financiera">Visto Bueno Financiero</option>
                  <option value="firma_directiva">Firma Presidencia / Gerencia</option>
                  <option value="vigente">Firmado / Vigente</option>
                </select>
              </div>

              <div className="form-field">
                <label>Nivel de Riesgo</label>
                <select
                  value={riskLevel}
                  onChange={(e) => setRiskLevel(e.target.value as RiskLevel)}
                >
                  <option value="bajo">Riesgo Bajo</option>
                  <option value="medio">Riesgo Medio</option>
                  <option value="alto">Riesgo Alto</option>
                </select>
              </div>

              <div className="form-field">
                <label>Abogado Responsable</label>
                <input
                  type="text"
                  value={owner}
                  onChange={(e) => setOwner(e.target.value)}
                />
              </div>

              <div className="form-field" style={{ justifyContent: 'flex-end' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', textTransform: 'none', fontSize: 13 }}>
                  <input
                    type="checkbox"
                    checked={autoRenew}
                    onChange={(e) => setAutoRenew(e.target.checked)}
                  />
                  Renovación automática / Derecho de tanteo
                </label>
              </div>
            </div>

            <div className="form-field" style={{ marginTop: 12 }}>
              <label>Notas Jurídicas Internas</label>
              <input
                type="text"
                placeholder="Observaciones de revisión, garantías pendientes o registro FEF..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-bsc-outline" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn-bsc-primary">
              <CheckCircle2 size={16} />
              Guardar en Módulo {MODULE_MAP[selectedModule].name}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
