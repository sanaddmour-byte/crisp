import Link from "next/link";
import { href, type Locale } from "@/lib/i18n";
import { brand, footer, nav, site } from "@/lib/site";

export default function Footer({ locale }: { locale: Locale }) {
  const t = footer[locale];
  const n = nav[locale];
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-paper/80">
      <div className="container-site grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-2xl text-paper">{brand[locale].name}</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed">{t.blurb}</p>
          <p className="mt-6 text-sm">
            <a href={`mailto:${site.email}`} className="hover:text-paper">{site.email}</a>
            <br />
            <span dir="ltr">{site.phone}</span>
          </p>
        </div>
        <div>
          <p className="eyebrow mb-4 text-paper/60">{n.expertise.label}</p>
          <ul className="space-y-2 text-sm">
            {n.expertise.items.map((i) => (
              <li key={i.path}><Link href={href(locale, i.path)} className="hover:text-paper">{i.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <ul className="space-y-2 text-sm">
            {n.links.map((i) => (
              <li key={i.path}><Link href={href(locale, i.path)} className="hover:text-paper">{i.label}</Link></li>
            ))}
            <li><Link href={href(locale, "/legal/privacy")} className="hover:text-paper">{t.privacy}</Link></li>
            <li><Link href={href(locale, "/legal/terms")} className="hover:text-paper">{t.terms}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/15">
        <div className="container-site space-y-3 py-6 text-xs leading-relaxed text-paper/60">
          <p>{t.independence}</p>
          <p>
            © {year} {site.legalName}. {site.registration}. {site.address}. {t.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
