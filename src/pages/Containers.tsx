import { PlayCircle, Square, RefreshCw } from 'lucide-react';
import DataTable, { Column } from '../components/DataTable';
import { cn } from '../lib/utils';

type ContainerRow = {
  name: string;
  image: string;
  status: 'running' | 'exited' | 'restarting';
  uptime: string;
  ports: string;
};

const containers: ContainerRow[] = [
  { name: 'api-gateway', image: 'nginx:1.25', status: 'running', uptime: '3h 21m', ports: '80 -> 8080' },
  { name: 'billing-service', image: 'node:20', status: 'restarting', uptime: '2m', ports: '3000 -> 3000' },
  { name: 'ml-worker', image: 'python:3.11', status: 'running', uptime: '1d 4h', ports: '-' },
  { name: 'jobs-processor', image: 'alpine:3.19', status: 'exited', uptime: 'parado', ports: '-' },
  { name: 'redis-cache', image: 'redis:7.2', status: 'running', uptime: '6h 52m', ports: '6379 -> 6379' },
];

const columns: Column<ContainerRow>[] = [
  { key: 'name', header: 'Container' },
  { key: 'image', header: 'Imagem', className: 'text-slate-400' },
  {
    key: 'status',
    header: 'Status',
    render: (row) => {
      const label =
        row.status === 'running' ? 'Em execução' : row.status === 'restarting' ? 'Reiniciando' : 'Parado';
      const tone =
        row.status === 'running'
          ? 'bg-emerald-500/15 text-emerald-300'
          : row.status === 'restarting'
          ? 'bg-amber-500/15 text-amber-300'
          : 'bg-rose-500/15 text-rose-300';
      return <span className={cn('rounded-full px-3 py-1 text-xs', tone)}>{label}</span>;
    },
  },
  { key: 'uptime', header: 'Uptime', className: 'text-slate-300' },
  { key: 'ports', header: 'Portas', className: 'text-slate-400' },
  {
    key: 'actions',
    header: '',
    render: (row) => (
      <div className="flex items-center gap-2">
        <button className="rounded-lg border border-white/5 bg-surface-300/50 px-2 py-1 text-xs text-slate-200 transition hover:border-accent-500/40 hover:text-white">
          <RefreshCw size={14} />
        </button>
        {row.status === 'running' ? (
          <button className="rounded-lg border border-white/5 bg-surface-300/50 px-2 py-1 text-xs text-slate-200 transition hover:border-rose-400/30 hover:text-white">
            <Square size={14} />
          </button>
        ) : (
          <button className="rounded-lg border border-white/5 bg-surface-300/50 px-2 py-1 text-xs text-slate-200 transition hover:border-emerald-400/30 hover:text-white">
            <PlayCircle size={14} />
          </button>
        )}
      </div>
    ),
  },
];

function Containers() {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/5 bg-surface-200 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">Inventário</p>
            <h3 className="text-lg font-semibold text-white">Containers</h3>
          </div>
          <div className="flex items-center gap-2">
            <button className="rounded-xl bg-accent-500 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:brightness-110">
              Novo container
            </button>
          </div>
        </div>
        <div className="mt-4">
          <DataTable data={containers} columns={columns} />
        </div>
      </div>
    </div>
  );
}

export default Containers;
