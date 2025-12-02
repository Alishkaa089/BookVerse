
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api";
const USE_API_MOCKS =
  import.meta.env.VITE_USE_API_MOCKS !== "false"; // default true for local demo

const ACCESS_TOKEN_KEY = "bookverse_access_token";
const REFRESH_TOKEN_KEY = "bookverse_refresh_token";


export function getAccessToken() {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function setTokens({ accessToken, refreshToken }) {
  if (accessToken) {
    localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  }
  if (refreshToken) {
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  }
}

export function clearTokens() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}


async function rawRequest(path, { method = "GET", body, headers = {} } = {}) {
  const token = getAccessToken();

  const finalHeaders = { ...headers };

  if (finalHeaders["Content-Type"] === undefined) {
    delete finalHeaders["Content-Type"];
  }

  const isFormData = body instanceof FormData;

  if (!isFormData && !finalHeaders["Content-Type"]) {
    finalHeaders["Content-Type"] = "application/json";
  }

  if (token) {
    finalHeaders.Authorization = `Bearer ${token}`;
  }

  const requestBody = isFormData
    ? body
    : body !== undefined
    ? JSON.stringify(body)
    : undefined;

  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: finalHeaders,
    body: requestBody,
  });

  let data;
  const isJson = res.headers
    .get("content-type")
    ?.toLowerCase()
    .includes("application/json");

  if (isJson) {
    data = await res.json();
  } else {
    data = await res.text();
  }

  if (!res.ok) {
    const error = new Error(
      (data && data.message) || data || "Request failed with error"
    );
    error.status = res.status;
    error.data = data;
    throw error;
  }

  return data;
}

/**
 * High-level request helper with basic 401 handling hook.
 * `onUnauthorized` can trigger token refresh or logout from outside.
 */
export async function apiRequest(
  path,
  options = {},
  { onUnauthorized } = {}
) {
  try {
    return await rawRequest(path, options);
  } catch (err) {
    if (err.status === 401 && typeof onUnauthorized === "function") {
      await onUnauthorized(err);
    }
    throw err;
  }
}

export function delay(ms = 500) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export { API_BASE_URL, USE_API_MOCKS };


