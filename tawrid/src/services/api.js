const configuredApiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();
const API_BASE_URL = configuredApiBaseUrl || (import.meta.env.DEV ? "/api/v1" : null);

let accessToken = null;

export class ApiError extends Error {
  constructor(message, status = 0, code = "API_ERROR") {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

export function setAccessToken(token) {
  accessToken = token || null;
}

export async function apiRequest(path, { body, ...options } = {}) {
  if (!API_BASE_URL) {
    throw new ApiError(
      "Le serveur TAWRID n’est pas encore configuré. Le catalogue, la connexion et les demandes seront disponibles après le déploiement de l’API.",
      0,
      "API_NOT_CONFIGURED",
    );
  }

  const headers = new Headers(options.headers);

  if (body !== undefined) {
    headers.set("Content-Type", "application/json");
  }

  if (accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
  } catch {
    throw new ApiError(
      "Le serveur TAWRID est momentanément inaccessible. Vérifiez que l’API est démarrée puis réessayez.",
      0,
      "NETWORK_ERROR",
    );
  }

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    const apiError = payload?.error;
    const message =
      apiError?.message ||
      (response.status === 404
        ? "Cette fonctionnalité n’est pas encore disponible dans l’API TAWRID."
        : response.status >= 500 && !payload
          ? "L’API TAWRID ne répond pas correctement. Vérifiez le serveur puis réessayez."
        : "La demande n’a pas pu aboutir. Réessayez dans quelques instants.");

    throw new ApiError(message, response.status, apiError?.code || "REQUEST_FAILED");
  }

  return payload?.data ?? payload;
}

export function getApiBaseUrl() {
  return API_BASE_URL || "non configurée";
}
