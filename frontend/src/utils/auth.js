// src/utils/auth.js

// ==============================
// Keys & helpers (local fallback)
// ==============================
export const ADMIN_FLAG_KEY = "role";     // lưu 'ADMIN' khi test nhanh
export const LOCAL_TOKEN_KEY = "token";   // nếu bạn vẫn có JWT riêng cho admin

/** Bật/tắt cờ ADMIN trong localStorage để test nhanh (khi chưa set role trên Clerk) */
export function setAdminInLocalStorage(isAdmin) {
  try {
    if (isAdmin) localStorage.setItem(ADMIN_FLAG_KEY, "ADMIN");
    else localStorage.removeItem(ADMIN_FLAG_KEY);
  } catch {}
}

/** Lấy role từ Clerk (nếu có) */
export function getRoleFromClerk() {
  try {
    const r =
      window?.Clerk?.user?.publicMetadata?.role ??
      window?.Clerk?.user?.unsafeMetadata?.role;
    return r ? String(r).toUpperCase() : "";
  } catch {
    return "";
  }
}

/** Lấy role ưu tiên từ Clerk, fallback localStorage ('ADMIN' hoặc 'USER') */
export function getRole() {
  const clerkRole = getRoleFromClerk();
  if (clerkRole) return clerkRole === "ADMIN" ? "ADMIN" : "USER";
  try {
    return localStorage.getItem(ADMIN_FLAG_KEY) === "ADMIN" ? "ADMIN" : "USER";
  } catch {
    return "USER";
  }
}

/** Kiểm tra admin phía client: ưu tiên Clerk, fallback localStorage */
export function isAdminClientSide() {
  return getRole() === "ADMIN";
}

/** Alias cho tiện import: import { isAdmin } from '.../auth' */
export const isAdmin = isAdminClientSide;

// ==============================
// Token helpers (Clerk + local)
// ==============================
/** Lấy token từ Clerk (nếu đang đăng nhập Clerk) */
export async function getClerkToken() {
  try {
    return await window?.Clerk?.session?.getToken();
  } catch {
    return null;
  }
}

/** Lấy token từ localStorage (nếu bạn còn dùng JWT riêng cho admin) */
export function getLocalToken() {
  try {
    return localStorage.getItem(LOCAL_TOKEN_KEY) || "";
  } catch {
    return "";
  }
}

/** Helper: đã đăng nhập chưa (Clerk hoặc có token local) */
export async function isLoggedIn() {
  const t1 = await getClerkToken();
  const t2 = getLocalToken();
  return !!(t1 || t2);
}

// ==================================
// Axios interceptor (Clerk + local)
// ==================================
/**
 * Gắn interceptor vào axios instance để luôn có Authorization:
 * - Ưu tiên token từ Clerk
 * - Fallback token trong localStorage (nếu còn dùng JWT riêng)
 */
export function attachAuthInterceptors(api) {
  // Request
  api.interceptors.request.use(async (config) => {
    let token = await getClerkToken();
    if (!token) token = getLocalToken();

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  // Response (tuỳ chọn: xử lý 401)
  api.interceptors.response.use(
    (res) => res,
    (err) => {
      if (err?.response?.status === 401) {
        // Nếu app của bạn vẫn có trang đăng nhập admin riêng:
        // localStorage.removeItem(LOCAL_TOKEN_KEY);
        // window.location.href = "/admin/dangnhap";
      }
      return Promise.reject(err);
    }
  );

  return api;
}

// (tuỳ chọn) default export gộp
export default {
  ADMIN_FLAG_KEY,
  LOCAL_TOKEN_KEY,
  setAdminInLocalStorage,
  getRoleFromClerk,
  getRole,
  isAdminClientSide,
  isAdmin,
  getClerkToken,
  getLocalToken,
  isLoggedIn,
  attachAuthInterceptors,
};
