import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import Photo from "@/components/Photo";
import { alternates, href, locales, type Locale } from "@/lib/i18n";
import { expertisePage, verticals } from "@/content/expertise";

type Props = { params: { locale: Locale; slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => verticals[locale].map((v) => ({ locale, slug: v.slug })));
}

function find(locale: Locale, slug: string) {
  return verticals[locale].find((v) => v.slug === slug);
}

export function generateMetadata({ params }: Props): Metadata {
  const v = find(params.locale, params.slug);
  if (!v) return {};
  return { title: v.title, description: v.short, alternates: alternates(params.locale, `/expertise/${v.slug}`) };
}

export default function VerticalPage({ params }: Props) {
  const { locale } = params;
  const v = find(locale, params.slug);
  if (!v) notFound();
  const t = expertisePage[locale];
  const others = verticals[locale].filter((o) => o.slug !== v.slug);

  return (
    <>
      <Photo src={v.image} alt="" tone="ink" className="min-h-[26rem]">
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
        <div className="container-site relative flex min-h-[26rem] flex-col justify-end pb-12 text-paper">
          <Link href={href(locale, "/expertise")} className="eyebrow text-paper/70 hover:text-paper">{t.eyebrow}</Link>
          <h1 className="mt-3 font-display text-display-md md:text-display-lg">{v.title}</h1>
          <p className="mt-4 max-w-2xl text-xl text-paper/85">{v.short}</p>
        </div>
      </Photo>

      <section className="container-site grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="text-xl leading-relaxed text-ink/85">{v.lead}</p>
          <h2 className="mt-12 font-display text-2xl">{t.questions}</h2>
          <ul className="mt-5 space-y-4">
            {v.questions.map((q) => (
              <li key={q} className="border-s-2 border-accent ps-4 text-lg">{q}</li>
            ))}
          </ul>
        </div>
        <aside className="md:col-span-4 md:col-start-9">
          <div className="bg-stone p-6">
            <h2 className="eyebrow">{t.whoFor}</h2>
            <ul className="mt-4 space-y-2">
              {v.forWho.map((w) => <li key={w}>{w}</li>)}
            </ul>
          </div>
        </aside>
      </section>

      <section className="border-y border-line bg-stone/50">
        <div className="container-site py-16">
          <h2 className="font-display text-display-md">{t.deliver}</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {v.deliverables.map((d, i) => (
              <div key={d.title} className="border-t border-ink pt-5">
                <span className="text-sm text-accent">0{i + 1}</span>
                <h3 className="mt-2 font-display text-xl">{d.title}</h3>
                <p className="mt-2 text-ink/75">{d.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 max-w-3xl">
            <h2 className="eyebrow">{t.outcome}</h2>
            <p className="mt-3 font-display text-2xl leading-snug">{v.outcome}</p>
          </div>
        </div>
      </section>

      <section className="container-site py-16">
        <h2 className="eyebrow">{t.related}</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {others.map((o) => (
            <Link key={o.slug} href={href(locale, `/expertise/${o.slug}`)} className="group border border-line p-6 hover:border-ink">
              <h3 className="font-display text-xl group-hover:text-accent">{o.title}</h3>
              <p className="mt-2 text-ink/70">{o.short}</p>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand title={t.cta} body={t.ctaBody} cta={t.cta} href={href(locale, "/contact")} />
    </>
  );
}
