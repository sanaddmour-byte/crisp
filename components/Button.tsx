import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
};

const styles = {
  primary: "bg-accent text-paper hover:bg-[#c94c09]",
  secondary: "border border-ink text-ink hover:bg-ink hover:text-paper",
  light: "border border-paper text-paper hover:bg-paper hover:text-ink",
};

export default function Button({ href, children, variant = "primary", className = "" }: Props) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded px-5 py-3 text-sm font-semibold transition-colors ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
