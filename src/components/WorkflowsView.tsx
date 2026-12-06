import { ArrowRight, GitBranch } from 'lucide-react';
import { MODULE_MAP, RISK_CONFIG, STAGE_CONFIG } from '../data/modules';
import type { ContractRecord, ContractStage } from '../types/clm';
import { formatUSD, ModuleIcon } from './BscEmblem';

interface WorkflowsViewProps {
  contracts: ContractRecord[];
  onSelectContract: (contract: ContractRecord) => void;
  onAdvanceStage: (contract: ContractRecord, nextStage: ContractStage) => void;
}

const PIPELINE_COLUMNS: Array<{ stage: ContractStage; next?: ContractStage }> = [
  { stage: 'borrador', next: 'revision_legal' },
  { stage: 'revision_legal', next: 'aprobacion_financiera' },
  { stage: 'aprobacion_financiera', next: 'firma_directiva' },
  { stage: 'firma_directiva', next: 'vigente' },
  { stage: 'vigente' },
];

export function WorkflowsView({
  contracts,
  onSelectContract,
  onAdvanceStage,
}: WorkflowsViewProps) {
  return (
    <div>
      <div
        className="repo-card"
        style={{
          padding: '18px 22px',
          marginBottom: 18,
          borderTop: '4px solid #FFD500',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="module-icon-box">
            <GitBranch size={20} />
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800 }}>
              Flujos de Aprobación Contractual (Workflows)
            </h2>
            <p style={{ margin: '3px 0 0', fontSize: 12.5, color: 'var(--bsc-text-muted)' }}>
              Pipeline unificado inspirado en Ironclad CLM: desde la carga inicial hasta la firma de
              Presidencia y archivo vigente.
            </p>
          </div>
        </div>
      </div>

      <div className="kanban-grid">
        {PIPELINE_COLUMNS.map((col) => {
          const st = STAGE_CONFIG[col.stage];
          const items = contracts.filter((c) => c.stage === col.stage);
          return (
            <div key={col.stage} className="kanban-col">
              <div className="kanban-col-head" style={{ borderBottomColor: st.border }}>
                <span>{st.shortLabel}</span>
                <span
                  className="badge-pill"
                  style={{ background: st.bg, color: st.text }}
                >
                  {items.length}
                </span>
              </div>

              {items.length === 0 ? (
                <div
                  style={{
                    fontSize: 12,
                    color: 'var(--bsc-text-light)',
                    textAlign: 'center',
                    padding: '24px 10px',
                  }}
                >
                  Sin contratos en esta etapa
                </div>
              ) : (
                items.map((c) => {
                  const mod = MODULE_MAP[c.moduleId];
                  const risk = RISK_CONFIG[c.riskLevel];
                  return (
                    <div
                      key={c.id}
                      className="kanban-card"
                      onClick={() => onSelectContract(c)}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span className="code-chip">{c.code}</span>
                        <span
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            background: risk.dot,
                          }}
                          title={risk.label}
                        />
                      </div>

                      <div style={{ fontWeight: 700, fontSize: 13, color: '#000' }}>
                        {c.title}
                      </div>

                      <div style={{ fontSize: 11.5, color: 'var(--bsc-text-muted)' }}>
                        {c.counterparty}
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          fontSize: 11.5,
                          paddingTop: 6,
                          borderTop: '1px solid var(--bsc-surface-muted)',
                        }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 600 }}>
                          <ModuleIcon moduleId={c.moduleId} size={12} />
                          {mod.name}
                        </span>
                        <strong>{formatUSD(c.valueUSD)}</strong>
                      </div>

                      {col.next && (
                        <button
                          type="button"
                          className="btn-bsc-dark"
                          style={{ padding: '6px 9px', fontSize: 11, marginTop: 4 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            onAdvanceStage(c, col.next!);
                          }}
                        >
                          Aprobar y Avanzar
                          <ArrowRight size={12} />
                        </button>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
