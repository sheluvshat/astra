import Link from "next/link";
import { Logo } from "@/components/logo";
import { NAV_LINKS, CONTACTS } from "@/lib/content";
import { IconTelegram, IconWhatsApp, IconInstagram, IconMail } from "@/components/icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-ink-1">
      <div className="u-container py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr] md:gap-8">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm text-fg-dim">
              Вы занимаетесь бизнесом — мы занимаемся его развитием и упаковкой под ключ.
            </p>
            <div className="mt-6 flex gap-2">
              {[
                { Icon: IconTelegram, href: CONTACTS.telegram, label: "Telegram" },
                { Icon: IconWhatsApp, href: CONTACTS.whatsapp, label: "WhatsApp" },
                { Icon: IconInstagram, href: CONTACTS.instagram, label: "Instagram" },
                { Icon: IconMail, href: CONTACTS.emailUrl, label: "E-mail" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-lg border border-line text-fg-mute transition-colors hover:border-fg/40 hover:text-fg"
                >
                  <Icon width={18} height={18} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Навигация в подвале">
            <span className="u-kicker">Навигация</span>
            <ul className="mt-5 flex flex-col gap-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-fg-dim transition-colors hover:text-fg">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <span className="u-kicker">Контакты</span>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-fg-dim">
              <li><a href={CONTACTS.emailUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-fg">{CONTACTS.email}</a></li>
              <li><a href={CONTACTS.telegram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-fg">Telegram</a></li>
              <li className="text-fg-mute">{CONTACTS.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-line pt-6 text-xs text-fg-mute sm:flex-row">
          <span>© {year} Astra Agency. Все права защищены.</span>
          <span className="font-mono">Strategy — Brand — Digital — Growth</span>
        </div>
      </div>
    </footer>
  );
}
