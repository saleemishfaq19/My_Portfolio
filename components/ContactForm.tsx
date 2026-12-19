"use client";
import { useState } from "react";

const label = "flex flex-col gap-1 font-mono text-[11px] uppercase text-muted";
const input =
  "rounded-lg border border-line bg-[#0a0914] px-3 py-2.5 font-sans text-sm normal-case text-slate-100 placeholder:text-muted/60 focus:border-brand focus:outline-none";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = encodeURIComponent(String(d.get("subject") || "Portfolio enquiry"));
    const body = encodeURIComponent(`${d.get("message")}\n\nFrom: ${d.get("name")} (${d.get("email")})`);
    // Replace with fetch() to your own API route / Formspree / Resend when ready.
    window.location.href = `mailto:saleemishfaq.dev@example.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4 rounded-xl border border-line bg-card p-5">
      <div>
        <h3 className="text-lg font-semibold">Send a Message</h3>
        <p className="text-sm text-muted">Fill in the fields below and I&apos;ll be in touch promptly.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className={label}>
          Your Name
          <input name="name" required placeholder="e.g. Jane Smith" className={input} />
        </label>
        <label className={label}>
          Your Email
          <input name="email" type="email" required placeholder="you@company.com" className={input} />
        </label>
      </div>
      <label className={label}>
        Subject
        <input name="subject" placeholder="Internship Opportunity / Project Inquiry" className={input} />
      </label>
      <label className={label}>
        Message
        <textarea name="message" rows={4} required placeholder="Hi Saleem, we'd love to chat about an upcoming role..." className={input} />
      </label>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="submit" className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-px hover:bg-brand-dark">
          {sent ? "Message Ready ✓" : "Send Message"}
        </button>
        <span className="font-mono text-[11px] text-muted">🔒 Your details stay private. Response within 24 hours.</span>
      </div>
    </form>
  );
}
