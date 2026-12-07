import Link from "next/link";

type Props = { href: string; children: React.ReactNode; variant?: "gold" | "ghost"; className?: string };

export function Button({ href, children, variant = "gold", className = "" }: Props) {
  const base = "inline-flex items-center justify-center px-7 py-4 text-sm font-semibold uppercase tracking-[0.16em] transition-[filter,background-color]";
  const look = variant === "gold" ? "btn-shine bg-gold text-ink-950" : "border border-gold-500/70 text-gold-300 hover:bg-gold-500/10";
  return <Link href={href} className={`${base} ${look} ${className}`}>{children}</Link>;
}
