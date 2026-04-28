const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:4001/api').replace(/\/$/, '');

const TOKEN_KEY = 'demo-concesionaria.token';

function buildUrl(path) {
  return `${API_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearStoredToken() {
  localStorage.removeItem(TOKEN_KEY);
}

function createApiError(payload, status) {
  const error = new Error(
    (payload && typeof payload === 'object' && payload.message) ||
      (typeof payload === 'string' && payload) ||
      'Request failed'
  );

  error.status = status;
  error.raw = payload;
  error.fieldErrors = {};

  if (payload && typeof payload === 'object' && Array.isArray(payload.errors)) {
    error.fieldErrors = payload.errors.reduce((accumulator, item) => {
      if (item?.field) {
        accumulator[item.field] = item.message;
      }

      return accumulator;
    }, {});
  }

  return error;
}

async function request(path, options = {}) {
  const {
    method = 'GET',
    body,
    auth = true,
    headers = {},
    token = getStoredToken(),
  } = options;

  const requestHeaders = {
    Accept: 'application/json',
    ...headers,
  };

  if (auth && token) {
    requestHeaders.Authorization = `Bearer ${token}`;
  }

  const init = {
    method,
    headers: requestHeaders,
  };

  if (body instanceof FormData) {
    init.body = body;
  } else if (body !== undefined) {
    init.headers['Content-Type'] = 'application/json';
    init.body = JSON.stringify(body);
  }

  const response = await fetch(buildUrl(path), init);
  const responseText = await response.text();
  let payload = null;

  if (responseText) {
    try {
      payload = JSON.parse(responseText);
    } catch {
      payload = responseText;
    }
  }

  if (!response.ok) {
    throw createApiError(payload, response.status);
  }

  return payload;
}

export const apiClient = {
  request,
  get: (path, options = {}) => request(path, { ...options, method: 'GET' }),
  post: (path, body, options = {}) => request(path, { ...options, method: 'POST', body }),
  put: (path, body, options = {}) => request(path, { ...options, method: 'PUT', body }),
  patch: (path, body, options = {}) => request(path, { ...options, method: 'PATCH', body }),
  delete: (path, options = {}) => request(path, { ...options, method: 'DELETE' }),
};
