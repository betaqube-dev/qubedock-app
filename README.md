# QubeDock UI

Interface web para monitorar e operar containers Docker. O app oferece login protegido, visão geral do cluster e ações básicas (start/stop/restart/delete) sobre containers, consumindo uma API backend local.

## Stack
- React 18 + TypeScript + Vite
- Tailwind CSS, Radix UI, lucide-react
- Sonner para toasts

## Requisitos
- Node.js 18+ e npm
- Backend exposto em `http://localhost:8080/api` (endpoints listados abaixo)

## Instalação e uso
```bash
npm install          # instala dependências
npm run dev          # modo desenvolvimento em http://localhost:5173
npm run build        # build de produção em dist/
npm run preview      # pré-visualiza o build
npm run lint         # checagem de tipos (tsc --noEmit)
```

## Endpoints esperados
- `POST /auth/login` → `{ token: string }` (armazenado em `localStorage` com chave `qd_token`)
- `GET /system/metrics` → métricas do cluster (`SystemMetrics` em `src/services/api.ts`)
- `GET /docker/containers?all=true` → lista de containers (campos Id, Names, Image, Ports, State, Status)
- `POST /docker/containers/:id/start|stop|restart` e `DELETE /docker/containers/:id` para controle
- `GET /cluster/info` → infos do cluster (`ClusterInfo` em `src/services/clusterApi.ts`)

## Estrutura rápida
- `src/App.tsx`: rotas públicas (login) e protegidas (dashboard, containers)
- `src/contexts/AuthContext.tsx`: fluxo de autenticação e persistência do token
- `src/pages/Dashboard.tsx`: cards de métricas do sistema
- `src/pages/Containers.tsx`: tabela com ações sobre containers
- `src/components/*`: layout (Sidebar, Topbar, PageContainer) e utilitários (DataTable, Skeleton)
- `src/services/*`: clients HTTP e tipos das respostas

## Configuração
- Endereços de API estão hardcoded em `src/services/api.ts` e `src/services/clusterApi.ts`; ajuste para o ambiente desejado.
- A versão exibida na sidebar é injetada via Vite (`__APP_VERSION__` definido a partir de `package.json`).

## Autenticação
- Usuário é redirecionado para `/login` quando não há token.
- Token JWT é incluído no header `Authorization: Bearer <token>` em todas as chamadas via `apiFetch`.
- Status 403 limpa o token e envia de volta para o login.

## Temas e estilo
- Tema escuro aplicado globalmente (`index.css`); fontes base Inter/system.
- Cores e superfícies definidas no Tailwind (`tailwind.config.cjs`).
