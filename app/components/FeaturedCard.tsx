import Link from "next/link";
import type { StoreLink } from "../config/store-links";

type FeaturedCardProps = {
  link: StoreLink;
};

export function FeaturedCard({ link }: FeaturedCardProps) {
  const className =
    "group relative block overflow-hidden rounded-[2rem] bg-[var(--color-terracotta)] px-7 py-6 text-[var(--color-cotton)] shadow-[0_18px_55px_rgba(200,122,92,0.28)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(200,122,92,0.34)]";

  const content = (
    <>
      <div className="pointer-events-none absolute -right-12 -top-12 size-32 rounded-full bg-white/12 blur-2xl" />

      <div className="relative flex items-center justify-between gap-5">
        <div>
          <p className="inline-flex rounded-full bg-[var(--color-cotton)]/16 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em]">
            encomenda personalizada
          </p>

          <h2 className="mt-4 text-xl font-semibold leading-7 tracking-[0.04em]">
            {link.label}
          </h2>

          {link.description ? (
            <p className="mt-2 text-sm leading-6 tracking-[0.03em] opacity-90">
              {link.description}
            </p>
          ) : null}
        </div>

        <span
          aria-hidden="true"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--color-cotton)] text-xl text-[var(--color-terracotta)] shadow-[0_10px_24px_rgba(74,93,78,0.14)] transition group-hover:translate-x-1">
          →
        </span>
      </div>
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
