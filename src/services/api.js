import { API_BASE_URL, API_ENDPOINTS, DEMO_MODE } from "../config";
import { demoTransactions, demoUser } from "../data/demoData";

const TOKEN_KEY = "money_matters_token";
const USER_KEY = "money_matters_user";
const TRANSACTIONS_KEY = "money_matters_transactions";

const readStored = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const writeStored = (key, value) => localStorage.setItem(key, JSON.stringify(value));

async function request(path, options = {}) {
  if (!API_BASE_URL) throw new Error("API base URL is missing. Set VITE_API_BASE_URL in your .env file.");
  const token = localStorage.getItem(TOKEN_KEY);
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.message || `Request failed (${response.status})`);
  return payload;
}

export const api = {
  async login(email, password) {
    if (DEMO_MODE) {
      if (!email.trim() || !password.trim()) throw new Error("Enter your email and password.");
      const user = { ...demoUser, email, name: email.split("@")[0] };
      localStorage.setItem(TOKEN_KEY, "demo-session");
      writeStored(USER_KEY, user);
      return { user, token: "demo-session" };
    }
    const data = await request(API_ENDPOINTS.login, {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    const token = data.token || data.jwt_token || data.access_token;
    if (!token) throw new Error("Login response did not include a token. Check the API response format in Postman.");
    localStorage.setItem(TOKEN_KEY, token);
    const user = data.user || data.profile || { name: email.split("@")[0], email };
    writeStored(USER_KEY, user);
    return { user, token };
  },

  async logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  async getProfile() {
    if (DEMO_MODE) return readStored(USER_KEY, demoUser);
    return request(API_ENDPOINTS.profile);
  },

  async getTransactions() {
    if (DEMO_MODE) return readStored(TRANSACTIONS_KEY, demoTransactions);
    const data = await request(API_ENDPOINTS.transactions);
    return Array.isArray(data) ? data : data.transactions || data.results || [];
  },

  async createTransaction(transaction) {
    if (DEMO_MODE) {
      const items = readStored(TRANSACTIONS_KEY, demoTransactions);
      const created = { ...transaction, id: Date.now() };
      writeStored(TRANSACTIONS_KEY, [created, ...items]);
      return created;
    }
    return request(API_ENDPOINTS.transactions, { method: "POST", body: JSON.stringify(transaction) });
  },

  async updateTransaction(id, transaction) {
    if (DEMO_MODE) {
      const items = readStored(TRANSACTIONS_KEY, demoTransactions).map((item) =>
        item.id === id ? { ...item, ...transaction } : item
      );
      writeStored(TRANSACTIONS_KEY, items);
      return items.find((item) => item.id === id);
    }
    return request(API_ENDPOINTS.transactionById(id), { method: "PUT", body: JSON.stringify(transaction) });
  },

  async deleteTransaction(id) {
    if (DEMO_MODE) {
      const items = readStored(TRANSACTIONS_KEY, demoTransactions).filter((item) => item.id !== id);
      writeStored(TRANSACTIONS_KEY, items);
      return true;
    }
    await request(API_ENDPOINTS.transactionById(id), { method: "DELETE" });
    return true;
  },

  hasSession() {
    return Boolean(localStorage.getItem(TOKEN_KEY));
  },
};