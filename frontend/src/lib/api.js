const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

async function request(path, options) {
  const res = await fetch(`${API_URL}${path}`, options);
  const data = await res.json();
  if (!res.ok) {
    const error = new Error(data.error || "Request failed");
    error.status = res.status;
    error.field = data.field;
    throw error;
  }
  return data;
}

export function fetchProducts({ category, q } = {}) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (q) params.set("q", q);
  const query = params.toString();
  return request(`/api/products${query ? `?${query}` : ""}`).then(
    (data) => data.products
  );
}

export function fetchProductBySlug(slug) {
  return request(`/api/products/${encodeURIComponent(slug)}`).then(
    (data) => data.product
  );
}

function authHeaders(token) {
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export function createOrder(payload, token) {
  return request("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders(token) },
    body: JSON.stringify(payload),
  });
}

export function signup({ name, email, phone, password }) {
  return request("/api/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, phone, password }),
  });
}

export function forgotPassword(identifier) {
  return request("/api/auth/forgot-password", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ identifier }),
  });
}

export function resetPassword({ identifier, code, newPassword }) {
  return request("/api/auth/reset-password", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ identifier, code, newPassword }),
  });
}

export function login({ identifier, password }) {
  return request("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ identifier, password }),
  });
}

export function verifyLoginOtp({ identifier, code }) {
  return request("/api/auth/login/verify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ identifier, code }),
  });
}

export function fetchCurrentUser(token) {
  return request("/api/auth/me", { headers: authHeaders(token) }).then((data) => data.user);
}

export function sendPhoneOtp(phone) {
  return request("/api/otp/send-phone", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone }),
  });
}

export function verifyPhoneOtp(phone, code) {
  return request("/api/otp/verify-phone", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone, code }),
  });
}

export function fetchMyOrders(token) {
  return request("/api/orders/mine", { headers: authHeaders(token) }).then((data) => data.orders);
}

export function fetchOrderByNumber(orderNumber, token) {
  return request(`/api/orders/${encodeURIComponent(orderNumber)}`, {
    headers: authHeaders(token),
  });
}

export function fetchWishlist(token) {
  return request("/api/wishlist", { headers: authHeaders(token) }).then((data) => data.products);
}

export function addToWishlist(slug, token) {
  return request("/api/wishlist", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders(token) },
    body: JSON.stringify({ slug }),
  });
}

export function removeFromWishlist(slug, token) {
  return request(`/api/wishlist/${encodeURIComponent(slug)}`, {
    method: "DELETE",
    headers: authHeaders(token),
  });
}
