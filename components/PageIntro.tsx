type Props = { eyebrow?: string; title: string; lead?: string };

export default function PageIntro({ eyebrow, title, lead }: Props) {
  return (
    <section className="border-b border-line">
      <div className="container-site py-16 md:py-24">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="max-w-4xl font-display text-display-md leading-tight md:text-display-lg">{title}</h1>
        {lead && <p className="mt-6 max-w-3xl text-xl leading-relaxed text-ink/80">{lead}</p>}
      </div>
    </section>
  );
}
