import Image from "next/image";
import type { CatalogItem } from "../config/catalog-items";
import { catalogCategoryLabel } from "../config/catalog-items";
import { storeProfile } from "../config/store-links";

type CatalogCardProps = {
  item: CatalogItem;
};

const createnumberHref = (message: string) => {
  const phone = storeProfile.numberHref.split("?")[0];

  return `${phone}?text=${encodeURIComponent(message)}`;
};

export function CatalogCard({ item }: CatalogCardProps) {
  return (
    <article className="group overflow-hidden rounded-[2rem] bg-white/45 shadow-[var(--shadow-soft)] backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:bg-white/60 hover:shadow-[var(--shadow-soft-hover)]">
      <div className="relative aspect-[4/5] overflow-hidden bg-[var(--color-cotton)]">
        <Image
          src={item.imageSrc}
          alt={item.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 420px"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />

        <div className="absolute left-4 top-4 rounded-full bg-[var(--color-cotton)]/90 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-terracotta)] shadow-[0_8px_24px_rgba(74,93,78,0.10)]">
          {catalogCategoryLabel[item.category]}
        </div>
      </div>

      <div className="p-6">
        <h2 className="text-lg font-medium leading-7 tracking-[0.06em] text-[var(--color-green)]">
          {item.title}
        </h2>

        <p className="mt-3 text-sm leading-7 tracking-[0.035em] text-[var(--color-green)]/72">
          {item.description}
        </p>

        <a
          href={createnumberHref(item.whatsappMessage)}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex rounded-full bg-[var(--color-terracotta)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-cotton)] shadow-[0_10px_26px_rgba(200,122,92,0.18)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(200,122,92,0.24)]">
          Quero algo nesse estilo
        </a>
      </div>
    </article>
  );
}
