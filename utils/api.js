const BASE_URL = "/api" || "http://localhost:8080/api";

const getToken = () => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("admin_token");
};

const clearAuth = () => {
  localStorage.removeItem("admin_token");
  localStorage.removeItem("admin_user");
};

const request = async (endpoint, options = {}) => {
  const token = getToken();

  // Backend chal raha hai ya nahi check karo
  const config = {
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, config);

    // Token expire — 401 aaya
    if (response.status === 401) {
      clearAuth();
      // User ko login page pe bhejo
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
      throw new Error("Session expired. Please login again.");
    }

    // Server error
    if (response.status === 500) {
      throw new Error("Server error. Please try again later.");
    }

    // Response body empty hai?
    const text = await response.text();
    const data = text ? JSON.parse(text) : {};

    if (!response.ok) {
      throw new Error(data.error || data.message || "Something went wrong");
    }

    return data;

  } catch (err) {
    // Network error — backend down hai
    if (err.message === "Failed to fetch") {
      throw new Error("Cannot connect to server. Please check your connection.");
    }
    throw err;
  }
};

export const adminAuthAPI = {
  login: (body) => request("/auth/login", {
    method: "POST",
    body: JSON.stringify(body),
  }),
};

export const adminProductAPI = {
  getAll: () => request("/products"),
  getById: (id) => request(`/products/${id}`),
  create: (body) => request("/products", {
    method: "POST",
    body: JSON.stringify(body),
  }),
  update: (id, body) => request(`/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(body),
  }),
  delete: (id) => request(`/products/${id}`, {
    method: "DELETE",
  }),
};

export const userAPI = {
  changePassword: (body) => request("/user/change-password", {
    method: "PUT",
    body: JSON.stringify(body),
  }),
};

export const adminOrderAPI = {
  getAll: () => request("/admin/orders"),
  updateStatus: (id, status) => request(`/orders/${id}/status?status=${status}`, {
    method: "PUT",
  }),
};

export const adminUserAPI = {
  getAll: () => request("/admin/users"),
};

export const otpAPI = {
  sendOtp: (phone) => request("/otp/send", {
    method: "POST",
    body: JSON.stringify({ phone }),
  }),
  verifyOtp: (phone, otp) => request("/otp/verify", {
    method: "POST",
    body: JSON.stringify({ phone, otp }),
  }),
};
