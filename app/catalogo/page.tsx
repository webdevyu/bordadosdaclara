import Link from "next/link";
import { CatalogCard } from "../components/CatalogCard";
import { catalogItems } from "../config/catalog-items";
import { storeProfile } from "../config/store-links";

export const metadata = {
  title: "Catálogo | Bordados da Clara",
  description:
    "Mostruário de bordados personalizados da Bordados da Clara. Peças artesanais para inspiração e encomenda.",
};

export default function CatalogPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[var(--color-cotton)] px-5 py-8 text-[var(--color-green)]">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,#ffffff_0,var(--color-cotton)_48%,#eee7dc_100%)]" />
      <div className="pointer-events-none fixed -right-24 top-20 size-72 rounded-full bg-[var(--color-terracotta)]/10 blur-3xl" />
      <div className="pointer-events-none fixed -left-24 bottom-20 size-72 rounded-full bg-[var(--color-green)]/10 blur-3xl" />

      <section className="relative mx-auto w-full max-w-5xl">
        <header className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 rounded-full bg-[var(--color-green)]/10 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-green)] shadow-[0_10px_30px_rgba(74,93,78,0.10)] ring-1 ring-[var(--color-green)]/12 transition duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-green)]/16 hover:ring-[var(--color-green)]/18">
            ← Voltar
          </Link>
          <p className="mb-8 text-[13px] font-medium tracking-[0.42em] text-[var(--color-green)]/85">
            {storeProfile.handle}
          </p>

          <p className="text-xs font-medium uppercase tracking-[0.5em] text-[var(--color-terracotta)]">
            mostruário
          </p>

          <h1 className="mt-5 text-center text-[1.55rem] font-medium leading-9 tracking-[0.04em] text-[var(--color-green)]">
            Catálogo de bordados
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 tracking-[0.08em] text-[var(--color-green)]/75">
            Uma seleção de bordados já produzidos para inspirar sua encomenda.
            Cada peça é feita manualmente e pode ser adaptada a partir da sua
            foto, história, ocasião ou ideia.
          </p>

          <p className="mt-5 text-xs font-medium uppercase tracking-[0.24em] text-[var(--color-green)]/55">
            mostruário sem valores fixos · orçamento personalizado
          </p>
        </header>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {catalogItems.map((item) => (
            <CatalogCard key={item.id} item={item} />
          ))}
        </div>

        <footer className="mt-10 text-center text-[11px] leading-6 tracking-[0.14em] text-[var(--color-green)]/55">
          <p>{storeProfile.handle}</p>
          <p className="mt-2">© 2026 {storeProfile.name}</p>

          <p className="mt-4 inline-flex items-center justify-center gap-1.5 text-[10px] tracking-[0.12em] text-[var(--color-green)]/45">
            <span>desenvolvido por</span>

            <a
              href="https://www.linkedin.com/in/yullie/"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[var(--color-green)]/65 underline-offset-4 transition hover:text-[var(--color-terracotta)] hover:underline">
              yu
            </a>
          </p>
        </footer>
      </section>
    </main>
  );
}
