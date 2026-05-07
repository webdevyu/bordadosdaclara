import { storeProfile } from "../config/store-links";

type WhatsAppIconProps = {
  className?: string;
};

function WhatsAppIcon({ className }: WhatsAppIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg">
      <path
        d="M16.02 4C9.4 4 4.03 9.28 4.03 15.79c0 2.08.56 4.11 1.62 5.9L4 28l6.48-1.62A12.2 12.2 0 0 0 16.02 27.6C22.64 27.6 28 22.31 28 15.79S22.64 4 16.02 4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M12.38 10.03c-.27-.59-.55-.6-.8-.61h-.68c-.24 0-.62.09-.95.43-.32.35-1.25 1.2-1.25 2.94 0 1.73 1.28 3.4 1.46 3.64.18.23 2.48 3.9 6.12 5.3 3.03 1.17 3.65.94 4.3.88.66-.06 2.12-.85 2.42-1.67.3-.82.3-1.52.21-1.67-.09-.14-.33-.23-.68-.4-.36-.17-2.12-1.03-2.45-1.14-.33-.12-.57-.17-.8.17-.24.35-.92 1.14-1.13 1.37-.2.23-.41.26-.77.08-.36-.17-1.5-.54-2.86-1.73-1.06-.93-1.78-2.08-1.99-2.43-.21-.34-.02-.53.16-.7.16-.16.36-.4.54-.6.18-.2.24-.34.36-.57.12-.23.06-.43-.03-.6-.09-.17-.78-1.9-1.1-2.58Z"
        fill="currentColor"
      />
    </svg>
  );
}
export function ContactButton() {
  return (
    <div className="mt-8 text-center">
      <a
        href={storeProfile.numberHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar comigo pelo WhatsApp"
        className="inline-flex items-center gap-2 rounded-full bg-white/45 px-6 py-3 text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-green)] shadow-[0_12px_34px_rgba(74,93,78,0.1)] transition duration-300 hover:-translate-y-0.5 hover:bg-white/70 hover:shadow-[0_18px_46px_rgba(74,93,78,0.16)]">
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        Falar comigo
      </a>
    </div>
  );
}
