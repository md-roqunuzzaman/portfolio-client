import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiLogOut, FiTrash2, FiEdit2, FiPlus } from "react-icons/fi";
import api from "../api/client";
import { logoutAdmin } from "../api/auth";

const EMPTY_FORM = {
  name: "",
  slug: "",
  image: "",
  summary: "",
  description: "",
  stack: "",
  liveUrl: "",
  githubUrl: "",
  challenges: "",
  improvements: "",
};

export default function AdminDashboard() {
  const [tab, setTab] = useState("projects");
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const loadProjects = () => api.get("/projects").then((res) => setProjects(res.data)).catch(() => {});
  const loadMessages = () => api.get("/messages").then((res) => setMessages(res.data)).catch(() => {});

  useEffect(() => {
    loadProjects();
    loadMessages();
  }, []);

  const handleLogout = () => {
    logoutAdmin();
    navigate("/admin/login");
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
  };

  const handleEdit = (p) => {
    setForm({ ...p, stack: p.stack.join(", ") });
    setEditingId(p.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this project?")) return;
    try {
      await api.delete(`/projects/${id}`);
      loadProjects();
    } catch {
      setError("Failed to delete. Check that you're logged in.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const payload = { ...form, stack: form.stack.split(",").map((s) => s.trim()).filter(Boolean) };
    try {
      if (editingId) {
        await api.put(`/projects/${editingId}`, payload);
      } else {
        await api.post("/projects", payload);
      }
      resetForm();
      loadProjects();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save project.");
    }
  };

  return (
    <div className="min-h-screen max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display font-bold text-2xl text-text">Admin dashboard</h1>
        <button onClick={handleLogout} className="inline-flex items-center gap-2 text-sm font-mono text-muted hover:text-coral">
          <FiLogOut /> Log out
        </button>
      </div>

      <div className="flex gap-2 mb-8 border-b border-border">
        {["projects", "messages"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 font-mono text-sm capitalize border-b-2 -mb-px transition-colors ${
              tab === t ? "border-teal text-teal" : "border-transparent text-muted hover:text-text"
            }`}
          >
            {t} {t === "messages" && messages.length ? `(${messages.length})` : ""}
          </button>
        ))}
      </div>

      {tab === "projects" && (
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8">
          <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-surface p-6 space-y-3 h-fit">
            <h2 className="font-mono text-teal text-sm mb-2 flex items-center gap-2">
              {editingId ? <FiEdit2 /> : <FiPlus />} {editingId ? "Edit project" : "New project"}
            </h2>
            {[
              ["name", "Project name"],
              ["slug", "Slug (url-friendly-name)"],
              ["image", "Image URL"],
              ["summary", "Short summary"],
              ["stack", "Tech stack (comma separated)"],
              ["liveUrl", "Live URL"],
              ["githubUrl", "GitHub URL"],
            ].map(([key, label]) => (
              <div key={key}>
                <label className="font-mono text-xs text-muted block mb-1">{label}</label>
                <input
                  required={["name", "slug"].includes(key)}
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  className="w-full rounded-md bg-surface-2 border border-border px-3 py-2 text-sm text-text focus:outline-none focus:border-teal"
                />
              </div>
            ))}
            {[
              ["description", "Full description"],
              ["challenges", "Challenges faced"],
              ["improvements", "Future improvements"],
            ].map(([key, label]) => (
              <div key={key}>
                <label className="font-mono text-xs text-muted block mb-1">{label}</label>
                <textarea
                  rows={2}
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  className="w-full rounded-md bg-surface-2 border border-border px-3 py-2 text-sm text-text focus:outline-none focus:border-teal resize-none"
                />
              </div>
            ))}
            {error && <p className="text-coral text-sm">{error}</p>}
            <div className="flex gap-3 pt-2">
              <button type="submit" className="flex-1 rounded-md bg-teal px-4 py-2.5 text-sm font-mono font-semibold text-ink hover:bg-teal/90">
                {editingId ? "Save changes" : "Add project"}
              </button>
              {editingId && (
                <button type="button" onClick={resetForm} className="rounded-md border border-border px-4 py-2.5 text-sm font-mono text-muted hover:text-text">
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="space-y-3">
            {projects.map((p) => (
              <div key={p.id} className="rounded-xl border border-border bg-surface p-4 flex items-center gap-4">
                <img src={p.image} alt={p.name} className="w-16 h-16 rounded-md object-cover border border-border" />
                <div className="flex-1 min-w-0">
                  <p className="text-text font-medium truncate">{p.name}</p>
                  <p className="text-muted text-xs font-mono truncate">/{p.slug}</p>
                </div>
                <button onClick={() => handleEdit(p)} className="text-muted hover:text-teal p-2">
                  <FiEdit2 />
                </button>
                <button onClick={() => handleDelete(p.id)} className="text-muted hover:text-coral p-2">
                  <FiTrash2 />
                </button>
              </div>
            ))}
            {!projects.length && <p className="text-muted text-sm">No projects yet.</p>}
          </div>
        </div>
      )}

      {tab === "messages" && (
        <div className="space-y-3">
          {messages.map((m) => (
            <div key={m.id} className="rounded-xl border border-border bg-surface p-5">
              <div className="flex items-center justify-between">
                <p className="text-text font-medium">{m.name}</p>
                <p className="text-muted text-xs font-mono">{new Date(m.createdAt).toLocaleString()}</p>
              </div>
              <p className="text-teal text-sm font-mono mt-1">{m.email}</p>
              <p className="text-muted text-sm mt-3 leading-relaxed">{m.message}</p>
            </div>
          ))}
          {!messages.length && <p className="text-muted text-sm">No messages yet.</p>}
        </div>
      )}
    </div>
  );
}
