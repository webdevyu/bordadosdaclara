import { orderGuidelines } from "../config/order-guidelines";

export function OrderGuidelines() {
  return (
    <section id="encomendas" className="mt-10">
      <div className="text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.42em] text-[var(--color-terracotta)]">
          encomendas
        </p>

        <h2 className="mt-4 text-2xl font-semibold tracking-[0.16em] text-[var(--color-green)]">
          Como funciona
        </h2>

        <p className="mx-auto mt-4 max-w-sm text-sm leading-7 tracking-[0.06em] text-[var(--color-green)]/70">
          Um passo a passo simples para transformar sua ideia em uma peça
          bordada à mão.
        </p>
      </div>

      <div className="mt-7 grid gap-4">
        {orderGuidelines.map((item, index) => (
          <article
            key={item.id}
            className="rounded-[2rem] bg-white/40 px-6 py-6 shadow-[var(--shadow-soft)] backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:bg-white/55 hover:shadow-[var(--shadow-soft-hover)]">
            <div className="flex items-start gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--color-terracotta)]/12 text-xs font-semibold tracking-[0.12em] text-[var(--color-terracotta)]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <h3 className="text-base font-semibold tracking-[0.16em] text-[var(--color-green)]">
                  {item.title}
                </h3>

                <div className="mt-3 space-y-3">
                  {item.description.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-sm leading-7 tracking-[0.045em] text-[var(--color-green)]/75">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {item.highlight ? (
                  <p className="mt-4 inline-flex rounded-full bg-[var(--color-terracotta)]/12 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-terracotta)] shadow-[0_8px_24px_rgba(200,122,92,0.12)]">
                    {item.highlight}
                  </p>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
