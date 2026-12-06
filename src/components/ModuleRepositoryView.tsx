import { useState } from 'react';
import {
  FileText,
  Filter,
  Plus,
  Search,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import { MODULE_MAP, RISK_CONFIG, STAGE_CONFIG } from '../data/modules';
import type { ContractModuleId, ContractRecord, ContractStage, RiskLevel } from '../types/clm';
import { daysUntil, formatUSD, ModuleIcon } from './BscEmblem';

interface ModuleRepositoryViewProps {
  moduleId: ContractModuleId | 'todos';
  contracts: ContractRecord[];
  globalSearch: string;
  onSelectContract: (contract: ContractRecord) => void;
  onOpenSmartUpload: (defaultModule?: ContractModuleId) => void;
}

const STAGE_FILTERS: Array<{ id: ContractStage | 'todos'; label: string }> = [
  { id: 'todos', label: 'Todos' },
  { id: 'borrador', label: 'Borrador' },
  { id: 'revision_legal', label: 'Revisión Legal' },
  { id: 'aprobacion_financiera', label: 'Aprob. Financiera' },
  { id: 'firma_directiva', label: 'Firma Directiva' },
  { id: 'vigente', label: 'Vigentes' },
  { id: 'por_vencer', label: 'Por Vencer' },
  { id: 'finalizado', label: 'Finalizados' },
];

export function ModuleRepositoryView({
  moduleId,
  contracts,
  globalSearch,
  onSelectContract,
  onOpenSmartUpload,
}: ModuleRepositoryViewProps) {
  const [stageFilter, setStageFilter] = useState<ContractStage | 'todos'>('todos');
  const [riskFilter, setRiskFilter] = useState<RiskLevel | 'todos'>('todos');
  const [localQuery, setLocalQuery] = useState('');

  const modConfig = moduleId === 'todos' ? null : MODULE_MAP[moduleId];

  const baseList =
    moduleId === 'todos'
      ? contracts
      : contracts.filter((c) => c.moduleId === moduleId);

  const query = (localQuery || globalSearch).trim().toLowerCase();

  const filtered = baseList.filter((c) => {
    if (stageFilter !== 'todos' && c.stage !== stageFilter) return false;
    if (riskFilter !== 'todos' && c.riskLevel !== riskFilter) return false;
    if (query) {
      const hay = `${c.code} ${c.title} ${c.counterparty} ${c.counterpartyId} ${c.owner} ${c.rawText}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  const totalValue = baseList.reduce((sum, c) => sum + c.valueUSD, 0);
  const activeCount = baseList.filter((c) => c.stage === 'vigente').length;
  const expiringCount = baseList.filter(
    (c) => c.stage === 'por_vencer' || (c.stage === 'vigente' && daysUntil(c.endDate) <= 45),
  ).length;

  return (
    <div>
      {/* Module Header Banner */}
      <div
        className="repo-card"
        style={{
          padding: '20px 24px',
          marginBottom: 18,
          borderTop: `4px solid ${modConfig ? modConfig.accentColor : '#FFD500'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, maxWidth: 740 }}>
          <div className="module-icon-box" style={{ width: 46, height: 46 }}>
            {moduleId === 'todos' ? (
              <FileText size={22} />
            ) : (
              <ModuleIcon moduleId={moduleId} size={22} />
            )}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span className="code-chip">
                {modConfig ? `MÓDULO ${modConfig.number} · ${modConfig.codePrefix}` : 'REPOSITORIO CENTRAL BSC'}
              </span>
              {modConfig && (
                <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--bsc-text-muted)' }}>
                  Responsable: {modConfig.defaultOwner}
                </span>
              )}
            </div>
            <h2 style={{ margin: 0, fontSize: 21, fontWeight: 800, color: '#000' }}>
              {modConfig ? `Contratos de ${modConfig.name}` : 'Todos los Contratos del Club'}
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: 12.5, color: 'var(--bsc-text-muted)' }}>
              {modConfig
                ? `${modConfig.description} Enfoque jurídico: ${modConfig.legalFocus}`
                : 'Vista consolidada de los 7 módulos contractuales de Barcelona Sporting Club.'}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--bsc-text-muted)', textTransform: 'uppercase' }}>
              Valor del Módulo
            </div>
            <div style={{ fontSize: 20, fontWeight: 800, color: '#000' }}>{formatUSD(totalValue)}</div>
            <div style={{ fontSize: 11, color: 'var(--bsc-text-muted)' }}>
              {activeCount} vigentes · {expiringCount} alertas
            </div>
          </div>
          <button
            className="btn-bsc-primary"
            onClick={() => onOpenSmartUpload(moduleId === 'todos' ? undefined : moduleId)}
          >
            <UploadCloud size={15} />
            Subir Contrato
          </button>
        </div>
      </div>

      {/* Stage Filter Pills (Ironclad style) */}
      <div className="filter-pills">
        {STAGE_FILTERS.map((st) => {
          const count =
            st.id === 'todos'
              ? baseList.length
              : baseList.filter((c) => c.stage === st.id).length;
          return (
            <button
              key={st.id}
              type="button"
              className={`filter-pill ${stageFilter === st.id ? 'active' : ''}`}
              onClick={() => setStageFilter(st.id)}
            >
              {st.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Table Repository Card */}
      <div className="repo-card">
        <div className="repo-toolbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 240 }}>
            <div className="global-search-box" style={{ maxWidth: 360 }}>
              <Search size={15} color="#5B5B5B" />
              <input
                type="text"
                placeholder="Filtrar por código, contraparte, RUC o cláusula..."
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Filter size={14} color="#5B5B5B" />
              <select
                value={riskFilter}
                onChange={(e) => setRiskFilter(e.target.value as RiskLevel | 'todos')}
                style={{
                  border: '1px solid var(--bsc-border)',
                  borderRadius: 6,
                  padding: '7px 10px',
                  fontSize: 12.5,
                  fontWeight: 600,
                  background: '#fff',
                }}
              >
                <option value="todos">Todos los riesgos</option>
                <option value="alto">Riesgo Alto</option>
                <option value="medio">Riesgo Medio</option>
                <option value="bajo">Riesgo Bajo</option>
              </select>
            </div>
          </div>

          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--bsc-text-muted)' }}>
            Mostrando <strong>{filtered.length}</strong> de {baseList.length} documentos
          </div>
        </div>

        {filtered.length === 0 ? (
          <div style={{ padding: '44px 20px', textAlign: 'center' }}>
            <FileText size={36} color="#9CA3AF" style={{ marginBottom: 10 }} />
            <div style={{ fontWeight: 700, fontSize: 15, color: '#000' }}>
              No hay contratos que coincidan con los filtros
            </div>
            <p style={{ fontSize: 12.5, color: 'var(--bsc-text-muted)', margin: '6px 0 16px' }}>
              Sube un contrato nuevo y el clasificador automático lo organizará aquí.
            </p>
            <button
              className="btn-bsc-primary"
              onClick={() => onOpenSmartUpload(moduleId === 'todos' ? undefined : moduleId)}
            >
              <Plus size={15} />
              Subir y Clasificar Contrato
            </button>
          </div>
        ) : (
          <div className="repo-table-wrap">
            <table className="repo-table">
              <thead>
                <tr>
                  <th>Código / Contrato</th>
                  {moduleId === 'todos' && <th>Módulo</th>}
                  <th>Contraparte</th>
                  <th>Valor USD</th>
                  <th>Vigencia</th>
                  <th>Etapa CLM</th>
                  <th>Riesgo</th>
                  <th>Clasif.</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => {
                  const stage = STAGE_CONFIG[c.stage];
                  const risk = RISK_CONFIG[c.riskLevel];
                  const mod = MODULE_MAP[c.moduleId];
                  const remaining = daysUntil(c.endDate);
                  return (
                    <tr key={c.id} onClick={() => onSelectContract(c)}>
                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                          <span className="code-chip" style={{ width: 'fit-content' }}>
                            {c.code}
                          </span>
                          <span style={{ fontWeight: 700, color: '#000' }}>{c.title}</span>
                          {c.fileName && (
                            <span style={{ fontSize: 11, color: 'var(--bsc-text-muted)' }}>
                              Adjunto: {c.fileName}
                            </span>
                          )}
                        </div>
                      </td>
                      {moduleId === 'todos' && (
                        <td>
                          <span
                            className="badge-pill"
                            style={{ background: '#F3F4F6', color: '#000', border: '1px solid #DCDEE5' }}
                          >
                            <ModuleIcon moduleId={c.moduleId} size={12} />
                            {mod.name}
                          </span>
                        </td>
                      )}
                      <td>
                        <div style={{ fontWeight: 600 }}>{c.counterparty}</div>
                        <div style={{ fontSize: 11, color: 'var(--bsc-text-muted)' }}>
                          {c.counterpartyId}
                        </div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 800, color: '#000' }}>{formatUSD(c.valueUSD)}</div>
                        <div style={{ fontSize: 11, color: 'var(--bsc-text-muted)' }}>
                          {c.paymentFrequency}
                        </div>
                      </td>
                      <td>
                        <div style={{ fontSize: 12, fontWeight: 600 }}>
                          {c.startDate} → {c.endDate}
                        </div>
                        <div
                          style={{
                            fontSize: 11,
                            fontWeight: 700,
                            color: remaining <= 30 ? '#C01B2D' : 'var(--bsc-text-muted)',
                          }}
                        >
                          {remaining < 0
                            ? `Vencido hace ${Math.abs(remaining)} días`
                            : remaining <= 45
                              ? `Vence en ${remaining} días`
                              : `${remaining} días restantes`}
                        </div>
                      </td>
                      <td>
                        <span
                          className="badge-pill"
                          style={{
                            background: stage.bg,
                            color: stage.text,
                            border: `1px solid ${stage.border}`,
                          }}
                        >
                          {stage.shortLabel}
                        </span>
                      </td>
                      <td>
                        <span
                          className="badge-pill"
                          style={{ background: risk.bg, color: risk.text }}
                        >
                          <span
                            style={{
                              width: 7,
                              height: 7,
                              borderRadius: '50%',
                              background: risk.dot,
                            }}
                          />
                          {risk.label.replace('Riesgo ', '')}
                        </span>
                      </td>
                      <td>
                        <span
                          title={c.classificationReasons.join(', ')}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                            fontSize: 11.5,
                            fontWeight: 700,
                            color: '#6E5600',
                            background: '#FFF8CC',
                            padding: '3px 8px',
                            borderRadius: 6,
                          }}
                        >
                          <Sparkles size={11} />
                          {c.classificationConfidence}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
