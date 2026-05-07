import Image from "next/image";
import { storeProfile } from "../config/store-links";

export function BrandHeader() {
  return (
    <header className="flex flex-col items-center text-center">
      <p className="mb-8 text-[13px] font-medium tracking-[0.42em] text-[var(--color-green)]/85">
        {storeProfile.handle}
      </p>

      <div className="relative mb-10 h-44 w-44 overflow-hidden rounded-[2.5rem] bg-[var(--color-cotton)] shadow-[0_1px_2px_rgba(74,93,78,0.05),0_18px_50px_rgba(74,93,78,0.12)]">
        <Image
          src="/brand/icon.png"
          alt="Ícone de folha de carnaúba"
          fill
          priority
          sizes="176px"
          className="object-contain"
        />
      </div>

      <p className="text-xs font-medium uppercase tracking-[0.5em] text-[var(--color-terracotta)]">
        {storeProfile.headline}
      </p>

      <h1 className="mt-5 text-center text-[1.55rem] font-medium leading-9 tracking-[0.04em] text-[var(--color-green)]">
        Bordados da Clara
      </h1>

      <p className="mt-6 max-w-sm text-balance text-sm leading-7 tracking-[0.08em] text-[var(--color-green)]/75">
        {storeProfile.description}
      </p>
    </header>
  );
}
