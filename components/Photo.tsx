// Shows an image from /public/images as a background, with a solid fallback colour
// so the layout still works before the real photos are added.
// Pass alt="" for decorative images; it is then hidden from screen readers.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type Props = {
  src: string; // e.g. "hero.jpg"
  alt: string;
  className?: string;
  tone?: "steel" | "stone" | "ink";
  children?: React.ReactNode;
};

const tones = { steel: "bg-steel", stone: "bg-stone", ink: "bg-ink" };

export default function Photo({ src, alt, className = "", tone = "steel", children }: Props) {
  const a11y = alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true };
  return (
    <div className={`relative overflow-hidden ${tones[tone]} ${className}`}>
      <div
        {...a11y}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${basePath}/images/${src})` }}
      />
      {children}
    </div>
  );
}
