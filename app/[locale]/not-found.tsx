import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-site py-32">
      <p className="eyebrow mb-4">404</p>
      <h1 className="font-display text-display-md">This page doesn&apos;t exist.</h1>
      <p className="mt-4 text-ink/70" lang="ar" dir="rtl">هذه الصفحة غير موجودة.</p>
      <Link href="/en" className="link-arrow mt-8">Back to home</Link>
    </section>
  );
}
