// Endereço da API Django (ENIGMA).
// No navegador use localhost. No celular (Expo Go) troque pelo IP do computador, ex.: 'http://192.168.0.10:8000'
// e rode o Django com: python manage.py runserver 0.0.0.0:8000
export const API_URL = 'http://localhost:8000';

// Token recebido no login em /token-autenticacao/
let token = '';

export const setToken = (newToken: string) => {
    token = newToken;
};

// Usado no logout: esquece o token da sessão.
export const clearToken = () => {
    token = '';
};

export const authHeaders = () => ({
    Authorization: `Token ${token}`,
});

export type ApiResult = {
    ok: boolean;
    data: any;
    error: string;
};

// Transforma a resposta de erro do Django REST em um texto legível.
const formatError = (data: any, status: number): string => {
    if (data && typeof data === 'object') {
        if (typeof data.detail === 'string') {
            return data.detail;
        }
        const parts = Object.entries(data).map(
            ([campo, msg]) => `${campo}: ${Array.isArray(msg) ? msg.join(' ') : String(msg)}`
        );
        if (parts.length > 0) {
            return parts.join('\n');
        }
    }
    return `Erro ${status} ao falar com a API.`;
};

// Faz a requisição já com o token e trata falhas de rede e respostas de erro.
// Nunca lança exceção: sempre devolve { ok, data, error }.
export const request = async (path: string, method: string = 'GET', body?: object): Promise<ApiResult> => {
    try {
        const res = await fetch(`${API_URL}${path}`, {
            method,
            headers: body
                ? { ...authHeaders(), 'Content-Type': 'application/json' }
                : authHeaders(),
            body: body ? JSON.stringify(body) : undefined,
        });
        let data: any = null;
        if (res.status !== 204) {
            try {
                data = await res.json();
            } catch {
                data = null;
            }
        }
        if (!res.ok) {
            return { ok: false, data, error: formatError(data, res.status) };
        }
        return { ok: true, data, error: '' };
    } catch {
        return {
            ok: false,
            data: null,
            error: 'Não foi possível conectar à API. Verifique o endereço e se o servidor está rodando.',
        };
    }
};
