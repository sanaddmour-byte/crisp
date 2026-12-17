"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";

const copy = {
  en: {
    name: "Full name", email: "Work email", company: "Company", topic: "What do you need?",
    topics: ["Red Flag Audit", "Technical due diligence", "Capital & feasibility", "Operations & turnarounds", "Something else"],
    message: "Tell us about the project", send: "Send enquiry", sending: "Sending…",
    ok: "Thank you. We reply within [two] working days.",
    err: "Something went wrong. Please email us directly.",
    invalid: "Please add your name, a valid email and a short message.",
    note: "We use your details only to reply to this enquiry. See our privacy notice.",
  },
  ar: {
    name: "الاسم الكامل", email: "البريد الإلكتروني للعمل", company: "الشركة", topic: "ما الذي تحتاجه؟",
    topics: ["تدقيق الإشارات الحمراء", "العناية الفنية الواجبة", "رأس المال ودراسات الجدوى", "العمليات وإعادة الهيكلة", "أمر آخر"],
    message: "أخبرنا عن المشروع", send: "أرسل الطلب", sending: "جارٍ الإرسال…",
    ok: "شكرًا لك. نرد خلال [يومي] عمل.",
    err: "حدث خطأ. يرجى مراسلتنا عبر البريد الإلكتروني مباشرة.",
    invalid: "يرجى إدخال اسمك وبريد إلكتروني صحيح ورسالة قصيرة.",
    note: "نستخدم بياناتك للرد على هذا الطلب فقط. راجع إشعار الخصوصية.",
  },
};

type State = "idle" | "sending" | "ok" | "err" | "invalid";

export default function ContactForm({ locale, defaultTopic }: { locale: Locale; defaultTopic?: number }) {
  const t = copy[locale];
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale }),
      });
      if (res.status === 422) return setState("invalid");
      if (!res.ok) return setState("err");
      form.reset();
      setState("ok");
    } catch {
      setState("err");
    }
  }

  const field = "mt-2 w-full rounded border border-line bg-white px-4 py-3 text-base focus:border-steel";

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">
          {t.name}
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="text-sm font-medium">
          {t.email}
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">
          {t.company}
          <input name="company" autoComplete="organization" className={field} />
        </label>
        <label className="text-sm font-medium">
          {t.topic}
          <select name="topic" defaultValue={t.topics[defaultTopic ?? 0]} className={field}>
            {t.topics.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
      </div>
      <label className="text-sm font-medium">
        {t.message}
        <textarea name="message" required rows={6} className={field} />
      </label>
      {/* Honeypot, hidden from people and screen readers */}
      <div aria-hidden="true" className="absolute -start-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <p className="text-xs text-ink/60">{t.note}</p>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state === "sending"}
          className="rounded bg-accent px-6 py-3 font-semibold text-paper hover:bg-[#c94c09] disabled:opacity-60"
        >
          {state === "sending" ? t.sending : t.send}
        </button>
        <p role="status" aria-live="polite" className="text-sm">
          {state === "ok" && t.ok}
          {state === "err" && t.err}
          {state === "invalid" && t.invalid}
        </p>
      </div>
    </form>
  );
}
