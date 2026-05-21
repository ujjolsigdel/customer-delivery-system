import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ROLE_REDIRECTS = {
  admin:    "/admin/dashboard",
  sales:    "/sales/dashboard",
  customer: "/portal/orders",
};

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(email, password);
      navigate(ROLE_REDIRECTS[user.role] || "/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        <h1 style={s.title}>FUNLUS</h1>
        <p style={s.sub}>Sign in to your account</p>
        {error && <div style={s.error}>{error}</div>}
        <form onSubmit={handleSubmit} style={s.form}>
          <label style={s.label}>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={s.input}
            placeholder="you@company.com"
          />
          <label style={s.label}>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={s.input}
            placeholder="••••••••"
          />
          <button type="submit" disabled={loading} style={s.button}>
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}

const s = {
  page:   { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f5f5f3" },
  card:   { background: "#fff", border: "0.5px solid #e0dfd8", borderRadius: 12, padding: "40px 36px", width: "100%", maxWidth: 380 },
  title:  { fontSize: 22, fontWeight: 500, marginBottom: 4 },
  sub:    { fontSize: 14, color: "#73726c", marginBottom: 24 },
  error:  { background: "#fcebeb", color: "#a32d2d", border: "0.5px solid #f09595", borderRadius: 8, padding: "10px 14px", fontSize: 13, marginBottom: 16 },
  form:   { display: "flex", flexDirection: "column", gap: 6 },
  label:  { fontSize: 12, color: "#73726c", marginTop: 10 },
  input:  { fontSize: 14, padding: "9px 12px", border: "0.5px solid #c8c7c0", borderRadius: 8, outline: "none" },
  button: { marginTop: 20, padding: "10px 0", background: "#3266ad", color: "#fff", border: "none", borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: "pointer" },
};