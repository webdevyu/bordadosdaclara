import { BrandHeader } from "./components/BrandHeader";
import { FeaturedCard } from "./components/FeaturedCard";
import { LinkButton } from "./components/LinkButton";
import { OrderGuidelines } from "./components/OrderGuidelines";
import { ContactButton } from "./components/ContactButton.tsx";
import { featuredLink, storeLinks, storeProfile } from "./config/store-links";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[var(--color-cotton)] px-5 py-8 text-[var(--color-green)]">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,#ffffff_0,var(--color-cotton)_48%,#eee7dc_100%)]" />

      <div className="pointer-events-none fixed -right-24 top-20 size-72 rounded-full bg-[var(--color-terracotta)]/10 blur-3xl" />
      <div className="pointer-events-none fixed -left-24 bottom-20 size-72 rounded-full bg-[var(--color-green)]/10 blur-3xl" />

      <section className="relative mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-xl flex-col justify-center">
        <BrandHeader />

        <div className="mt-10">
          <FeaturedCard link={featuredLink} />
        </div>

        <div className="mt-4 grid gap-3">
          {storeLinks.map((link) => (
            <LinkButton key={link.id} link={link} />
          ))}
        </div>

        <OrderGuidelines />

        <div className="mt-8">
          <ContactButton />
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
