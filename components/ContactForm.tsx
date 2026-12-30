"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

const INTERESTS = [
  "Hiring talent (staffing)",
  "Custom software development",
  "Cloud, DevOps or QA",
  "Looking for a job",
  "Something else",
];

const fieldClass =
  "w-full rounded-lg border border-[#DAE3F0] bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-gray-400 transition focus:border-signal-amber focus:outline-none focus:ring-2 focus:ring-signal-amber/30";
const labelClass = "mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-600";

/* No backend: submitting opens the visitor's email client addressed to hr@servasys.com. */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", interest: INTERESTS[0], message: "" });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [key]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`${form.interest}: ${form.name || "website inquiry"}`);
    const body = encodeURIComponent(
      `${form.message}\n\n---\nName: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || "-"}\nInterested in: ${form.interest}`
    );
    window.location.href = `mailto:hr@servasys.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-[#E4EAF4] bg-white p-6 sm:p-8 shadow-[0_8px_40px_rgba(5, 15, 43,0.07)]">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={labelClass}>Name</label>
          <input id="cf-name" type="text" required value={form.name} onChange={set("name")} placeholder="Jane Doe" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="cf-email" className={labelClass}>Work email</label>
          <input id="cf-email" type="email" required value={form.email} onChange={set("email")} placeholder="jane@company.com" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="cf-company" className={labelClass}>Company</label>
          <input id="cf-company" type="text" value={form.company} onChange={set("company")} placeholder="Company name" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="cf-interest" className={labelClass}>I&apos;m interested in</label>
          <select id="cf-interest" value={form.interest} onChange={set("interest")} className={fieldClass}>
            {INTERESTS.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="cf-message" className={labelClass}>How can we help?</label>
        <textarea
          id="cf-message"
          required
          rows={5}
          value={form.message}
          onChange={set("message")}
          placeholder="Tell us about the role you need to fill or the product you want to build..."
          className={`${fieldClass} resize-none`}
        />
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn-primary justify-center">
          Send Message <ArrowRight size={16} />
        </button>
        <p className="text-xs text-gray-500">
          {sent ? (
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-600">
              <Check size={14} /> Opening your email app. Or write to hr@servasys.com directly.
            </span>
          ) : (
            "We typically reply within one business day."
          )}
        </p>
      </div>
    </form>
  );
}
