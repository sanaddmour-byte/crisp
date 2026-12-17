import type { Metadata } from "next";
import Button from "@/components/Button";
import { alternates, href, type Locale } from "@/lib/i18n";
import { redFlagAudit } from "@/content/expertise";

type Props = { params: { locale: Locale } };

export function generateMetadata({ params }: Props): Metadata {
  const t = redFlagAudit[params.locale];
  return { title: t.title, description: t.lead, alternates: alternates(params.locale, "/red-flag-audit") };
}

export default function RedFlagAuditPage({ params }: Props) {
  const { locale } = params;
  const t = redFlagAudit[locale];
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="container-site py-20 md:py-28">
          <p className="eyebrow text-accent">{t.eyebrow}</p>
          <h1 className="mt-4 font-display text-display-md md:text-display-lg">{t.title}</h1>
          <p className="mt-6 max-w-3xl text-xl text-paper/85">{t.lead}</p>
          <dl className="mt-12 grid gap-6 border-t border-paper/20 pt-8 md:grid-cols-3">
            {t.facts.map((f) => (
              <div key={f.label}>
                <dt className="eyebrow text-paper/60">{f.label}</dt>
                <dd className="mt-2 font-display text-2xl">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href={href(locale, "/contact")}>{t.cta}</Button>
            <Button href={href(locale, "/contact")} variant="light">{t.sample}</Button>
          </div>
        </div>
      </section>

      <section className="container-site py-16">
        <h2 className="font-display text-display-md">{t.stepsTitle}</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {t.steps.map((s) => (
            <li key={s.title} className="border-t-2 border-accent pt-5">
              <h3 className="font-display text-xl">{s.title}</h3>
              <p className="mt-3 text-ink/75">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-line bg-stone/60">
        <div className="container-site grid gap-12 py-16 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl">{t.reportTitle}</h2>
            <ul className="mt-5 space-y-3">
              {t.report.map((r) => <li key={r} className="border-s-2 border-ink ps-4">{r}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl">{t.fitTitle}</h2>
            <ul className="mt-5 space-y-3">
              {t.fit.map((r) => <li key={r} className="border-s-2 border-accent ps-4">{r}</li>)}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
