import { useState } from "react";
import { WalletCards } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { DEMO_MODE } from "../config";

export default function Login() {
  const [email, setEmail] = useState("demo@money.com");
  const [password, setPassword] = useState("password");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { login } = useApp();
  const navigate = useNavigate();
  const submit = async (event) => {
    event.preventDefault(); setBusy(true); setError("");
    try { await login(email, password); navigate("/"); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  };
  return <main className="login-page"><div className="login-card">
    <div className="login-brand"><span className="brand-mark"><WalletCards size={24}/></span><span><b>Money</b> <strong>Matters</strong></span></div>
    <h1>Welcome back</h1><p className="muted">Sign in to manage your money.</p>
    <form onSubmit={submit} className="transaction-form">
      <label>Email address<input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required placeholder="you@example.com"/></label>
      <label>Password<input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required placeholder="Enter password"/></label>
      {error && <p className="form-error">{error}</p>}
      <button className="primary-button submit-button" disabled={busy}>{busy ? "Signing in..." : "Sign in"}</button>
    </form>
    {DEMO_MODE && <p className="demo-note">Demo mode is enabled. Use any non-empty email and password.</p>}
  </div></main>;
}