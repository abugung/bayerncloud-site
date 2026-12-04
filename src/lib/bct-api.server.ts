export const apiFetch = (input: string, init?: RequestInit): Promise<Response> => {
  const token = import.meta.env.BCT_API_TOKEN;
  if (!token) {
    throw new Error("BCT_API_TOKEN is not configured");
  }

  const headers = new Headers(init?.headers);
  headers.set("Authorization", `Bearer ${token}`);

  return fetch(input, { ...init, headers });
};
