import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMessageCircle, FiSend } from "react-icons/fi";
import { profile } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";
import api from "../api/client";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await api.post("/messages", form);
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-24">
      <SectionHeading index="06" title="Get in touch" subtitle="Have a role, a project, or just want to say hi? My inbox is open." />

      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-5">
          <a href={`mailto:${profile.email}`} className="flex items-center gap-4 rounded-xl border border-border bg-surface p-5 hover:border-teal/40 transition-colors">
            <FiMail className="text-teal text-xl" />
            <div>
              <p className="font-mono text-xs text-muted">Email</p>
              <p className="text-text">{profile.email}</p>
            </div>
          </a>
          <a href={`tel:${profile.phone}`} className="flex items-center gap-4 rounded-xl border border-border bg-surface p-5 hover:border-teal/40 transition-colors">
            <FiPhone className="text-teal text-xl" />
            <div>
              <p className="font-mono text-xs text-muted">Phone</p>
              <p className="text-text">{profile.phone}</p>
            </div>
          </a>
          {profile.whatsapp && (
            <a
              href={`https://wa.me/${profile.whatsapp.replace(/[^\d]/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-xl border border-border bg-surface p-5 hover:border-teal/40 transition-colors"
            >
              <FiMessageCircle className="text-teal text-xl" />
              <div>
                <p className="font-mono text-xs text-muted">WhatsApp</p>
                <p className="text-text">{profile.whatsapp}</p>
              </div>
            </a>
          )}
        </div>

        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          onSubmit={handleSubmit}
          className="rounded-xl border border-border bg-surface p-6 space-y-4"
        >
          <div>
            <label className="font-mono text-xs text-muted block mb-1.5">Name</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-md bg-surface-2 border border-border px-3 py-2.5 text-sm text-text focus:outline-none focus:border-teal"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="font-mono text-xs text-muted block mb-1.5">Email</label>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-md bg-surface-2 border border-border px-3 py-2.5 text-sm text-text focus:outline-none focus:border-teal"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="font-mono text-xs text-muted block mb-1.5">Message</label>
            <textarea
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-md bg-surface-2 border border-border px-3 py-2.5 text-sm text-text focus:outline-none focus:border-teal resize-none"
              placeholder="Tell me about the role or project..."
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-teal px-5 py-3 text-sm font-mono font-semibold text-ink hover:bg-teal/90 transition-colors disabled:opacity-60"
          >
            <FiSend /> {status === "sending" ? "Sending..." : "Send message"}
          </button>
          {status === "sent" && <p className="text-teal text-sm text-center">Thanks — I'll get back to you soon.</p>}
          {status === "error" && (
            <p className="text-coral text-sm text-center">
              Couldn't reach the server right now — email me directly at {profile.email}.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
