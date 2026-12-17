import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import { alternates, href, locales, type Locale } from "@/lib/i18n";
import { founder } from "@/lib/site";
import { insights, insightsIntro } from "@/content/insights";
import { expertisePage } from "@/content/expertise";

type Props = { params: { locale: Locale; slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => insights[locale].map((i) => ({ locale, slug: i.slug })));
}

export function generateMetadata({ params }: Props): Metadata {
  const i = insights[params.locale].find((x) => x.slug === params.slug);
  if (!i) return {};
  return {
    title: i.title,
    description: i.dek,
    alternates: alternates(params.locale, `/insights/${i.slug}`),
    openGraph: { type: "article", title: i.title, description: i.dek },
  };
}

export default function InsightPage({ params }: Props) {
  const { locale } = params;
  const i = insights[locale].find((x) => x.slug === params.slug);
  if (!i) notFound();
  const t = insightsIntro[locale];
  const e = expertisePage[locale];
  return (
    <>
      <article>
        <header className="border-b border-line">
          <div className="container-site max-w-4xl py-16 md:py-24">
            <Link href={href(locale, "/insights")} className="eyebrow hover:text-accent">{t.eyebrow} · {i.tag}</Link>
            <h1 className="mt-4 font-display text-display-md leading-tight md:text-display-lg">{i.title}</h1>
            <p className="mt-6 text-xl text-ink/80">{i.dek}</p>
            <p className="mt-6 text-sm text-ink/60">
              {founder[locale].name} · {i.readTime} {t.minutes}
            </p>
          </div>
        </header>
        <div className="container-site prose-site max-w-3xl py-14">
          {i.body.map((section, idx) => (
            <section key={idx}>
              {section.heading && <h2>{section.heading}</h2>}
              {section.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </section>
          ))}
        </div>
      </article>
      <CtaBand title={e.cta} body={e.ctaBody} cta={e.cta} href={href(locale, "/contact")} />
    </>
  );
}
