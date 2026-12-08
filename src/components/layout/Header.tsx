import { Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { nav, site } from "@/lib/content";

// base="" на главной (якоря #services), base="/" на отдельных страницах (/#services)
export function Header({ base = "" }: { base?: string }) {
  return (
      <div data-header-spacer className="h-[69px] md:h-[121px]">
        <header
            data-scrolled="false"
            className="group/header fixed inset-x-0 top-0 z-50 border-b border-line bg-ink-950/90 backdrop-blur transition-[background-color,box-shadow] duration-300 data-[scrolled=true]:bg-ink-950/95 data-[scrolled=true]:shadow-[0_10px_30px_rgb(0_0_0/0.55)]"
        >
          {/* Верхня смуга: згортається при скролі */}
          <div className="hidden grid-rows-[1fr] transition-[grid-template-rows] duration-300 md:grid group-data-[scrolled=true]/header:grid-rows-[0fr]">
            <div className="overflow-hidden">
              <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs uppercase tracking-[0.16em] text-muted">
                <a href={site.phoneHref} className="hover:text-paper">{site.phone}</a>
                <span>Офіс у Полтаві · консультуємо по всій Україні</span>
                <span className="text-gold-500">{site.hours}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-line">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 transition-[padding] duration-300 group-data-[scrolled=true]/header:py-2 sm:px-6">
              <a href={`${base}#top`} aria-label={`${site.name} — на головну`}><Logo /></a>

              <nav aria-label="Основна навігація" className="hidden lg:block">
                <ul className="flex gap-8 text-sm uppercase tracking-[0.14em]">
                  {nav.map((n) => (
                      <li key={n.href}>
                        <a href={`${base}${n.href}`} className="relative py-2 text-paper/90 transition-colors hover:text-gold-300 data-[active=true]:text-gold-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold-300 after:transition-transform after:duration-300 data-[active=true]:after:scale-x-100">{n.label}</a>
                      </li>
                  ))}
                </ul>
              </nav>

              <div className="hidden lg:block"><Button href="#contact" className="whitespace-nowrap">Отримати консультацію</Button></div>

              <div className="flex items-center gap-2 lg:hidden">
                <a href={site.phoneHref} aria-label="Зателефонувати" className="grid size-11 place-items-center border border-line text-gold-300"><Phone size={18} aria-hidden="true" /></a>
                {/* Мобільне меню без JS: details/summary (закривається в NavEffects після вибору) */}
                <details className="relative">
                  <summary className="cursor-pointer list-none border border-line px-4 py-3 text-sm uppercase tracking-[0.16em]">Меню</summary>
                  <ul className="absolute right-0 mt-2 w-64 border border-line bg-ink-900 p-2">
                    {nav.map((n) => (
                        <li key={n.href}>
                          <a href={`${base}${n.href}`} className="block px-4 py-3 text-sm uppercase tracking-[0.14em] transition-colors hover:text-gold-300 active:bg-gold-500/20 data-[active=true]:bg-gold-500/10 data-[active=true]:text-gold-300">{n.label}</a>
                        </li>
                    ))}
                    <li className="p-2"><Button href="#contact" className="w-full">Консультація</Button></li>
                  </ul>
                </details>
              </div>
            </div>
          </div>
        </header>
      </div>
  );
}