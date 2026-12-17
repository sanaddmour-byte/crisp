import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/Button";
import Photo from "@/components/Photo";
import { alternates, href, type Locale } from "@/lib/i18n";
import { founder } from "@/lib/site";
import { home } from "@/content/home";
import { verticals } from "@/content/expertise";
import { insights, insightsIntro } from "@/content/insights";
import { stories, trackRecordIntro } from "@/content/trackRecord";
import { about } from "@/content/about";

type Props = { params: { locale: Locale } };

export function generateMetadata({ params }: Props): Metadata {
  return { description: home[params.locale].meta, alternates: alternates(params.locale, "/") };
}

export default function HomePage({ params }: Props) {
  const { locale } = params;
  const t = home[locale];
  const featured = stories[locale][0];
  const tr = trackRecordIntro[locale];
  const a = about[locale];

  return (
    <>
      {/* 1. Hero with insight teasers */}
      <Photo src="hero.jpg" alt={t.hero.alt} tone="ink" className="min-h-[38rem]">
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />
        <div className="container-site relative flex min-h-[38rem] flex-col justify-end pb-12 pt-24 text-paper">
          <p className="eyebrow mb-5 text-paper/80">{t.hero.eyebrow}</p>
          <h1 className="max-w-4xl font-display text-display-md leading-[1.05] md:text-display-xl">{t.hero.title}</h1>
          <p className="mt-6 max-w-2xl text-xl text-paper/85">{t.hero.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={href(locale, "/red-flag-audit")}>{t.hero.primary}</Button>
            <Button href={href(locale, "/expertise")} variant="light">{t.hero.secondary}</Button>
          </div>
          <ul className="mt-14 grid gap-px border-t border-paper/20 pt-6 md:grid-cols-3">
            {insights[locale].map((i) => (
              <li key={i.slug} className="pe-6">
                <Link href={href(locale, `/insights/${i.slug}`)} className="group block">
                  <span className="eyebrow text-paper/60">{i.tag}</span>
                  <span className="mt-2 block font-display text-lg leading-snug group-hover:underline">{i.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Photo>

      {/* 2. Featured track-record story */}
      <section className="border-b border-line">
        <div className="container-site grid gap-10 py-20 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow">{tr.featured}</p>
            <p className="mt-6 font-display text-display-lg leading-none text-accent">{featured.metric.value}</p>
            <p className="mt-2 text-ink/70">{featured.metric.label}</p>
          </div>
          <div className="md:col-span-8">
            <p className="text-sm text-ink/60">{featured.sector}</p>
            <h2 className="mt-2 font-display text-display-md leading-tight">{featured.title}</h2>
            <p className="mt-4 text-lg text-ink/80">{featured.summary}</p>
            <p className="mt-3 text-sm text-ink/60">{tr.note}</p>
            <Link href={href(locale, `/track-record#${featured.slug}`)} className="link-arrow mt-6">{tr.read}</Link>
          </div>
        </div>
      </section>

      {/* 3. Expertise cards */}
      <section className="bg-stone">
        <div className="container-site py-20">
          <p className="eyebrow">{t.expertise.eyebrow}</p>
          <h2 className="mt-3 font-display text-display-md">{t.expertise.title}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {verticals[locale].map((v) => (
              <Link key={v.slug} href={href(locale, `/expertise/${v.slug}`)} className="group flex flex-col bg-paper">
                <Photo src={v.image} alt="" className="aspect-[4/3]" />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl group-hover:text-accent">{v.title}</h3>
                  <p className="mt-3 flex-1 text-ink/75">{v.short}</p>
                  <span className="link-arrow mt-6 text-sm">{t.expertise.more}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Red Flag Audit band */}
      <section className="bg-ink text-paper">
        <div className="container-site grid gap-8 py-20 md:grid-cols-2 md:items-center">
          <div>
            <p className="eyebrow text-accent">{t.audit.eyebrow}</p>
            <h2 className="mt-3 font-display text-display-md leading-tight">{t.audit.title}</h2>
          </div>
          <div>
            <p className="text-lg text-paper/80">{t.audit.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={href(locale, "/red-flag-audit")}>{t.audit.cta}</Button>
              <Button href={href(locale, "/contact")} variant="light">{t.audit.sample}</Button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Perspectives */}
      <section className="border-b border-line">
        <div className="container-site py-20">
          <p className="eyebrow">{t.perspectives.eyebrow}</p>
          <h2 className="mt-3 max-w-3xl font-display text-display-md">{t.perspectives.title}</h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-3">
            {t.perspectives.items.map((p, i) => (
              <li key={p.title} className="border-t-2 border-ink pt-5">
                <span className="font-display text-3xl text-accent">0{i + 1}</span>
                <h3 className="mt-3 font-display text-xl">{p.title}</h3>
                <p className="mt-3 text-ink/75">{p.body}</p>
              </li>
            ))}
          </ol>
          <Link href={href(locale, "/insights")} className="link-arrow mt-10">{insightsIntro[locale].all}</Link>
        </div>
      </section>

      {/* 6. Founder band */}
      <section>
        <div className="container-site grid gap-10 py-20 md:grid-cols-12 md:items-center">
          <Photo src="founder.jpg" alt={a.photoAlt} tone="stone" className="aspect-[4/5] md:col-span-4" />
          <div className="md:col-span-8">
            <p className="eyebrow">{t.founder.eyebrow}</p>
            <blockquote className="mt-4 font-display text-display-md leading-tight">&ldquo;{a.quote}&rdquo;</blockquote>
            <p className="mt-6 font-semibold">{founder[locale].name}, {founder[locale].role}</p>
            <p className="mt-4 max-w-2xl text-ink/75">{a.bio[0]}</p>
            <Link href={href(locale, "/about")} className="link-arrow mt-6">{t.founder.cta}</Link>
          </div>
        </div>
      </section>

      {/* 7. Closing band */}
      <section className="bg-steel text-paper">
        <div className="container-site flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-display-md leading-tight">{t.closing.title}</h2>
            <p className="mt-4 text-lg text-paper/80">{t.closing.body}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={href(locale, "/contact")}>{t.closing.cta}</Button>
            <Button href={href(locale, "/red-flag-audit")} variant="light">{t.closing.secondary}</Button>
          </div>
        </div>
      </section>
    </>
  );
}
