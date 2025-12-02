import { useEffect, useState } from 'react';
import { Activity, Cpu, Gauge, Server, ShieldCheck } from 'lucide-react';
import { fetchSystemMetrics, SystemMetrics } from '../services/api';

const activity = [
  { title: 'Container api-gateway reiniciado', time: 'ha 12 min', tag: 'Info' },
  { title: 'Novo deploy do service-ml', time: 'ha 48 min', tag: 'Deploy' },
  { title: 'Pull da imagem redis:7.2', time: 'ha 1h', tag: 'Imagem' },
  { title: 'Escalonamento do worker-x2', time: 'ha 2h', tag: 'AutoScale' },
];

const workloads = [
  { name: 'api-gateway', status: 'Healthy', load: 42, node: 'node-01' },
  { name: 'payment-service', status: 'Degraded', load: 71, node: 'node-03' },
  { name: 'ml-worker', status: 'Healthy', load: 33, node: 'node-02' },
  { name: 'jobs-processor', status: 'Healthy', load: 51, node: 'node-02' },
];

function Dashboard() {
  const [metrics, setMetrics] = useState<SystemMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSystemMetrics()
      .then(setMetrics)
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    {
      label: 'Containers ativos',
      value: metrics ? metrics.activeContainers : '-',
      delta: metrics ? `${metrics.activeContainersDelta >= 0 ? '+' : ''}${metrics.activeContainersDelta}` : '-',
      icon: Server,
    },
    {
      label: 'CPU media',
      value: metrics ? `${metrics.cpuAverage.toFixed(1)}%` : '-',
      delta: 'ultimas leituras',
      icon: Cpu,
    },
    {
      label: 'Memoria em uso',
      value: metrics ? `${metrics.memoryUsage.toFixed(1)}%` : '-',
      delta: metrics
        ? `${metrics.memoryUsageGb.toFixed(1)} GB usados | ${metrics.memoryAvailableGb.toFixed(
            1,
          )} GB livres | ${metrics.memoryTotalGb.toFixed(1)} GB`
        : '-',
      icon: Gauge,
    },
    {
      label: 'Status',
      value: metrics ? metrics.status : '-',
      delta: metrics ? `uptime ${metrics.uptimeHours}h` : '-',
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="card-grid">
        {cards.map((metric) => (
          <div
            key={metric.label}
            className="glass-card flex items-start justify-between rounded-2xl p-4 transition hover:-translate-y-0.5"
          >
            <div>
              <p className="text-sm text-slate-400">{metric.label}</p>
              <p className="mt-2 text-2xl font-semibold text-white">{metric.value}</p>
              <p className="mt-1 text-xs text-accent-400">{metric.delta}</p>
            </div>
            <div className="rounded-xl bg-accent-500/15 p-3 text-accent-500">
              <metric.icon size={20} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          <div className="rounded-2xl border border-white/5 bg-surface-200 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Visao do cluster</p>
                <h3 className="text-lg font-semibold text-white">Utilizacao ao longo do tempo</h3>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs text-emerald-300">
                Operacional
              </span>
            </div>
            <div className="mt-6 grid grid-cols-4 gap-4 text-sm text-slate-300">
              <div>
                <p className="text-xs text-slate-500">CPU</p>
                <p className="mt-1 text-white">
                  {metrics ? `${metrics.cpuAverage.toFixed(1)}%` : loading ? 'Carregando...' : '-'}
                </p>
                <div className="mt-2 h-2 w-full rounded-full bg-surface-300">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-accent-500 to-accent-400"
                    style={{ width: `${metrics ? metrics.cpuAverage : 0}%` }}
                  />
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-500">Memoria</p>
                <p className="mt-1 text-white">
                  {metrics ? `${metrics.memoryUsage.toFixed(1)}%` : loading ? 'Carregando...' : '-'}
                </p>
                <div className="mt-2 h-2 w-full rounded-full bg-surface-300">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-accent-500 to-accent-400"
                    style={{ width: `${metrics ? metrics.memoryUsage : 0}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-400">
                  {metrics
                    ? `${metrics.memoryUsageGb.toFixed(1)} GB usados • ${metrics.memoryAvailableGb.toFixed(
                        1,
                      )} GB livres • ${metrics.memoryTotalGb.toFixed(1)} GB`
                    : loading
                    ? 'Carregando...'
                    : '-'}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Rede</p>
                <p className="mt-1 text-white">18.2 MB/s</p>
                <div className="mt-2 h-2 w-full rounded-full bg-surface-300">
                  <div className="h-2 rounded-full bg-gradient-to-r from-accent-500 to-accent-400" style={{ width: '55%' }} />
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-500">Disco</p>
                <p className="mt-1 text-white">31%</p>
                <div className="mt-2 h-2 w-full rounded-full bg-surface-300">
                  <div className="h-2 rounded-full bg-gradient-to-r from-accent-500 to-accent-400" style={{ width: '31%' }} />
                </div>
              </div>
            </div>
            <div className="mt-6 rounded-xl bg-surface-300/40 p-4 text-sm text-slate-300">
              <div className="flex items-center gap-2 text-accent-400">
                <Activity size={16} />
                <span>Fluxo em tempo real</span>
              </div>
              <p className="mt-2 text-slate-400">
                Monitore rapidamente consumo e tendencias. Graficos detalhados podem ser conectados via API.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/5 bg-surface-200 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Workloads</p>
                <h3 className="text-lg font-semibold text-white">Distribuicao por no</h3>
              </div>
              <span className="text-xs text-slate-500">Atualizado agora</span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {workloads.map((item) => (
                <div key={item.name} className="rounded-xl border border-white/5 bg-surface-300/50 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-400">{item.node}</p>
                      <p className="text-base font-semibold text-white">{item.name}</p>
                    </div>
                    <span
                      className={
                        item.status === 'Healthy'
                          ? 'rounded-full bg-emerald-500/15 px-3 py-1 text-xs text-emerald-300'
                          : 'rounded-full bg-amber-500/15 px-3 py-1 text-xs text-amber-300'
                      }
                    >
                      {item.status}
                    </span>
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>Carga</span>
                      <span>{item.load}%</span>
                    </div>
                    <div className="mt-1 h-2 w-full rounded-full bg-surface-400/60">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-accent-500 to-accent-400"
                        style={{ width: `${item.load}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-white/5 bg-surface-200 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Atividade</p>
                <h3 className="text-lg font-semibold text-white">Eventos recentes</h3>
              </div>
              <span className="text-xs text-slate-500">Log</span>
            </div>
            <ul className="mt-4 space-y-3">
              {activity.map((item) => (
                <li key={item.title} className="rounded-xl bg-surface-300/50 p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-white">{item.title}</p>
                    <span className="text-xs text-slate-500">{item.time}</span>
                  </div>
                  <span className="mt-2 inline-flex rounded-full bg-surface-100/40 px-2 py-1 text-[11px] text-accent-400">
                    {item.tag}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/5 bg-gradient-to-br from-surface-200 to-surface-300 p-5">
            <p className="text-sm text-slate-400">Proximos passos</p>
            <h3 className="text-lg font-semibold text-white">Conecte ao Docker API</h3>
            <p className="mt-2 text-sm text-slate-300">
              Configure a pasta de servicos para consumir endpoints e preencher os dashboards em tempo real.
            </p>
            <button className="mt-4 inline-flex items-center justify-center rounded-xl bg-accent-500 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:brightness-110">
              Ver documentacao
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
