import Link from "next/link";
import type { StoreLink } from "../config/store-links";

const variantClassName: Record<NonNullable<StoreLink["variant"]>, string> = {
  primary:
    "bg-[var(--color-terracotta)]/95 text-[var(--color-cotton)] shadow-[0_18px_50px_rgba(200,122,92,0.18)] hover:bg-[var(--color-terracotta)] hover:shadow-[0_22px_60px_rgba(200,122,92,0.24)]",

  secondary:
    "bg-white/45 text-[var(--color-green)] shadow-[var(--shadow-soft)] hover:bg-white/65 hover:shadow-[var(--shadow-soft-hover)]",

  soft: "bg-white/45 text-[var(--color-green)] shadow-[var(--shadow-soft)] hover:bg-white/65 hover:shadow-[var(--shadow-soft-hover)]",
};

type LinkButtonProps = {
  link: StoreLink;
};

export function LinkButton({ link }: LinkButtonProps) {
  const variant = link.variant ?? "soft";

  const className = [
    "group flex items-center justify-between gap-5 rounded-[1.6rem] px-6 py-5 transition duration-300 hover:-translate-y-0.5",
    variantClassName[variant],
  ].join(" ");

  const content = (
    <>
      <span>
        <span className="block text-sm font-medium tracking-[0.08em]">
          {link.label}
        </span>

        {link.description ? (
          <span className="mt-1.5 block text-xs leading-5 tracking-[0.04em] opacity-70">
            {link.description}
          </span>
        ) : null}
      </span>

      <span
        aria-hidden="true"
        className="shrink-0 text-lg transition-transform group-hover:translate-x-1">
        →
      </span>
    </>
  );

  if (link.isExternal) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noreferrer"
        className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link href={link.href} className={className}>
      {content}
    </Link>
  );
}
