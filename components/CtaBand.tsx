import Button from "./Button";

type Props = { title: string; body: string; cta: string; href: string; secondary?: { label: string; href: string } };

export default function CtaBand({ title, body, cta, href, secondary }: Props) {
  return (
    <section className="bg-steel text-paper">
      <div className="container-site flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-display text-display-md leading-tight">{title}</h2>
          <p className="mt-4 text-lg text-paper/80">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={href}>{cta}</Button>
          {secondary && <Button href={secondary.href} variant="light">{secondary.label}</Button>}
        </div>
      </div>
    </section>
  );
}
