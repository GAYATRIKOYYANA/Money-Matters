import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "../services/api";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("money_matters_user")) || null; }
    catch { return null; }
  });
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const refreshTransactions = async () => {
    setLoading(true);
    setError("");
    try { setTransactions(await api.getTransactions()); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  useEffect(() => {
    if (api.hasSession()) refreshTransactions();
  }, []);

  const login = async (email, password) => {
    const result = await api.login(email, password);
    setUser(result.user);
    await refreshTransactions();
  };

  const logout = async () => {
    await api.logout();
    setUser(null);
    setTransactions([]);
  };

  const addTransaction = async (values) => {
    const created = await api.createTransaction(values);
    setTransactions((current) => [created, ...current]);
  };

  const editTransaction = async (id, values) => {
    const updated = await api.updateTransaction(id, values);
    setTransactions((current) => current.map((item) => item.id === id ? updated : item));
  };

  const removeTransaction = async (id) => {
    await api.deleteTransaction(id);
    setTransactions((current) => current.filter((item) => item.id !== id));
  };

  const value = useMemo(() => ({
    user, transactions, loading, error, login, logout, refreshTransactions,
    addTransaction, editTransaction, removeTransaction, setUser,
  }), [user, transactions, loading, error]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);