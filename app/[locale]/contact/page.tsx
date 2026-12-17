import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageIntro from "@/components/PageIntro";
import { alternates, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { contactPage } from "@/content/legal";

type Props = { params: { locale: Locale } };

export function generateMetadata({ params }: Props): Metadata {
  const t = contactPage[params.locale];
  return { title: t.eyebrow, description: t.meta, alternates: alternates(params.locale, "/contact") };
}

export default function ContactPage({ params }: Props) {
  const { locale } = params;
  const t = contactPage[locale];
  return (
    <>
      <PageIntro eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <section className="container-site grid gap-14 py-16 md:grid-cols-12">
        <div className="md:col-span-7">
          <ContactForm locale={locale} />
        </div>
        <aside className="space-y-10 md:col-span-4 md:col-start-9">
          <div>
            <h2 className="eyebrow">{t.expect}</h2>
            <ol className="mt-4 space-y-3">
              {t.expectItems.map((x, i) => (
                <li key={x} className="flex gap-3"><span className="text-accent">{i + 1}.</span><span>{x}</span></li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="eyebrow">{t.direct}</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div><dt className="text-ink/60">{t.email}</dt><dd><a href={`mailto:${site.email}`} className="hover:text-accent">{site.email}</a></dd></div>
              <div><dt className="text-ink/60">{t.phone}</dt><dd dir="ltr" className="text-start">{site.phone}</dd></div>
              <div><dt className="text-ink/60">{t.office}</dt><dd>{site.address}</dd></div>
            </dl>
          </div>
        </aside>
      </section>
    </>
  );
}
