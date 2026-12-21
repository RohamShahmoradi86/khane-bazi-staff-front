const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1").replace(/\/$/, "");
export const TENANT_SLUG = process.env.NEXT_PUBLIC_TENANT_SLUG || "demo-playcenter";

export function toLatinDigits(value: string) {
  return value.replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))).replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
}

export function parseCount(value: string) {
  const digits = toLatinDigits(value).replace(/[^\d]/g, "");
  return digits ? Number.parseInt(digits, 10) : null;
}

export type BirthdayPackage = {
  id: number;
  slug: string;
  name: string;
  description: string;
  price: number;
  duration_minutes: number;
  max_children: number;
};

export type BookingAddon = {
  id: number;
  slug: string;
  name: string;
  description: string;
  price: number;
};

export type PublicService = {
  id: number;
  slug: string;
  title: string;
  description: string;
  image_url: string | null;
};

export type BookingPayload = {
  package_slug: string;
  event_date: string;
  time_slot: string;
  selected_addons: string[];
  parent_name: string;
  phone: string;
  child_name?: string | null;
  child_age?: string | null;
  guest_count?: number | null;
  notes?: string | null;
};

export type BookingResponse = {
  reference_code: string;
  status: string;
  message: string;
  total_estimated: number;
  event_date: string;
  time_slot: string;
};

async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
      cache: "no-store",
    });
  } catch {
    throw new Error("ارتباط با سرور برقرار نشد. مطمئن شو بک‌اند و دیتابیس اجرا هستند.");
  }

  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail = body?.detail;
    const message = typeof detail === "string" ? detail : Array.isArray(detail) ? detail.map((item: { msg?: string }) => item.msg).join("، ") : "خطایی در ثبت اطلاعات رخ داد.";
    const error = new Error(message) as Error & { status?: number };
    error.status = response.status;
    throw error;
  }
  return body as T;
}

export function getBirthdayPackages() {
  return apiRequest<BirthdayPackage[]>(`/public/${TENANT_SLUG}/birthday-packages`);
}

export function getBookingAddons() {
  return apiRequest<BookingAddon[]>(`/public/${TENANT_SLUG}/addons`);
}

export function getPublicServices() {
  return apiRequest<PublicService[]>(`/public/${TENANT_SLUG}/services`);
}

export type CafeMenuItem = { id: number; sku?: string; name: string; category: string; price: number; in_stock: boolean };

export function getCafeMenu() {
  return apiRequest<CafeMenuItem[]>(`/public/${TENANT_SLUG}/cafe-menu`);
}

export function getUnavailableTimeSlots(eventDate: string) {
  return apiRequest<{ event_date: string; unavailable_time_slots: string[] }>(
    `/public/${TENANT_SLUG}/availability?event_date=${encodeURIComponent(eventDate)}`,
  );
}

export function createBookingRequest(payload: BookingPayload) {
  return apiRequest<BookingResponse>(`/public/${TENANT_SLUG}/booking-requests`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function createContactMessage(payload: {
  full_name: string;
  phone: string;
  subject: string;
  message: string;
}) {
  return apiRequest<{ id: number; status: string; message: string }>(`/public/${TENANT_SLUG}/contact-messages`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}


export const CUSTOMER_TOKEN_KEY = "playcenter_customer_token";

export type CustomerProfile = {
  id: number;
  full_name: string;
  phone: string;
  relationship_type: "father" | "mother" | "neither";
  telegram_linked?: boolean;
};

export type CustomerTelegramLink = {
  configured: boolean;
  linked: boolean;
  bot_username?: string | null;
  bot_url?: string | null;
  expires_at?: string;
  message?: string;
};

export type OtpRequestResponse = { message: string; demo_code?: string | null };
export type OtpVerifyResponse = { access_token: string; token_type: string; expires_in: number; profile_required: boolean };
export type CustomerLoginResponse = { access_token: string; token_type: string; expires_in: number; user: CustomerProfile };

export type CustomerBooking = {
  id: number;
  reference_code: string;
  event_date: string;
  time_slot: string;
  status: string;
  status_label: string;
  package_name: string;
  total_estimated: number;
  created_at: string;
  updated_at: string;
};

export type BookingTracking = Omit<CustomerBooking, "id">;

export function requestCustomerOtp(phone: string) {
  return apiRequest<OtpRequestResponse>(`/public/${TENANT_SLUG}/auth/request-otp`, {
    method: "POST", body: JSON.stringify({ phone }),
  });
}

export function verifyCustomerOtp(phone: string, code: string) {
  return apiRequest<OtpVerifyResponse>(`/public/${TENANT_SLUG}/auth/verify-otp`, {
    method: "POST", body: JSON.stringify({ phone, code }),
  });
}

export function completeCustomerProfile(token: string, full_name: string, relationship_type: CustomerProfile["relationship_type"]) {
  return apiRequest<CustomerLoginResponse>(`/public/${TENANT_SLUG}/auth/complete-profile`, {
    method: "POST", headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ full_name, relationship_type }),
  });
}

export function getCustomerMe(token: string) {
  return apiRequest<CustomerProfile>(`/public/${TENANT_SLUG}/customer/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function getCustomerBookings(token: string) {
  return apiRequest<CustomerBooking[]>(`/public/${TENANT_SLUG}/customer/booking-requests`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function trackBooking(referenceCode: string) {
  return apiRequest<BookingTracking>(`/public/${TENANT_SLUG}/booking-requests/${encodeURIComponent(referenceCode.trim())}`);
}

export type CustomerChildActivity = {
  id: number;
  kind: string;
  title: string;
  detail?: string | null;
  created_at: string;
};

export type CustomerChild = {
  id: number;
  name: string;
  share_moments_consent: boolean;
  activities: CustomerChildActivity[];
};

export type CustomerMoment = {
  id: number;
  child_id: number;
  child_name: string;
  photo_url: string;
  smile_score: number;
  message: string;
  created_at: string;
};

export function getCustomerChildren(token: string) {
  return apiRequest<CustomerChild[]>(`/public/${TENANT_SLUG}/customer/children`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function getCustomerMoments(token: string) {
  return apiRequest<CustomerMoment[]>(`/public/${TENANT_SLUG}/customer/moments`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function getCustomerTelegramStatus(token: string) {
  return apiRequest<CustomerTelegramLink>(`/public/${TENANT_SLUG}/customer/telegram`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function createCustomerTelegramLink(token: string) {
  return apiRequest<CustomerTelegramLink>(`/public/${TENANT_SLUG}/customer/telegram/link`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function customerPhotoUrl(token: string, path?: string | null): Promise<string | null> {
  if (!path) return null;
  try {
    const response = await fetch(`${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!response.ok) return null;
    return URL.createObjectURL(await response.blob());
  } catch {
    return null;
  }
}
