import { useEffect, useMemo, useState } from 'react';
import { PlayCircle, RefreshCw, Square, Trash } from 'lucide-react';
import { toast } from 'sonner';
import DataTable, { Column } from '../components/DataTable';
import { cn } from '../lib/utils';
import { controlDockerContainer, DockerContainer, fetchDockerContainers } from '../services/api';

type TableRow = {
  id: string;
  fullId: string;
  name: string;
  image: string;
  ports: string;
  state: string;
  status: string;
  rawState: string;
};

function mapPorts(ports: DockerContainer['Ports']) {
  if (!ports || ports.length === 0) return '-';
  return ports
    .map((port) => {
      const target = `${port.PrivatePort}/${port.Type}`;
      if (port.PublicPort) {
        const host = port.IP ?? '0.0.0.0';
        return `${host}:${port.PublicPort} -> ${target}`;
      }
      return target;
    })
    .join(', ');
}

function formatName(names: DockerContainer['Names']) {
  if (!names || names.length === 0) return '-';
  return names.map((n) => n.replace(/^\//, '')).join(', ');
}

function stateTone(state: string) {
  const normalized = state.toLowerCase();
  if (normalized === 'running') return 'bg-emerald-500/15 text-emerald-300';
  if (normalized === 'restarting') return 'bg-amber-500/15 text-amber-300';
  return 'bg-rose-500/15 text-rose-300';
}

function Containers() {
  const [containers, setContainers] = useState<DockerContainer[]>([]);
  const [loading, setLoading] = useState(true);
  const [actioningId, setActioningId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<TableRow | null>(null);

  const loadContainers = () =>
    fetchDockerContainers()
      .then(setContainers)
      .finally(() => setLoading(false));

  useEffect(() => {
    loadContainers();
  }, []);

  const rows: TableRow[] = useMemo(
    () =>
      containers.map((c) => ({
        id: c.Id.slice(0, 12),
        fullId: c.Id,
        name: formatName(c.Names),
        image: c.Image,
        ports: mapPorts(c.Ports),
        state: c.State,
        status: c.Status,
        rawState: c.State.toLowerCase(),
      })),
    [containers],
  );

  const columns: Column<TableRow>[] = [
    { key: 'id', header: 'ID' },
    { key: 'name', header: 'Nome', className: 'text-slate-200' },
    { key: 'image', header: 'Imagem', className: 'text-slate-400' },
    { key: 'ports', header: 'Portas', className: 'text-slate-400' },
    {
      key: 'state',
      header: 'Estado',
      render: (row) => (
        <span className={cn('rounded-full px-3 py-1 text-xs', stateTone(row.rawState))}>{row.state}</span>
      ),
    },
    { key: 'status', header: 'Status', className: 'text-slate-400' },
    {
      key: 'actions',
      header: '',
      render: (row) => {
        const disabled = actioningId === row.fullId;
        return (
          <div className="flex items-center gap-2">
            <button
              disabled={disabled}
              onClick={() => handleAction(row.fullId, 'restart')}
              className="rounded-lg border border-white/5 bg-surface-300/50 px-2 py-1 text-xs text-slate-200 transition hover:border-accent-500/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RefreshCw size={14} />
            </button>
            {row.rawState === 'running' ? (
              <button
                disabled={disabled}
                onClick={() => handleAction(row.fullId, 'stop')}
                className="rounded-lg border border-white/5 bg-surface-300/50 px-2 py-1 text-xs text-slate-200 transition hover:border-rose-400/30 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Square size={14} />
              </button>
            ) : (
              <button
                disabled={disabled}
                onClick={() => handleAction(row.fullId, 'start')}
                className="rounded-lg border border-white/5 bg-surface-300/50 px-2 py-1 text-xs text-slate-200 transition hover:border-emerald-400/30 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                <PlayCircle size={14} />
              </button>
            )}
            <button
              disabled={disabled}
              onClick={() => setDeleteTarget(row)}
              className="rounded-lg border border-white/5 bg-surface-300/50 px-2 py-1 text-xs text-slate-200 transition hover:border-rose-400/30 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Trash size={14} />
            </button>
          </div>
        );
      },
    },
  ];

  const handleAction = async (id: string, action: 'start' | 'stop' | 'restart' | 'delete') => {
    setActioningId(id);
    try {
      await controlDockerContainer(id, action);
      await loadContainers();
      toast.success(actionMessage(action, id));
    } catch (err) {
      console.error(err);
      toast.error(`Falha ao ${actionLabel(action)} o container ${id.slice(0, 12)}`);
    } finally {
      setActioningId(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    await handleAction(deleteTarget.fullId, 'delete');
    setDeleteTarget(null);
  };

  const actionMessage = (action: 'start' | 'stop' | 'restart' | 'delete' | 'create', id: string) => {
    return `Container ${id.slice(0, 12)} ${actionResult(action)} com sucesso`;
  };

  const actionLabel = (action: 'start' | 'stop' | 'restart' | 'delete') => {
    return action === 'start'
      ? 'iniciar'
      : action === 'stop'
      ? 'parar'
      : action === 'restart'
      ? 'reiniciar'
      : 'excluir';
  };

  const actionResult = (action: 'start' | 'stop' | 'restart' | 'delete' | 'create') => {
    return action === 'start'
      ? 'iniciado'
      : action === 'stop'
      ? 'parado'
      : action === 'restart'
      ? 'reiniciado'
      : action === 'delete'
      ? 'excluido'
      : 'criado';
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/5 bg-surface-200 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">Inventario</p>
            <h3 className="text-lg font-semibold text-white">Containers</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => loadContainers()}
              className="rounded-xl border border-white/5 bg-surface-300/70 px-3 py-2 text-sm text-slate-200 transition hover:border-accent-500/40 hover:text-white"
            >
              Recarregar
            </button>
            <button
              onClick={() => toast.success(actionMessage('create', 'novo'))}
              className="rounded-xl bg-accent-500 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:brightness-110"
            >
              Novo container
            </button>
          </div>
        </div>
        <div className="mt-4">
          <DataTable
            data={rows}
            columns={columns}
            emptyMessage={loading ? 'Carregando containers...' : 'Nenhum container encontrado'}
          />
        </div>
      </div>

      {deleteTarget ? (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-md rounded-2xl border border-white/5 bg-surface-200 p-6 text-slate-200 shadow-card">
            <h3 className="text-lg font-semibold text-white">Confirmar exclusão</h3>
            <p className="mt-2 text-sm text-slate-400">
              Deseja remover o container <span className="text-white">{deleteTarget.name}</span> ({deleteTarget.id})?
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-accent-500/40"
              >
                Cancelar
              </button>
              <button
                onClick={confirmDelete}
                className="rounded-xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
              >
                Excluir
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <div className="pointer-events-none fixed right-4 top-4 z-50 space-y-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto rounded-xl border border-white/5 bg-surface-200 px-4 py-3 text-sm text-slate-100 shadow-card"
          >
            {toast.message}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Containers;
