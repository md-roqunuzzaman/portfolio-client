import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/client";

export default function AdminLogin() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/auth/login", form);
      localStorage.setItem("admin_token", res.data.token);
      navigate("/admin");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <form onSubmit={handleSubmit} className="w-full max-w-sm rounded-xl border border-border bg-surface p-8">
        <h1 className="font-display font-bold text-2xl text-text mb-1">Admin login</h1>
        <p className="text-muted text-sm mb-6 font-mono">Seeded default: admin / admin123</p>

        <label className="font-mono text-xs text-muted block mb-1.5">Username</label>
        <input
          required
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          className="w-full rounded-md bg-surface-2 border border-border px-3 py-2.5 text-sm text-text mb-4 focus:outline-none focus:border-teal"
        />

        <label className="font-mono text-xs text-muted block mb-1.5">Password</label>
        <input
          required
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full rounded-md bg-surface-2 border border-border px-3 py-2.5 text-sm text-text mb-6 focus:outline-none focus:border-teal"
        />

        {error && <p className="text-coral text-sm mb-4">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-teal px-5 py-3 text-sm font-mono font-semibold text-ink hover:bg-teal/90 transition-colors disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </div>
  );
}
