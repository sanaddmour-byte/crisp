import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { alternates, locales, type Locale } from "@/lib/i18n";
import { legal } from "@/content/legal";

type Doc = keyof typeof legal;
type Props = { params: { locale: Locale; doc: string } };

const isDoc = (d: string): d is Doc => d in legal;

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => (Object.keys(legal) as Doc[]).map((doc) => ({ locale, doc })));
}

export function generateMetadata({ params }: Props): Metadata {
  if (!isDoc(params.doc)) return {};
  return {
    title: legal[params.doc][params.locale].title,
    alternates: alternates(params.locale, `/legal/${params.doc}`),
    robots: { index: false },
  };
}

export default function LegalPage({ params }: Props) {
  if (!isDoc(params.doc)) notFound();
  const d = legal[params.doc][params.locale];
  return (
    <section className="container-site max-w-3xl py-16 md:py-24">
      <h1 className="font-display text-display-md">{d.title}</h1>
      <p className="mt-3 text-sm text-ink/60">{d.updated}</p>
      <div className="prose-site mt-10">
        {d.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            <p>{s.body}</p>
          </section>
        ))}
      </div>
    </section>
  );
}
