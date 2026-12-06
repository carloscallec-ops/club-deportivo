import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  FolderOpen,
  GitBranch,
  LayoutDashboard,
  Menu,
  RotateCcw,
  Search,
  Sparkles,
  UploadCloud,
  X,
} from 'lucide-react';
import { AlertsView } from './components/AlertsView';
import { BscEmblem, daysUntil, ModuleIcon } from './components/BscEmblem';
import { ContractDetailDrawer } from './components/ContractDetailDrawer';
import { DashboardView } from './components/DashboardView';
import { ModuleRepositoryView } from './components/ModuleRepositoryView';
import { SmartUploadModal } from './components/SmartUploadModal';
import { WorkflowsView } from './components/WorkflowsView';
import { CONTRACT_MODULES, MODULE_MAP, STAGE_CONFIG } from './data/modules';
import { INITIAL_CONTRACTS } from './data/seedContracts';
import type { ContractModuleId, ContractRecord, ContractStage } from './types/clm';

type ActiveView =
  | { type: 'dashboard' }
  | { type: 'todos' }
  | { type: 'workflows' }
  | { type: 'alerts' }
  | { type: 'module'; moduleId: ContractModuleId };

const STORAGE_KEY = 'bsc_clm_contracts_v1';

function loadInitialContracts(): ContractRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as ContractRecord[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Fallback to initial contracts
  }
  return INITIAL_CONTRACTS;
}

