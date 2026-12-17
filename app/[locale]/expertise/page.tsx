import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageIntro from "@/components/PageIntro";
import Photo from "@/components/Photo";
import { alternates, href, type Locale } from "@/lib/i18n";
import { expertisePage, redFlagAudit, verticals } from "@/content/expertise";

type Props = { params: { locale: Locale } };

export function generateMetadata({ params }: Props): Metadata {
  const t = expertisePage[params.locale];
  return { title: t.eyebrow, description: t.lead, alternates: alternates(params.locale, "/expertise") };
}

export default function ExpertisePage({ params }: Props) {
  const { locale } = params;
  const t = expertisePage[locale];
  const rfa = redFlagAudit[locale];
  return (
    <>
      <PageIntro eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <section className="container-site divide-y divide-line">
        {verticals[locale].map((v, i) => (
          <article key={v.slug} className="grid gap-8 py-14 md:grid-cols-12 md:items-center">
            <Photo src={v.image} alt="" className={`aspect-[16/10] md:col-span-5 ${i % 2 ? "md:order-last" : ""}`} />
            <div className="md:col-span-7">
              <h2 className="font-display text-display-md">{v.title}</h2>
              <p className="mt-4 text-lg text-ink/80">{v.lead}</p>
              <Link href={href(locale, `/expertise/${v.slug}`)} className="link-arrow mt-6">{v.title}</Link>
            </div>
          </article>
        ))}
        <article className="py-14">
          <p className="eyebrow">{rfa.eyebrow}</p>
          <h2 className="mt-3 font-display text-display-md">{rfa.title}</h2>
          <p className="mt-4 max-w-3xl text-lg text-ink/80">{rfa.lead}</p>
          <Link href={href(locale, "/red-flag-audit")} className="link-arrow mt-6">{rfa.cta}</Link>
        </article>
      </section>
      <CtaBand title={t.cta} body={t.ctaBody} cta={t.cta} href={href(locale, "/contact")} />
    </>
  );
}
