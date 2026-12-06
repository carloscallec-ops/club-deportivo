import { AlertTriangle, CalendarClock } from 'lucide-react';
import { MODULE_MAP, RISK_CONFIG, STAGE_CONFIG } from '../data/modules';
import type { ContractRecord } from '../types/clm';
import { daysUntil, formatUSD, ModuleIcon } from './BscEmblem';

interface AlertsViewProps {
  contracts: ContractRecord[];
  onSelectContract: (contract: ContractRecord) => void;
}

export function AlertsView({ contracts, onSelectContract }: AlertsViewProps) {
  const flagged = contracts
    .filter(
      (c) =>
        c.stage !== 'finalizado' &&
        (c.stage === 'por_vencer' || c.riskLevel === 'alto' || daysUntil(c.endDate) <= 60),
    )
    .sort((a, b) => daysUntil(a.endDate) - daysUntil(b.endDate));

  return (
    <div>
      <div
        className="repo-card"
        style={{
          padding: '18px 22px',
          marginBottom: 18,
          borderTop: '4px solid #EB3326',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="module-icon-box" style={{ background: '#EB3326', color: '#fff' }}>
            <AlertTriangle size={20} />
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800 }}>
              Monitor de Vencimientos y Riesgos Críticos
            </h2>
            <p style={{ margin: '3px 0 0', fontSize: 12.5, color: 'var(--bsc-text-muted)' }}>
              Contratos próximos a vencer (&le; 60 días), renovaciones urgentes y obligaciones de
              riesgo alto en los 7 módulos.
            </p>
          </div>
        </div>
      </div>

      <div className="repo-card">
        {flagged.length === 0 ? (
          <div style={{ padding: 40, textAlign: 'center', color: 'var(--bsc-text-muted)' }}>
            No existen alertas críticas o vencimientos inmediatos.
          </div>
        ) : (
          <div className="repo-table-wrap">
            <table className="repo-table">
              <thead>
                <tr>
                  <th>Urgencia</th>
                  <th>Código / Contrato</th>
                  <th>Módulo</th>
                  <th>Contraparte</th>
                  <th>Valor</th>
                  <th>Etapa</th>
                  <th>Riesgo</th>
                </tr>
              </thead>
              <tbody>
                {flagged.map((c) => {
                  const days = daysUntil(c.endDate);
                  const mod = MODULE_MAP[c.moduleId];
                  const stage = STAGE_CONFIG[c.stage];
                  const risk = RISK_CONFIG[c.riskLevel];
                  return (
                    <tr key={c.id} onClick={() => onSelectContract(c)}>
                      <td>
                        <span
                          className="badge-pill"
                          style={{
                            background: days <= 30 ? '#FEE2E2' : '#FFF8CC',
                            color: days <= 30 ? '#C01B2D' : '#6E5600',
                          }}
                        >
                          <CalendarClock size={12} />
                          {days < 0
                            ? `Vencido (${Math.abs(days)}d)`
                            : `${days} días (${c.endDate})`}
                        </span>
                      </td>
                      <td>
                        <span className="code-chip">{c.code}</span>
                        <div style={{ fontWeight: 700, marginTop: 4 }}>{c.title}</div>
                      </td>
                      <td>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 600 }}>
                          <ModuleIcon moduleId={c.moduleId} size={13} />
                          {mod.name}
                        </span>
                      </td>
                      <td>{c.counterparty}</td>
                      <td style={{ fontWeight: 800 }}>{formatUSD(c.valueUSD)}</td>
                      <td>
                        <span
                          className="badge-pill"
                          style={{ background: stage.bg, color: stage.text }}
                        >
                          {stage.shortLabel}
                        </span>
                      </td>
                      <td>
                        <span
                          className="badge-pill"
                          style={{ background: risk.bg, color: risk.text }}
                        >
                          {risk.label}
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
