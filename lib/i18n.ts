export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export type Localized<T> = Record<Locale, T>;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function dirOf(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "ar" : "en";
}

/** Prefix an internal path with the locale: href("ar", "/about") -> "/ar/about". */
export function href(locale: Locale, path = "/"): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://crispyieldpartners.com";

/** hreflang alternates for a locale-free path such as "/about". */
export function alternates(locale: Locale, path = "/") {
  return {
    canonical: href(locale, path),
    languages: { en: href("en", path), ar: href("ar", path), "x-default": href("en", path) },
  };
}
