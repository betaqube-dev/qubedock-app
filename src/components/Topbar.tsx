import * as Avatar from '@radix-ui/react-avatar';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import * as Tooltip from '@radix-ui/react-tooltip';
import { Bell, LogOut, MoonStar, Search } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

function Topbar() {
  const { logout } = useAuth();

  return (
    <Tooltip.Provider delayDuration={120}>
      <header className="sticky top-0 z-10 flex items-center justify-between bg-surface-100/70 px-6 py-4 backdrop-blur lg:px-10">
        <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-surface-200 px-3 py-2 text-sm text-slate-300">
          <Search size={16} className="text-slate-500" />
          <input
            aria-label="Buscar"
            placeholder="Buscar containers, imagens ou volumes..."
            className="w-72 bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-3">
          <Tooltip.Root>
            <Tooltip.Trigger asChild>
              <button
                type="button"
                className="rounded-full border border-white/5 bg-surface-200 p-2 text-slate-300 transition hover:text-white"
              >
                <MoonStar size={18} />
              </button>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                sideOffset={6}
                className="rounded-lg border border-white/5 bg-surface-200 px-3 py-2 text-xs text-slate-200 shadow-lg"
              >
                Tema escuro ativo
                <Tooltip.Arrow className="fill-surface-200" />
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>

          <Tooltip.Root>
            <Tooltip.Trigger asChild>
              <button
                type="button"
                className="rounded-full border border-white/5 bg-surface-200 p-2 text-slate-300 transition hover:text-white"
              >
                <Bell size={18} />
              </button>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                sideOffset={6}
                className="rounded-lg border border-white/5 bg-surface-200 px-3 py-2 text-xs text-slate-200 shadow-lg"
              >
                Nenhuma notificação
                <Tooltip.Arrow className="fill-surface-200" />
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>

          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button className="flex items-center gap-2 rounded-full border border-white/5 bg-surface-200 px-2 py-1 transition hover:border-accent-500/40">
                <Avatar.Root className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-accent-500 to-surface-400 text-sm font-semibold text-white">
                  <Avatar.Image src="" alt="Samuel" />
                  <Avatar.Fallback delayMs={300}>SA</Avatar.Fallback>
                </Avatar.Root>
                <div className="hidden text-left text-xs leading-tight text-slate-300 sm:block">
                  <p className="text-slate-100">Samuel</p>
                  <p>Administrador</p>
                </div>
              </button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content
                align="end"
                sideOffset={8}
                className="w-48 rounded-xl border border-white/5 bg-surface-200 p-2 text-sm text-slate-200 shadow-lg"
              >
                <DropdownMenu.Label className="px-2 py-1 text-xs text-slate-500">
                  Conta
                </DropdownMenu.Label>
                <DropdownMenu.Item
                  onSelect={() => logout()}
                  className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-slate-200 outline-none transition hover:bg-surface-300"
                >
                  <LogOut size={16} />
                  Desconectar
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
      </header>
    </Tooltip.Provider>
  );
}

export default Topbar;
