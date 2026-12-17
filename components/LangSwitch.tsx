"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { otherLocale, type Locale } from "@/lib/i18n";

export default function LangSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() ?? `/${locale}`;
  const target = otherLocale(locale);
  const rest = pathname.replace(/^\/(en|ar)(?=\/|$)/, "");
  return (
    <Link href={`/${target}${rest}`} hrefLang={target} lang={target} className="hover:text-accent">
      {label}
    </Link>
  );
}
