import Link from "next/link";
import { href, type Locale } from "@/lib/i18n";
import { brand, nav, site } from "@/lib/site";
import LangSwitch from "./LangSwitch";
import MobileMenu from "./MobileMenu";

export default function Header({ locale }: { locale: Locale }) {
  const t = nav[locale];
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-2 focus:z-50 focus:bg-paper focus:px-3 focus:py-2">
        {t.skip}
      </a>
      {/* Utility bar */}
      <div className="hidden border-b border-line text-xs text-ink/70 sm:block">
        <div className="container-site flex h-9 items-center justify-end gap-5">
          <LangSwitch locale={locale} label={t.language} />
          {site.linkedin && (
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
              LinkedIn
            </a>
          )}
        </div>
      </div>
      {/* Main bar */}
      <div className="container-site relative flex h-16 items-center justify-between gap-6">
        <Link href={href(locale)} className="font-display text-xl tracking-tight">
          {brand[locale].name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 text-sm font-medium lg:flex">
          <div className="mega relative">
            <Link href={href(locale, "/expertise")} className="inline-flex h-16 items-center hover:text-accent" aria-haspopup="true">
              {t.expertise.label}
            </Link>
            <div className="mega-panel invisible absolute start-0 top-full w-[36rem] -translate-y-1 border border-line bg-paper p-6 opacity-0 shadow-xl transition">
              <ul className="grid grid-cols-2 gap-5">
                {t.expertise.items.map((item) => (
                  <li key={item.path}>
                    <Link href={href(locale, item.path)} className="group block">
                      <span className="block font-semibold group-hover:text-accent">{item.label}</span>
                      <span className="mt-1 block text-sm font-normal text-ink/70">{item.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={href(locale, "/expertise")} className="link-arrow mt-5 text-sm">
                {t.expertise.all}
              </Link>
            </div>
          </div>
          {t.links.map((item) => (
            <Link key={item.path} href={href(locale, item.path)} className="hover:text-accent">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={href(locale, "/contact")}
            className="hidden rounded bg-accent px-4 py-2 text-sm font-semibold text-paper hover:bg-[#c94c09] md:inline-flex"
          >
            {t.cta}
          </Link>
          <div className="sm:hidden text-sm">
            <LangSwitch locale={locale} label={t.language} />
          </div>
          <MobileMenu locale={locale} />
        </div>
      </div>
    </header>
  );
}
