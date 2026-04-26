"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { adminAuthAPI } from "@/utils/api";

const AdminAuthContext = createContext(null);

const isTokenValid = (token) => {
  if (!token) return false;
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
};

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    const userData = localStorage.getItem("admin_user");

    if (token && userData && isTokenValid(token)) {
      const user = JSON.parse(userData);
      if (user.role === "ADMIN") {
        setAdmin(user);
      } else {
        logout();
      }
    } else {
      // Token expire — clean karo
      localStorage.removeItem("admin_token");
      localStorage.removeItem("admin_user");
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const data = await adminAuthAPI.login({ email, password });
    if (data.role !== "ADMIN") throw new Error("Access denied — Admins only");
    localStorage.setItem("admin_token", data.token);
    localStorage.setItem("admin_user", JSON.stringify({
      name: data.name,
      email: data.email,
      role: data.role,
    }));
    setAdmin({ name: data.name, email: data.email, role: data.role });
  };

  const logout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    setAdmin(null);
  };

  return (
    <AdminAuthContext.Provider value={{ admin, loading, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export const useAdminAuth = () => useContext(AdminAuthContext);