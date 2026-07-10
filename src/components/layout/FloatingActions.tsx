"use client";

import { whatsappLink } from "@/lib/constants";

export default function FloatingActions() {
  return (
    <a
      href={whatsappLink("Hi, I'd like to know more about your compliance services.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 sm:bottom-6 sm:right-6"
    >
      <svg viewBox="0 0 32 32" fill="currentColor" className="h-7 w-7">
        <path d="M16.02 3C9.4 3 4 8.4 4 15.02c0 2.24.62 4.33 1.7 6.13L4 29l8.06-1.66a11.98 11.98 0 0 0 3.96.67h.01C22.65 28 28 22.6 28 15.98 28 9.36 22.65 3 16.02 3zm0 22.03c-1.34 0-2.6-.36-3.7-1l-.27-.16-4.78.98.98-4.68-.17-.28a9.96 9.96 0 1 1 7.94 5.14zm5.7-7.44c-.31-.16-1.84-.9-2.12-1.01-.28-.1-.49-.16-.7.16-.2.31-.8 1.01-.98 1.22-.18.2-.36.23-.67.08-.31-.16-1.3-.48-2.47-1.53-.91-.81-1.53-1.82-1.71-2.13-.18-.31-.02-.48.14-.63.14-.14.31-.36.47-.55.16-.18.2-.31.31-.52.1-.2.05-.39-.02-.55-.08-.16-.7-1.68-.96-2.3-.25-.6-.51-.52-.7-.53h-.6c-.2 0-.55.08-.83.39-.28.31-1.09 1.07-1.09 2.6s1.12 3.02 1.27 3.23c.16.2 2.2 3.36 5.33 4.71.75.32 1.33.51 1.79.66.75.24 1.43.2 1.97.12.6-.09 1.84-.75 2.1-1.48.26-.72.26-1.34.18-1.48-.07-.14-.28-.22-.59-.38z" />
      </svg>
    </a>
  );
}
