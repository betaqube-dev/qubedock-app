import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Box, Settings, Activity } from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/containers', label: 'Containers', icon: Box },
  { to: '#', label: 'Monitoramento', icon: Activity, disabled: true },
  { to: '#', label: 'Configurações', icon: Settings, disabled: true },
];

function Sidebar() {
  return (
    <aside className="sticky left-0 top-0 hidden h-screen w-72 flex-shrink-0 flex-col bg-surface-200/70 backdrop-blur lg:flex">
      <div className="flex items-center gap-3 px-6 pb-6 pt-8">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-500 to-surface-400 text-lg font-semibold text-white shadow-card">
          Q
        </div>
        <div>
          <p className="text-lg font-semibold text-white">QubeDock</p>
          <p className="text-xs text-slate-400">Orquestração simplificada</p>
        </div>
      </div>
      <nav className="mt-2 flex-1 space-y-1 px-4">
        {navItems.map(({ to, label, icon: Icon, disabled }) => {
          if (disabled) {
            return (
              <div
                key={label}
                className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-slate-600"
              >
                <Icon size={18} />
                {label}
              </div>
            );
          }

          return (
            <NavLink
              key={label}
              to={to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition duration-150',
                  isActive
                    ? 'bg-surface-300 text-white shadow-inner'
                    : 'text-slate-300 hover:bg-surface-200 hover:text-white',
                )
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          );
        })}
      </nav>
      <div className="px-6 pb-8">
        <div className="rounded-xl border border-white/5 bg-surface-200/70 p-4 text-xs text-slate-300">
          <p className="font-semibold text-slate-100">Cluster beta</p>
          <p className="mt-1 text-slate-400">docker.local</p>
          <div className="mt-3 flex items-center justify-between text-[11px]">
            <span className="rounded-full bg-emerald-500/15 px-2 py-1 text-emerald-300">Saudável</span>
            <span className="text-slate-500">v0.1.0</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
