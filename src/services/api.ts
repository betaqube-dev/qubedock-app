import { apiFetch } from './http';

const API_BASE = 'http://localhost:8080/api';

export async function login(payload: { email: string; password: string }) {
  return apiFetch<{ token: string }>(`${API_BASE}/auth/login`, {
    method: 'POST',
    body: payload,
  });
}

export const dockerApi = {
  baseUrl: 'http://localhost:2375',
  async fetchContainers() {
    return [];
  },
  async fetchStats() {
    return { cpu: 0, memory: 0, network: 0, disk: 0 };
  },
};

export type DockerApi = typeof dockerApi;

export type SystemMetrics = {
  activeContainers: number;
  activeContainersDelta: number;
  cpuAverage: number;
  memoryUsage: number;
  memoryUsageGb: number;
  memoryAvailableGb: number;
  memoryTotalGb: number;
  status: string;
  uptimeHours: number;
};

export async function fetchSystemMetrics() {
  return apiFetch<SystemMetrics>(`${API_BASE}/system/metrics`);
}

export type DockerContainer = {
  Id: string;
  Image: string;
  Names: string[];
  Ports: Array<{
    IP: string | null;
    PrivatePort: number;
    PublicPort: number | null;
    Type: string;
  }>;
  State: string;
  Status: string;
};

export async function fetchDockerContainers(params: { all?: boolean } = { all: true }) {
  const search = new URLSearchParams();
  if (params.all !== undefined) search.set('all', String(params.all));
  return apiFetch<DockerContainer[]>(`${API_BASE}/docker/containers?${search.toString()}`);
}

export type ContainerAction = 'start' | 'stop' | 'restart' | 'delete';

export async function controlDockerContainer(id: string, action: ContainerAction) {
  const endpoint =
    action === 'delete'
      ? `${API_BASE}/docker/containers/${id}`
      : `${API_BASE}/docker/containers/${id}/${action}`;

  const method = action === 'delete' ? 'DELETE' : 'POST';
  return apiFetch<void>(endpoint, { method });
}
