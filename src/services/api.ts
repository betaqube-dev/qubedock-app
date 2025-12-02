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
