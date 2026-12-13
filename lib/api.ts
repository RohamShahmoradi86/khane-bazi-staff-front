const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1").replace(/\/$/, "");

export function apiUrl(path: string) {
  return `${API_BASE}${path.startsWith("/") ? path : `/${path}`}`;
}

export function getToken() {
  return typeof window === "undefined" ? null : localStorage.getItem("playcenter_admin_token");
}

export async function staffRequest<T = any>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getToken();
  let response: Response;
  try {
    response = await fetch(apiUrl(path), {
      ...init,
      headers: {
        ...(init.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(init.headers || {}),
      },
      cache: "no-store",
    });
  } catch {
    throw new Error("ارتباط با سرور برقرار نشد. آدرس API و اجرای بک‌اند را بررسی کن.");
  }
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401 && typeof window !== "undefined") {
      localStorage.removeItem("playcenter_admin_token");
    }
    throw new Error(typeof body?.detail === "string" ? body.detail : "درخواست با خطا مواجه شد.");
  }
  return body as T;
}

export async function staffPhotoUrl(path?: string | null): Promise<string | null> {
  if (!path) return null;
  const token = getToken();
  if (!token) return null;
  const response = await fetch(apiUrl(path), { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
  if (!response.ok) return null;
  return URL.createObjectURL(await response.blob());
}
