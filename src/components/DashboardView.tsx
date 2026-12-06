import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import { CONTRACT_MODULES, MODULE_MAP, RISK_CONFIG, STAGE_CONFIG } from '../data/modules';
import type { ContractModuleId, ContractRecord } from '../types/clm';
import { daysUntil, formatUSD, ModuleIcon } from './BscEmblem';

interface DashboardViewProps {
  contracts: ContractRecord[];
  onSelectModule: (moduleId: ContractModuleId) => void;
  onOpenSmartUpload: (initialFile?: File) => void;
  onSelectContract: (contract: ContractRecord) => void;
  onOpenWorkflows: () => void;
  onOpenAlerts: () => void;
}

export function DashboardView({
  contracts,
  onSelectModule,
  onOpenSmartUpload,
  onSelectContract,
  onOpenWorkflows,
  onOpenAlerts,
}: DashboardViewProps) {
  const activeContracts = contracts.filter((c) => c.stage !== 'finalizado');
  const totalValue = activeContracts.reduce((sum, c) => sum + c.valueUSD, 0);
  const inWorkflowCount = contracts.filter(
    (c) =>
      c.stage === 'borrador' ||
      c.stage === 'revision_legal' ||
      c.stage === 'aprobacion_financiera' ||
      c.stage === 'firma_directiva',
  ).length;
  const alertCount = contracts.filter(
    (c) =>
      c.stage === 'por_vencer' ||
      c.riskLevel === 'alto' ||
      (c.stage === 'vigente' && daysUntil(c.endDate) <= 45),
  ).length;

  const recentContracts = [...contracts]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 5);

  return (
    <div>
      {/* Hero Banner */}
      <div className="bsc-hero-banner">
        <div>
          <div className="bsc-hero-eyebrow">
            <Sparkles size={14} />
            Barcelona Sporting Club · Dirección Jurídica
          </div>
          <h2 className="bsc-hero-title">Centro de Control Contractual (CLM)</h2>
          <p className="bsc-hero-subtitle">
            Repositorio inteligente y flujos de aprobación para los 7 módulos legales del Ídolo del
            Ecuador. Sube cualquier contrato y el clasificador determinará automáticamente su módulo,
            cláusulas clave y nivel de riesgo.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexShrink: 0, flexWrap: 'wrap' }}>
          <button className="btn-bsc-primary" onClick={() => onOpenSmartUpload()}>
            <UploadCloud size={16} />
            Subir y Clasificar Contrato
          </button>
          <button
            className="btn-bsc-outline"
            style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', borderColor: 'rgba(255,255,255,0.2)' }}
            onClick={onOpenWorkflows}
          >
            Ver Flujos Activos
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-card-top">
            <span>Contratos Activos</span>
            <FileText size={16} color="#2A2A2A" />
          </div>
          <div className="kpi-card-value">{activeContracts.length}</div>
          <div className="kpi-card-sub">Distribuidos en 7 módulos legales</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-card-top">
            <span>Valor Contractual Gestionado</span>
            <CheckCircle2 size={16} color="#166534" />
          </div>
          <div className="kpi-card-value">{formatUSD(totalValue)}</div>
          <div className="kpi-card-sub">Acumulado vigente y en curso</div>
        </div>

        <div
          className="kpi-card"
          style={{ cursor: 'pointer' }}
          onClick={onOpenWorkflows}
          title="Ir a Flujos de Aprobación"
        >
          <div className="kpi-card-top">
            <span>En Flujo de Aprobación</span>
            <Clock size={16} color="#B45309" />
          </div>
          <div className="kpi-card-value">{inWorkflowCount}</div>
          <div className="kpi-card-sub">Revisión legal, finanzas o firma</div>
        </div>

        <div
          className="kpi-card"
          style={{ cursor: 'pointer', borderLeft: '4px solid #EB3326' }}
          onClick={onOpenAlerts}
          title="Ver Alertas y Vencimientos"
        >
          <div className="kpi-card-top">
            <span>Alertas y Riesgo Alto</span>
            <AlertTriangle size={16} color="#EB3326" />
          </div>
          <div className="kpi-card-value" style={{ color: '#C01B2D' }}>
            {alertCount}
          </div>
          <div className="kpi-card-sub">Próximos a vencer o riesgo alto</div>
        </div>
      </div>

      {/* 7 Modules Grid */}
      <div className="section-header">
        <h2>Los 7 Módulos Contractuales BSC</h2>
        <span style={{ fontSize: 12, color: 'var(--bsc-text-muted)', fontWeight: 600 }}>
          Haz clic en cualquier módulo para abrir su repositorio organizado
        </span>
      </div>

      <div className="modules-grid">
        {CONTRACT_MODULES.map((mod) => {
          const modContracts = contracts.filter((c) => c.moduleId === mod.id);
          const modValue = modContracts.reduce((sum, c) => sum + c.valueUSD, 0);
          const pendingCount = modContracts.filter(
            (c) =>
              c.stage === 'borrador' ||
              c.stage === 'revision_legal' ||
              c.stage === 'aprobacion_financiera' ||
              c.stage === 'firma_directiva',
          ).length;

          return (
            <button
              key={mod.id}
              type="button"
              className="module-card"
              onClick={() => onSelectModule(mod.id)}
            >
              <div className="module-card-stripe" style={{ background: mod.accentColor }} />
              <div className="module-card-head">
                <div className="module-icon-box">
                  <ModuleIcon moduleId={mod.id} size={19} />
                </div>
                <span className="module-code-tag">
                  #{mod.number} · {mod.codePrefix}
                </span>
              </div>

              <div>
                <h3>{mod.name}</h3>
                <p style={{ marginTop: 4 }}>{mod.description}</p>
              </div>

              <div className="module-card-stats">
                <span>
                  <strong style={{ color: '#000' }}>{modContracts.length}</strong>{' '}
                  {modContracts.length === 1 ? 'contrato' : 'contratos'}
                  {pendingCount > 0 && (
                    <span style={{ color: '#C01B2D', fontWeight: 700 }}>
                      {' '}
                      · {pendingCount} en revisión
                    </span>
                  )}
                </span>
                <span style={{ fontWeight: 800, color: '#000' }}>{formatUSD(modValue)}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Quick Smart Import + Recent Activity */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: 18,
        }}
      >
        <div className="repo-card" style={{ padding: 20 }}>
          <div className="section-header" style={{ marginBottom: 10 }}>
            <h2>Clasificación Automática (Smart Import)</h2>
            <span
              className="badge-pill"
              style={{ background: '#FFF8CC', color: '#000', border: '1px solid #FFD500' }}
            >
              Motor Legal BSC
            </span>
          </div>
          <p style={{ fontSize: 12.5, color: 'var(--bsc-text-muted)', marginTop: 0 }}>
            Sube un archivo <strong>PDF, DOCX o TXT</strong>. El sistema analiza cláusulas, partes,
            montos y normativa (FEF/LigaPro, SENADI, Fideicomisos, SLA) para asignarlo al módulo
            correcto.
          </p>
          <div
            className="smart-dropzone"
            onClick={() => onOpenSmartUpload()}
            onDragOver={(e) => {
              e.preventDefault();
              e.currentTarget.classList.add('dragging');
            }}
            onDragLeave={(e) => e.currentTarget.classList.remove('dragging')}
            onDrop={(e) => {
              e.preventDefault();
              e.currentTarget.classList.remove('dragging');
              const dropped = e.dataTransfer.files?.[0];
              if (dropped) onOpenSmartUpload(dropped);
            }}
          >
            <UploadCloud size={30} color="#000" style={{ marginBottom: 8 }} />
            <div style={{ fontWeight: 700, fontSize: 13.5, color: '#000' }}>
              Arrastra un contrato aquí o haz clic para analizar
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--bsc-text-muted)', marginTop: 4 }}>
              También incluye 7 contratos de prueba listos para testear el clasificador
            </div>
          </div>
        </div>

        <div className="repo-card" style={{ padding: 20 }}>
          <div className="section-header" style={{ marginBottom: 10 }}>
            <h2>Actividad Reciente del Repositorio</h2>
            <button className="btn-bsc-outline" onClick={onOpenWorkflows} style={{ padding: '5px 10px', fontSize: 11.5 }}>
              Flujos <ArrowRight size={13} />
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {recentContracts.map((c) => {
              const mod = MODULE_MAP[c.moduleId];
              const stage = STAGE_CONFIG[c.stage];
              const risk = RISK_CONFIG[c.riskLevel];
              return (
                <div
                  key={c.id}
                  onClick={() => onSelectContract(c)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    padding: '10px 12px',
                    borderRadius: 8,
                    border: '1px solid var(--bsc-surface-muted)',
                    cursor: 'pointer',
                    background: '#fafafa',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 3 }}>
                      <span className="code-chip">{c.code}</span>
                      <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--bsc-text-muted)' }}>
                        {mod.name}
                      </span>
                    </div>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: 13,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {c.title}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                    <span
                      className="badge-pill"
                      style={{ background: stage.bg, color: stage.text, border: `1px solid ${stage.border}` }}
                    >
                      {stage.shortLabel}
                    </span>
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: risk.dot,
                        display: 'inline-block',
                      }}
                      title={risk.label}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
