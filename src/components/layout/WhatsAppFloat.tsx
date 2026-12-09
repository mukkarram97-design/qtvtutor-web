import { site } from "@/lib/site";
export default function WhatsAppFloat() {
  return (
    <a href={site.whatsapp} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp"
      className="float-ui fixed bottom-[96px] right-[26px] z-50 grid h-12 w-12 max-sm:bottom-[84px] max-sm:right-4 place-items-center rounded-[14px] bg-[#25D366] text-white shadow-lg transition hover:scale-105">
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 2.4.9 2.9.8 3.4.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2z"/></svg>
    </a>
  );
}
