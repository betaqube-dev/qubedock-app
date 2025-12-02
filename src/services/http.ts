const TOKEN_KEY = 'qd_token';

type ApiOptions = RequestInit & {
  body?: any;
};

export async function apiFetch<T>(url: string, options: ApiOptions = {}): Promise<T> {
  const headers = new Headers(options.headers || {});
  const token = localStorage.getItem(TOKEN_KEY);

  headers.set('Content-Type', 'application/json');
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(url, {
    ...options,
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (response.status === 403) {
    localStorage.removeItem(TOKEN_KEY);
    window.location.href = '/login';
    throw new Error('Sessao expirada');
  }

  if (!response.ok) {
    const errorBody = await safeParse(response);
    throw new Error(errorBody?.message || 'Erro ao chamar a API');
  }

  return (await safeParse(response)) as T;
}

async function safeParse(response: Response) {
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export { TOKEN_KEY };
