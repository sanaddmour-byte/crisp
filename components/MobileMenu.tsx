"use client";

import Link from "next/link";
import { useState } from "react";
import { href, type Locale } from "@/lib/i18n";
import { nav } from "@/lib/site";

export default function MobileMenu({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const t = nav[locale];
  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((v) => !v)}
        className="rounded border border-line px-3 py-2 text-sm font-semibold"
      >
        {open ? t.close : t.menu}
      </button>
      {open && (
        <nav id="mobile-nav" className="absolute inset-x-0 top-full z-40 border-b border-line bg-paper shadow-lg">
          <div className="container-site py-6">
            <p className="eyebrow mb-3">{t.expertise.label}</p>
            <ul className="mb-6 space-y-3">
              {t.expertise.items.map((item) => (
                <li key={item.path}>
                  <Link href={href(locale, item.path)} onClick={() => setOpen(false)} className="text-lg">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mb-6 space-y-3 border-t border-line pt-6">
              {t.links.map((item) => (
                <li key={item.path}>
                  <Link href={href(locale, item.path)} onClick={() => setOpen(false)} className="text-lg">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={href(locale, "/contact")}
              onClick={() => setOpen(false)}
              className="block rounded bg-accent px-5 py-3 text-center font-semibold text-paper"
            >
              {t.cta}
            </Link>
          </div>
        </nav>
      )}
    </div>
  );
}
