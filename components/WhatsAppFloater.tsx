import { getWhatsAppUrl } from '@/lib/contact';

export default function WhatsAppFloater() {
  const message = 'Hello Fund Care, I would like to know more about your services.';
  const href = getWhatsAppUrl(message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Fund Care on WhatsApp"
      title="Chat with Fund Care on WhatsApp"
      className="fixed bottom-5 right-5 z-[150] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_28px_rgba(0,0,0,.24)] transition-transform duration-200 hover:scale-105 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7 fill-current" aria-hidden="true">
        <path d="M19.11 17.21c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.13-.42-2.15-1.33-.79-.7-1.33-1.57-1.49-1.84-.16-.27-.02-.42.12-.56.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.96.93-.96 2.26s.98 2.62 1.12 2.8c.14.18 1.93 2.95 4.68 4.14.65.28 1.16.45 1.56.57.66.21 1.26.18 1.73.11.53-.08 1.6-.65 1.83-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.32Z" />
        <path d="M16.03 3C8.85 3 3.01 8.83 3.01 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.96 12.96 0 0 0 16.03 29C23.2 29 29.04 23.17 29.04 16S23.2 3 16.03 3Zm0 23.82c-2.02 0-4-.54-5.74-1.57l-.41-.24-3.96 1.04 1.06-3.86-.27-.42A10.75 10.75 0 0 1 5.2 16c0-5.97 4.86-10.82 10.83-10.82S26.86 10.03 26.86 16s-4.86 10.82-10.83 10.82Z" />
      </svg>
    </a>
  );
}
