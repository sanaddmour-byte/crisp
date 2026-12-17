import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageIntro from "@/components/PageIntro";
import { alternates, href, type Locale } from "@/lib/i18n";
import { stories, trackRecordIntro } from "@/content/trackRecord";
import { home } from "@/content/home";

type Props = { params: { locale: Locale } };

export function generateMetadata({ params }: Props): Metadata {
  const t = trackRecordIntro[params.locale];
  return { title: t.eyebrow, description: t.lead, alternates: alternates(params.locale, "/track-record") };
}

export default function TrackRecordPage({ params }: Props) {
  const { locale } = params;
  const t = trackRecordIntro[locale];
  const c = home[locale].closing;
  return (
    <>
      <PageIntro eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <div className="container-site">
        <p className="mt-8 inline-block bg-stone px-3 py-2 text-sm text-ink/70">{t.note}</p>
      </div>
      <section className="container-site divide-y divide-line">
        {stories[locale].map((s) => (
          <article key={s.slug} id={s.slug} className="grid scroll-mt-28 gap-8 py-14 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="text-sm text-ink/60">{s.sector}</p>
              <p className="mt-4 font-display text-display-md leading-none text-accent">{s.metric.value}</p>
              <p className="mt-2 text-ink/70">{s.metric.label}</p>
            </div>
            <div className="md:col-span-8">
              <h2 className="font-display text-2xl md:text-3xl">{s.title}</h2>
              <p className="mt-3 text-lg text-ink/80">{s.summary}</p>
              <dl className="mt-6 grid gap-6 md:grid-cols-3">
                <div><dt className="eyebrow">{t.challenge}</dt><dd className="mt-2 text-ink/80">{s.challenge}</dd></div>
                <div><dt className="eyebrow">{t.approach}</dt><dd className="mt-2 text-ink/80">{s.approach}</dd></div>
                <div><dt className="eyebrow">{t.result}</dt><dd className="mt-2 font-semibold">{s.result}</dd></div>
              </dl>
            </div>
          </article>
        ))}
      </section>
      <CtaBand title={c.title} body={c.body} cta={c.cta} href={href(locale, "/contact")} />
    </>
  );
}
