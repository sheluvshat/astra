"use client";

import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/ui/reveal";
import { MaskText } from "@/components/ui/mask-text";
import { CONTACTS } from "@/lib/content";
import { IconTelegram, IconWhatsApp, IconMail } from "@/components/icons";
import { trackLead, trackContactClick } from "@/lib/analytics";

type Status = { type: "idle" | "ok" | "err"; msg: string };

export function CTA() {
  const [status, setStatus] = useState<Status>({ type: "idle", msg: "" });
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value.trim();
    const contact = (form.elements.namedItem("contact") as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim();

    if (name.length < 2) {
      setStatus({ type: "err", msg: "Укажите, пожалуйста, ваше имя." });
      (form.elements.namedItem("name") as HTMLInputElement).focus();
      return;
    }
    if (contact.length < 3) {
      setStatus({ type: "err", msg: "Оставьте контакт для связи." });
      (form.elements.namedItem("contact") as HTMLInputElement).focus();
      return;
    }

    setLoading(true);
    setStatus({ type: "idle", msg: "" });
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, contact, message }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus({ type: "ok", msg: `Спасибо, ${name}! Заявка принята — свяжемся в течение дня.` });
      trackLead(); // конверсия: цель в Метрике, событие в GA, Lead в пикселе
      form.reset();
    } catch {
      setStatus({ type: "err", msg: "Не удалось отправить. Напишите нам в Telegram или на почту." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 border-t border-line py-24 md:py-40">
      <div className="u-container">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-fg-mute">(09)</span>
          <span className="u-kicker">Let’s talk</span>
        </div>

        <div className="mt-8 grid gap-14 md:grid-cols-[1.1fr_0.9fr] md:gap-20">
          <Reveal>
            <h2 className="text-[length:var(--text-h2)] font-semibold leading-[1.02] tracking-[-0.03em]">
              <MaskText>Ваш бизнес может</MaskText>
              <MaskText delay={0.08}>выглядеть сильнее.</MaskText>
              <MaskText delay={0.16} className="text-fg-mute">Давайте это исправим.</MaskText>
            </h2>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={CONTACTS.telegram} target="_blank" rel="noopener noreferrer" onClick={() => trackContactClick("telegram")} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm text-fg-dim transition-colors hover:border-fg/50 hover:text-fg">
                <IconTelegram width={17} height={17} /> Telegram
              </a>
              <a href={CONTACTS.whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => trackContactClick("whatsapp")} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm text-fg-dim transition-colors hover:border-fg/50 hover:text-fg">
                <IconWhatsApp width={17} height={17} /> WhatsApp
              </a>
              <a href={CONTACTS.emailUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackContactClick("email")} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm text-fg-dim transition-colors hover:border-fg/50 hover:text-fg">
                <IconMail width={17} height={17} /> {CONTACTS.email}
              </a>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
              <Field id="name" label="Ваше имя" autoComplete="name" />
              <Field id="contact" label="Телефон, e-mail или @telegram" autoComplete="tel" />
              <Field id="message" label="Коротко о задаче (необязательно)" textarea />
              <button
                type="submit"
                disabled={loading}
                className="group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-fg px-7 py-4 font-medium text-ink-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_12px_44px_-10px_rgba(215,219,226,0.6)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-none"
              >
                {loading ? "Отправляем…" : "Отправить заявку"}
                {loading ? (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="animate-spin" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" strokeOpacity="0.25" />
                    <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                ) : (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
              <p
                role={status.type === "err" ? "alert" : "status"}
                className={`min-h-5 text-sm ${status.type === "ok" ? "text-silver" : status.type === "err" ? "text-[#e0868c]" : ""}`}
              >
                {status.msg}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  id, label, textarea, autoComplete,
}: { id: string; label: string; textarea?: boolean; autoComplete?: string }) {
  const cls =
    "peer w-full rounded-xl border border-line bg-white/[0.02] px-4 pt-6 pb-2 text-base text-fg outline-none transition-colors placeholder-transparent focus:border-fg/50";
  return (
    <div className="relative">
      {textarea ? (
        <textarea id={id} name={id} rows={3} placeholder={label} className={cls} />
      ) : (
        <input id={id} name={id} type="text" autoComplete={autoComplete} placeholder={label} className={`${cls} h-14`} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-4 text-fg-mute transition-all duration-200 peer-focus:top-2 peer-focus:text-xs peer-focus:text-fg-dim peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
      >
        {label}
      </label>
    </div>
  );
}
