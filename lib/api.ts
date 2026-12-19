const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1").replace(/\/$/, "");

export function toLatinDigits(value: string) {
  return value.replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))).replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
}

export function apiUrl(path: string) {
  return `${API_BASE}${path.startsWith("/") ? path : `/${path}`}`;
}

export function getToken() {
  return typeof window === "undefined" ? null : localStorage.getItem("playcenter_admin_token");
}

function responseErrorMessage(detail: unknown): string | null {
  if (typeof detail === "string" && detail.trim()) return detail;
  if (Array.isArray(detail)) {
    const messages = detail
      .map((item: any) => {
        const message = typeof item?.msg === "string" ? item.msg : "";
        const field = Array.isArray(item?.loc) ? item.loc.filter((part: unknown) => part !== "body").join(" / ") : "";
        return message ? (field ? `${field}: ${message}` : message) : "";
      })
      .filter(Boolean);
    if (messages.length) return messages.join("؛ ");
  }
  return null;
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
      if (!window.location.pathname.startsWith("/login")) window.location.replace("/login");
    }
    throw new Error(responseErrorMessage(body?.detail) || `درخواست با خطای ${response.status} مواجه شد.`);
  }
  return body as T;
}

export async function staffPhotoUrl(path?: string | null): Promise<string | null> {
  if (!path) return null;
  const token = getToken();
  if (!token) return null;
  try {
    const response = await fetch(apiUrl(path), {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!response.ok) return null;
    return URL.createObjectURL(await response.blob());
  } catch {
    // A missing photo should not break the rest of the reception dashboard.
    return null;
  }
}