export function App() {
  const [contracts, setContracts] = useState<ContractRecord[]>(loadInitialContracts);
  const [activeView, setActiveView] = useState<ActiveView>({ type: 'dashboard' });
  const [globalSearch, setGlobalSearch] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [uploadInitialFile, setUploadInitialFile] = useState<File | null>(null);
  const [uploadModuleHint, setUploadModuleHint] = useState<ContractModuleId | undefined>(undefined);
  const [selectedContractId, setSelectedContractId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(contracts));
    } catch {
      // Ignore quota errors
    }
  }, [contracts]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4500);
    return () => clearTimeout(timer);
  }, [toast]);

  const selectedContract = useMemo(
    () => contracts.find((c) => c.id === selectedContractId) ?? null,
    [contracts, selectedContractId],
  );

  const alertCount = useMemo(
    () =>
      contracts.filter(
        (c) =>
          c.stage !== 'finalizado' &&
          (c.stage === 'por_vencer' || c.riskLevel === 'alto' || daysUntil(c.endDate) <= 60),
      ).length,
    [contracts],
  );

  const openSmartUpload = (opts?: { file?: File; moduleHint?: ContractModuleId }) => {
    setUploadInitialFile(opts?.file ?? null);
    setUploadModuleHint(opts?.moduleHint);
    setUploadModalOpen(true);
  };

  const handleSaveNewContract = (record: ContractRecord) => {
    setContracts((prev) => [record, ...prev]);
    setActiveView({ type: 'module', moduleId: record.moduleId });
    setSelectedContractId(record.id);
    setToast(
      `Contrato ${record.code} clasificado y archivado en Módulo ${MODULE_MAP[record.moduleId].name}.`,
    );
  };

  const handleUpdateContract = (updated: ContractRecord) => {
    setContracts((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  };

  const handleDeleteContract = (id: string) => {
    setContracts((prev) => prev.filter((c) => c.id !== id));
    setToast('Contrato eliminado del repositorio local.');
  };

  const handleAdvanceStage = (contract: ContractRecord, nextStage: ContractStage) => {
    const now = new Date().toISOString();
    const updated: ContractRecord = {
      ...contract,
      stage: nextStage,
      updatedAt: now,
      auditTrail: [
        {
          id: `aud-${Date.now()}`,
          date: now.slice(0, 10),
          actor: contract.owner,
          action: `Avanzado a ${STAGE_CONFIG[nextStage].shortLabel}`,
          note: 'Aprobación rápida desde tablero de flujos.',
          stage: nextStage,
        },
        ...contract.auditTrail,
      ],
    };
    handleUpdateContract(updated);
    setToast(`${contract.code} avanzado a ${STAGE_CONFIG[nextStage].shortLabel}.`);
  };

  const handleResetDemoData = () => {
    setContracts(INITIAL_CONTRACTS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_CONTRACTS));
    setToast('Datos iniciales de demostración restaurados.');
  };

  const navigate = (view: ActiveView) => {
    setActiveView(view);
    setSidebarOpen(false);
  };

  return (
    <div className="clm-shell">
      {/* Sidebar */}
      <aside className={`clm-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="clm-brand">
          <BscEmblem size={40} />
          <div className="clm-brand-text">
            <h1>Barcelona SC</h1>
            <span>Legal CLM · Ecuador</span>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="mobile-menu-btn"
            style={{ marginLeft: 'auto', padding: 4 }}
            aria-label="Cerrar menú"
          >
            <X size={18} />
          </button>
        </div>

        <div className="clm-sidebar-cta">
          <button
            type="button"
            className="btn-bsc-primary"
            style={{ width: '100%' }}
            onClick={() => openSmartUpload()}
          >
            <UploadCloud size={16} />
            Subir y Clasificar
          </button>
        </div>

        <div className="nav-section-label">Gestión CLM</div>
        <ul className="nav-list">
          <li>
            <button
              type="button"
              className={`nav-item-btn ${activeView.type === 'dashboard' ? 'active' : ''}`}
              onClick={() => navigate({ type: 'dashboard' })}
            >
              <span className="nav-item-left">
                <LayoutDashboard size={16} />
                <span className="nav-item-label">Panel Ejecutivo</span>
              </span>
            </button>
          </li>
          <li>
            <button
              type="button"
              className={`nav-item-btn ${activeView.type === 'todos' ? 'active' : ''}`}
              onClick={() => navigate({ type: 'todos' })}
            >
              <span className="nav-item-left">
                <FolderOpen size={16} />
                <span className="nav-item-label">Todos los Contratos</span>
              </span>
              <span className="nav-count-badge">{contracts.length}</span>
            </button>
          </li>
          <li>
            <button
              type="button"
              className={`nav-item-btn ${activeView.type === 'workflows' ? 'active' : ''}`}
              onClick={() => navigate({ type: 'workflows' })}
            >
              <span className="nav-item-left">
                <GitBranch size={16} />
                <span className="nav-item-label">Flujos de Aprobación</span>
              </span>
            </button>
          </li>
          <li>
            <button
              type="button"
              className={`nav-item-btn ${activeView.type === 'alerts' ? 'active' : ''}`}
              onClick={() => navigate({ type: 'alerts' })}
            >
              <span className="nav-item-left">
                <AlertTriangle size={16} />
                <span className="nav-item-label">Vencimientos y Riesgos</span>
              </span>
              {alertCount > 0 && (
                <span className="nav-count-badge nav-alert-badge">{alertCount}</span>
              )}
            </button>
          </li>
        </ul>

        <div className="nav-section-label">7 Módulos de Contratos</div>
        <ul className="nav-list">
          {CONTRACT_MODULES.map((mod) => {
            const count = contracts.filter((c) => c.moduleId === mod.id).length;
            const isActive = activeView.type === 'module' && activeView.moduleId === mod.id;
            return (
              <li key={mod.id}>
                <button
                  type="button"
                  className={`nav-item-btn ${isActive ? 'active' : ''}`}
                  onClick={() => navigate({ type: 'module', moduleId: mod.id })}
                >
                  <span className="nav-item-left">
                    <ModuleIcon moduleId={mod.id} size={15} />
                    <span className="nav-item-label">
                      {mod.number}. {mod.name}
                    </span>
                  </span>
                  <span className="nav-count-badge">{count}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="clm-sidebar-footer">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontWeight: 700, color: '#FFD500' }}>Modo Local Activo</span>
            <button
              type="button"
              onClick={handleResetDemoData}
              title="Restaurar contratos iniciales de ejemplo"
              style={{
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                borderRadius: 5,
                padding: '3px 6px',
                fontSize: 10,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <RotateCcw size={10} />
              Restaurar
            </button>
          </div>
          <div>Estadio Monumental Banco Pichincha · Guayaquil</div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="clm-main">
        <header className="clm-topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Abrir navegación"
            >
              <Menu size={19} />
            </button>
            <div className="global-search-box">
              <Search size={16} color="#5B5B5B" />
              <input
                type="text"
                placeholder="Buscar en los 7 módulos (jugador, sponsor, banco, RUC, código BSC...)"
                value={globalSearch}
                onChange={(e) => {
                  setGlobalSearch(e.target.value);
                  if (e.target.value.trim() && activeView.type === 'dashboard') {
                    setActiveView({ type: 'todos' });
                  }
                }}
              />
              {globalSearch && (
                <button
                  type="button"
                  onClick={() => setGlobalSearch('')}
                  style={{ border: 'none', background: 'transparent', cursor: 'pointer', padding: 2 }}
                  aria-label="Limpiar búsqueda"
                >
                  <X size={14} color="#5B5B5B" />
                </button>
              )}
            </div>
          </div>

          <div className="topbar-right">
            <span className="topbar-pill">
              <Sparkles size={13} />
              Clasificador IA Local
            </span>
            <button
              type="button"
              className="btn-bsc-dark"
              onClick={() =>
                openSmartUpload({
                  moduleHint: activeView.type === 'module' ? activeView.moduleId : undefined,
                })
              }
            >
              <UploadCloud size={15} />
              Nuevo Contrato
            </button>
          </div>
        </header>

        <div className="clm-content">
          {activeView.type === 'dashboard' && (
            <DashboardView
              contracts={contracts}
              onSelectModule={(moduleId) => navigate({ type: 'module', moduleId })}
              onOpenSmartUpload={(file) => openSmartUpload({ file })}
              onSelectContract={(c) => setSelectedContractId(c.id)}
              onOpenWorkflows={() => navigate({ type: 'workflows' })}
              onOpenAlerts={() => navigate({ type: 'alerts' })}
            />
          )}

          {activeView.type === 'todos' && (
            <ModuleRepositoryView
              moduleId="todos"
              contracts={contracts}
              globalSearch={globalSearch}
              onSelectContract={(c) => setSelectedContractId(c.id)}
              onOpenSmartUpload={(moduleHint) => openSmartUpload({ moduleHint })}
            />
          )}

          {activeView.type === 'module' && (
            <ModuleRepositoryView
              moduleId={activeView.moduleId}
              contracts={contracts}
              globalSearch={globalSearch}
              onSelectContract={(c) => setSelectedContractId(c.id)}
              onOpenSmartUpload={(moduleHint) => openSmartUpload({ moduleHint })}
            />
          )}

          {activeView.type === 'workflows' && (
            <WorkflowsView
              contracts={contracts}
              onSelectContract={(c) => setSelectedContractId(c.id)}
              onAdvanceStage={handleAdvanceStage}
            />
          )}

          {activeView.type === 'alerts' && (
            <AlertsView
              contracts={contracts}
              onSelectContract={(c) => setSelectedContractId(c.id)}
            />
          )}
        </div>
      </main>

      {/* Modals & Drawers */}
      <SmartUploadModal
        isOpen={uploadModalOpen}
        initialFile={uploadInitialFile}
        defaultModuleHint={uploadModuleHint}
        existingContracts={contracts}
        onClose={() => {
          setUploadModalOpen(false);
          setUploadInitialFile(null);
        }}
        onSaveContract={handleSaveNewContract}
      />

      <ContractDetailDrawer
        contract={selectedContract}
        onClose={() => setSelectedContractId(null)}
        onUpdateContract={handleUpdateContract}
        onDeleteContract={handleDeleteContract}
      />

      {/* Toast */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            bottom: 22,
            right: 22,
            zIndex: 80,
            background: '#000000',
            color: '#FFD500',
            border: '2px solid #FFD500',
            borderRadius: 10,
            padding: '12px 18px',
            fontSize: 13,
            fontWeight: 700,
            boxShadow: '0 10px 25px rgba(0,0,0,0.28)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Sparkles size={16} />
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
