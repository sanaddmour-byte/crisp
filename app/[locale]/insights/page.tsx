import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import { alternates, href, type Locale } from "@/lib/i18n";
import { insights, insightsIntro } from "@/content/insights";

type Props = { params: { locale: Locale } };

export function generateMetadata({ params }: Props): Metadata {
  const t = insightsIntro[params.locale];
  return { title: t.eyebrow, description: t.lead, alternates: alternates(params.locale, "/insights") };
}

export default function InsightsPage({ params }: Props) {
  const { locale } = params;
  const t = insightsIntro[locale];
  return (
    <>
      <PageIntro eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <section className="container-site grid gap-8 py-16 md:grid-cols-3">
        {insights[locale].map((i) => (
          <Link key={i.slug} href={href(locale, `/insights/${i.slug}`)} className="group flex flex-col border-t-2 border-ink pt-5">
            <span className="eyebrow">{i.tag}</span>
            <h2 className="mt-3 font-display text-2xl leading-snug group-hover:text-accent">{i.title}</h2>
            <p className="mt-3 flex-1 text-ink/75">{i.dek}</p>
            <span className="mt-5 text-sm text-ink/60">{i.readTime} {t.minutes}</span>
          </Link>
        ))}
      </section>
    </>
  );
}
