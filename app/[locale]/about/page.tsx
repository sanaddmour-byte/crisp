import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageIntro from "@/components/PageIntro";
import Photo from "@/components/Photo";
import { alternates, href, type Locale } from "@/lib/i18n";
import { founder } from "@/lib/site";
import { about } from "@/content/about";
import { home } from "@/content/home";

type Props = { params: { locale: Locale } };

export function generateMetadata({ params }: Props): Metadata {
  const t = about[params.locale];
  return { title: t.eyebrow, description: t.meta, alternates: alternates(params.locale, "/about") };
}

export default function AboutPage({ params }: Props) {
  const { locale } = params;
  const t = about[locale];
  const c = home[locale].closing;
  return (
    <>
      <PageIntro eyebrow={t.eyebrow} title={t.title} lead={t.lead} />

      <section className="container-site grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Photo src="founder.jpg" alt={t.photoAlt} tone="stone" className="aspect-[4/5]" />
          <p className="mt-4 font-semibold">{founder[locale].name}</p>
          <p className="text-ink/70">{founder[locale].role}</p>
        </div>
        <div className="md:col-span-8">
          <p className="eyebrow">{t.founderEyebrow}</p>
          <blockquote className="mt-4 font-display text-display-md leading-tight">&ldquo;{t.quote}&rdquo;</blockquote>
          <div className="prose-site mt-8">
            {t.bio.map((p) => <p key={p}>{p}</p>)}
          </div>
          <h2 className="mt-10 eyebrow">{t.credentialsTitle}</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {t.credentials.map((c) => (
              <li key={c} className="border border-line bg-white px-3 py-1.5 text-sm">{c}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-stone/60">
        <div className="container-site py-16">
          <h2 className="font-display text-display-md">{t.principlesTitle}</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-4">
            {t.principles.map((p) => (
              <div key={p.title} className="border-t-2 border-ink pt-5">
                <h3 className="font-display text-xl">{p.title}</h3>
                <p className="mt-3 text-ink/75">{p.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 max-w-3xl">
            <h2 className="eyebrow">{t.independenceTitle}</h2>
            <p className="mt-3 text-lg text-ink/80">{t.independence}</p>
          </div>
        </div>
      </section>

      <CtaBand title={c.title} body={c.body} cta={c.cta} href={href(locale, "/contact")} />
    </>
  );
}
