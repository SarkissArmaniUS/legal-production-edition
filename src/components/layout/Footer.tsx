import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { nav, services, site } from "@/lib/content";

const col = "mb-5 text-[0.8125rem] font-semibold uppercase tracking-[0.22em] text-gold-500";

export function Footer({ base = "" }: { base?: string }) {
  return (
      <footer className="border-t border-line bg-ink-950">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-sm leading-relaxed text-muted">
              Military law company. We take on complex cases and bear responsibility for them. Office in Poltava — we work throughout Ukraine.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className={col}>Navigation</h2>
            <ul className="space-y-3 text-paper/90">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={`${base}${n.href}`} className="hover:text-gold-300">{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={col}>Services</h2>
            <ul className="space-y-3 text-paper/90">
              {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/poslugy/${s.slug}`} className="hover:text-gold-300">{s.title}</Link>
                  </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={col}>Contacts</h2>
            <a href={site.phoneHref} className="text-xl font-medium hover:text-gold-300">{site.phone}</a>
            <p className="mt-2 text-muted">
              <a href={site.telegram} className="hover:text-paper">Telegram</a> · <a href={site.viber} className="hover:text-paper">Viber</a> · <a href={site.whatsapp} className="hover:text-paper">WhatsApp</a>
            </p>
            <p className="mt-5">{site.city}</p>
            <p className="text-muted">Online consultations throughout Ukraine</p>
            <p className="mt-2 text-gold-500">{site.hours}</p>
            <Button href="#contact" variant="ghost" className="mt-6">Book a consultation</Button>
          </div>
        </div>

        <div className="border-t border-line">
          <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 px-6 py-6 text-sm text-muted">
            <p>© {new Date().getFullYear()} ORDEN — military law company. All rights reserved.</p>
            <p className="uppercase tracking-[0.16em]">Your data is protected by attorney-client privilege</p>
          </div>
        </div>
      </footer>
  );
}
