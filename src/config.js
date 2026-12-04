export const APP_NAME = "Money Matters";
export const DEMO_MODE = import.meta.env.VITE_DEMO_MODE !== "false";
export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

/*
 * IMPORTANT:
 * Confirm the exact route names and request bodies in the supplied Postman
 * collection, then update this map. The assignment brief links to the
 * collection but does not list endpoint paths in the brief itself.
 */
export const API_ENDPOINTS = {
  login: "/login",
  profile: "/profile",
  transactions: "/transactions",
  transactionById: (id) => `/transactions/${id}`,
};