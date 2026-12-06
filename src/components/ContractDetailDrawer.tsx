import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  History,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  CONTRACT_MODULES,
  MODULE_MAP,
  RISK_CONFIG,
  STAGE_CONFIG,
  WORKFLOW_STAGES,
} from '../data/modules';
import type {
  ContractModuleId,
  ContractRecord,
  ContractStage,
  RiskLevel,
} from '../types/clm';
import { daysUntil, formatUSD, ModuleIcon } from './BscEmblem';

interface ContractDetailDrawerProps {
  contract: ContractRecord | null;
  onClose: () => void;
  onUpdateContract: (updated: ContractRecord) => void;
  onDeleteContract: (id: string) => void;
}

export function ContractDetailDrawer({
  contract,
  onClose,
  onUpdateContract,
  onDeleteContract,
}: ContractDetailDrawerProps) {
  const [activeTab, setActiveTab] = useState<'documento' | 'auditoria'>('documento');
  const [newNote, setNewNote] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!contract) return null;

  const mod = MODULE_MAP[contract.moduleId];
  const stageInfo = STAGE_CONFIG[contract.stage];
  const riskInfo = RISK_CONFIG[contract.riskLevel];
  const remaining = daysUntil(contract.endDate);

  const currentWorkflowIdx = WORKFLOW_STAGES.indexOf(contract.stage);
  const nextStage: ContractStage | null =
    currentWorkflowIdx >= 0 && currentWorkflowIdx < WORKFLOW_STAGES.length - 1
      ? WORKFLOW_STAGES[currentWorkflowIdx + 1]
      : contract.stage === 'por_vencer'
        ? 'vigente'
        : null;

  const handleStageChange = (targetStage: ContractStage, actionLabel?: string) => {
    const now = new Date().toISOString();
    const updated: ContractRecord = {
      ...contract,
      stage: targetStage,
      updatedAt: now,
      auditTrail: [
        {
          id: `aud-${Date.now()}`,
          date: now.slice(0, 10),
          actor: contract.owner,
          action: actionLabel ?? `Etapa actualizada a ${STAGE_CONFIG[targetStage].shortLabel}`,
          note: newNote.trim() || 'Transición de flujo aprobada desde repositorio CLM.',
          stage: targetStage,
        },
        ...contract.auditTrail,
      ],
    };
    setNewNote('');
    onUpdateContract(updated);
  };

  const handleAddAuditNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    const now = new Date().toISOString();
    onUpdateContract({
      ...contract,
      updatedAt: now,
      auditTrail: [
        {
          id: `aud-${Date.now()}`,
          date: now.slice(0, 10),
          actor: contract.owner,
          action: 'Nota jurídica agregada',
          note: newNote.trim(),
        },
        ...contract.auditTrail,
      ],
    });
    setNewNote('');
  };

  const handleExportTxt = () => {
    const content = [
      `BARCELONA SPORTING CLUB — REPOSITORIO LEGAL CLM`,
      `=================================================`,
      `Código: ${contract.code}`,
      `Módulo: ${mod.number}. ${mod.name}`,
      `Título: ${contract.title}`,
      `Contraparte: ${contract.counterparty} (${contract.counterpartyId})`,
      `Valor: ${formatUSD(contract.valueUSD)} (${contract.paymentFrequency})`,
      `Vigencia: ${contract.startDate} al ${contract.endDate}`,
      `Etapa: ${stageInfo.label}`,
      `Riesgo: ${riskInfo.label}`,
      `Responsable: ${contract.owner}`,
      `Cláusulas Clave: ${contract.extractedClauses.join(', ')}`,
      ``,
      `TEXTO / EXTRACTO DEL CONTRATO:`,
      contract.rawText,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${contract.code}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header" style={{ background: '#fafafa' }}>
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
              <span className="code-chip">{contract.code}</span>
              <span
                className="badge-pill"
                style={{ background: '#000', color: '#FFD500' }}
              >
                <ModuleIcon moduleId={contract.moduleId} size={12} />
                Módulo {mod.number}: {mod.name}
              </span>
              <span
                className="badge-pill"
                style={{
                  background: stageInfo.bg,
                  color: stageInfo.text,
                  border: `1px solid ${stageInfo.border}`,
                }}
              >
                {stageInfo.label}
              </span>
              <span
                className="badge-pill"
                style={{ background: riskInfo.bg, color: riskInfo.text }}
              >
                {riskInfo.label}
              </span>
            </div>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: '#000' }}>
              {contract.title}
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button type="button" className="btn-bsc-outline" onClick={handleExportTxt}>
              <Download size={14} />
              Exportar Ficha
            </button>
            <button
              type="button"
              onClick={onClose}
              style={{
                border: 'none',
                background: 'var(--bsc-surface-muted)',
                borderRadius: 6,
                padding: 8,
                cursor: 'pointer',
              }}
              aria-label="Cerrar panel"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="modal-body">
          {/* Ironclad-style Lifecycle Stepper */}
          <div className="workflow-stepper">
            {WORKFLOW_STAGES.map((st, idx) => {
              const isCurrent = contract.stage === st;
              const isDone = stageInfo.stepIndex > idx;
              return (
                <div
                  key={st}
                  className={`step-node ${isCurrent ? 'current' : isDone ? 'done' : ''}`}
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleStageChange(st)}
                  title="Haz clic para mover el contrato a esta etapa"
                >
                  <span>{idx + 1}.</span>
                  <span>{STAGE_CONFIG[st].shortLabel}</span>
                </div>
              );
            })}

            {nextStage && (
              <button
                type="button"
                className="btn-bsc-primary"
                style={{ marginLeft: 'auto', padding: '6px 12px', fontSize: 11.5 }}
                onClick={() =>
                  handleStageChange(
                    nextStage,
                    `Avanzado a ${STAGE_CONFIG[nextStage].shortLabel}`,
                  )
                }
              >
                Avanzar a {STAGE_CONFIG[nextStage].shortLabel}
                <ArrowRight size={13} />
              </button>
            )}
          </div>

          <div className="detail-split">
            {/* Left Main Column */}
            <div>
              <div className="filter-pills" style={{ marginBottom: 14 }}>
                <button
                  type="button"
                  className={`filter-pill ${activeTab === 'documento' ? 'active' : ''}`}
                  onClick={() => setActiveTab('documento')}
                >
                  <FileText size={13} style={{ marginRight: 5, verticalAlign: '-2px' }} />
                  Documento y Cláusulas
                </button>
                <button
                  type="button"
                  className={`filter-pill ${activeTab === 'auditoria' ? 'active' : ''}`}
                  onClick={() => setActiveTab('auditoria')}
                >
                  <History size={13} style={{ marginRight: 5, verticalAlign: '-2px' }} />
                  Bitácora de Aprobaciones ({contract.auditTrail.length})
                </button>
              </div>

              {activeTab === 'documento' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {/* Classification Summary */}
                  <div
                    style={{
                      background: '#FFFDF0',
                      border: '1px solid #FFD500',
                      borderRadius: 10,
                      padding: 14,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                      <span style={{ fontWeight: 800, fontSize: 12.5, display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Sparkles size={14} />
                        Clasificación Automática ({contract.classificationConfidence}% confianza)
                      </span>
                      {contract.fileName && (
                        <span style={{ fontSize: 11.5, color: 'var(--bsc-text-muted)', fontWeight: 600 }}>
                          {contract.fileName}
                        </span>
                      )}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {contract.classificationReasons.map((r) => (
                        <span
                          key={r}
                          style={{
                            fontSize: 11,
                            fontWeight: 700,
                            padding: '3px 9px',
                            borderRadius: 999,
                            background: '#000',
                            color: '#FFD500',
                          }}
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Extracted Clauses */}
                  <div>
                    <div style={{ fontSize: 11.5, fontWeight: 800, textTransform: 'uppercase', marginBottom: 8, color: 'var(--bsc-text-muted)' }}>
                      Cláusulas Clave Identificadas
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                      {contract.extractedClauses.map((clause) => (
                        <span
                          key={clause}
                          className="badge-pill"
                          style={{ background: 'var(--bsc-surface-muted)', color: '#000' }}
                        >
                          <CheckCircle2 size={12} color="#166534" />
                          {clause}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Raw Document Text */}
                  <div>
                    <div style={{ fontSize: 11.5, fontWeight: 800, textTransform: 'uppercase', marginBottom: 8, color: 'var(--bsc-text-muted)' }}>
                      Contenido / Extracto del Contrato
                    </div>
                    <div
                      style={{
                        background: '#fafafa',
                        border: '1px solid var(--bsc-border)',
                        borderRadius: 10,
                        padding: 16,
                        fontSize: 13,
                        whiteSpace: 'pre-wrap',
                        lineHeight: 1.65,
                        maxHeight: 340,
                        overflowY: 'auto',
                        color: '#222',
                      }}
                    >
                      {contract.rawText}
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <form onSubmit={handleAddAuditNote} style={{ display: 'flex', gap: 8 }}>
                    <input
                      type="text"
                      placeholder="Agregar observación legal o comentario de aprobación..."
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      style={{
                        flex: 1,
                        border: '1px solid var(--bsc-border)',
                        borderRadius: 6,
                        padding: '9px 12px',
                        fontSize: 13,
                      }}
                    />
                    <button type="submit" className="btn-bsc-dark">
                      Registrar
                    </button>
                  </form>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {contract.auditTrail.map((ev) => (
                      <div
                        key={ev.id}
                        style={{
                          padding: '12px 14px',
                          borderRadius: 8,
                          border: '1px solid var(--bsc-border)',
                          background: '#fafafa',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 4 }}>
                          <strong style={{ color: '#000' }}>{ev.action}</strong>
                          <span style={{ color: 'var(--bsc-text-muted)' }}>{ev.date}</span>
                        </div>
                        <div style={{ fontSize: 12.5, color: '#333' }}>{ev.note}</div>
                        <div style={{ fontSize: 11, color: 'var(--bsc-text-muted)', marginTop: 4 }}>
                          Usuario: {ev.actor}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sidebar Metadata Editor */}
            <div
              style={{
                background: '#fafafa',
                border: '1px solid var(--bsc-border)',
                borderRadius: 12,
                padding: 18,
                display: 'flex',
                flexDirection: 'column',
                gap: 13,
                height: 'fit-content',
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7 }}>
                Metadatos y Reclasificación
              </div>

              <div className="form-field">
                <label>Módulo Asignado</label>
                <select
                  value={contract.moduleId}
                  onChange={(e) => {
                    const nextMod = e.target.value as ContractModuleId;
                    const now = new Date().toISOString();
                    onUpdateContract({
                      ...contract,
                      moduleId: nextMod,
                      updatedAt: now,
                      auditTrail: [
                        {
                          id: `aud-${Date.now()}`,
                          date: now.slice(0, 10),
                          actor: contract.owner,
                          action: `Reclasificado a Módulo ${MODULE_MAP[nextMod].name}`,
                          note: 'Reasignación manual desde ficha contractual.',
                        },
                        ...contract.auditTrail,
                      ],
                    });
                  }}
                >
                  {CONTRACT_MODULES.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.number}. {m.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label>Contraparte</label>
                <input
                  type="text"
                  value={contract.counterparty}
                  onChange={(e) =>
                    onUpdateContract({ ...contract, counterparty: e.target.value })
                  }
                />
              </div>

              <div className="form-field">
                <label>RUC / Cédula / Pasaporte</label>
                <input
                  type="text"
                  value={contract.counterpartyId}
                  onChange={(e) =>
                    onUpdateContract({ ...contract, counterpartyId: e.target.value })
                  }
                />
              </div>

              <div className="form-field">
                <label>Valor Contractual (USD)</label>
                <input
                  type="number"
                  value={contract.valueUSD}
                  onChange={(e) =>
                    onUpdateContract({ ...contract, valueUSD: Number(e.target.value) || 0 })
                  }
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div className="form-field">
                  <label>Inicio</label>
                  <input
                    type="date"
                    value={contract.startDate}
                    onChange={(e) =>
                      onUpdateContract({ ...contract, startDate: e.target.value })
                    }
                  />
                </div>
                <div className="form-field">
                  <label>Vencimiento</label>
                  <input
                    type="date"
                    value={contract.endDate}
                    onChange={(e) =>
                      onUpdateContract({ ...contract, endDate: e.target.value })
                    }
                  />
                </div>
              </div>

              <div style={{ fontSize: 12, fontWeight: 700, color: remaining <= 30 ? '#C01B2D' : '#166534' }}>
                {remaining < 0
                  ? `Contrato vencido hace ${Math.abs(remaining)} días`
                  : `Vigencia restante: ${remaining} días`}
              </div>

              <div className="form-field">
                <label>Nivel de Riesgo</label>
                <select
                  value={contract.riskLevel}
                  onChange={(e) =>
                    onUpdateContract({
                      ...contract,
                      riskLevel: e.target.value as RiskLevel,
                    })
                  }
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
                  value={contract.owner}
                  onChange={(e) =>
                    onUpdateContract({ ...contract, owner: e.target.value })
                  }
                />
              </div>

              <div className="form-field">
                <label>Observaciones Legales</label>
                <textarea
                  rows={2}
                  value={contract.notes}
                  onChange={(e) =>
                    onUpdateContract({ ...contract, notes: e.target.value })
                  }
                />
              </div>

              <div style={{ paddingTop: 10, borderTop: '1px solid var(--bsc-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {!confirmDelete ? (
                  <button
                    type="button"
                    className="btn-bsc-danger"
                    onClick={() => setConfirmDelete(true)}
                  >
                    <Trash2 size={14} />
                    Eliminar Contrato
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: 6, width: '100%' }}>
                    <button
                      type="button"
                      className="btn-bsc-danger"
                      style={{ flex: 1, background: '#EB3326', color: '#fff' }}
                      onClick={() => {
                        onDeleteContract(contract.id);
                        onClose();
                      }}
                    >
                      Confirmar Eliminación
                    </button>
                    <button
                      type="button"
                      className="btn-bsc-outline"
                      onClick={() => setConfirmDelete(false)}
                    >
                      Cancelar
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
