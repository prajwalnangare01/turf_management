import React from 'react';

export interface FloatingWhatsAppButtonProps {
  venueName?: string;
  contactPhone?: string;
  hasActiveHold?: boolean;
}

const normalizeWhatsAppNumber = (rawPhone?: string): string => {
  const digits = (rawPhone || '9579158374').replace(/\D/g, '');
  if (!digits) return '919579158374';
  if (digits.length === 10) return `91${digits}`;
  if (digits.startsWith('0') && digits.length === 11) return `91${digits.slice(1)}`;
  return digits;
};

export const FloatingWhatsAppButton: React.FC<FloatingWhatsAppButtonProps> = ({
  contactPhone,
  hasActiveHold = false
}) => {
  const normalizedPhone = normalizeWhatsAppNumber(contactPhone);
  const message = 'Hi I want to book';
  const whatsappUrl = `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;

  return (
    <div
      className={`fixed right-4 sm:right-6 z-40 flex items-center gap-2.5 transition-all duration-300 ${
        hasActiveHold ? 'bottom-24 sm:bottom-24' : 'bottom-5 sm:bottom-6'
      }`}
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book on WhatsApp"
        title="Book via WhatsApp"
        className="group relative flex items-center justify-center w-[52px] h-[52px] sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-lg shadow-[#25D366]/35 hover:shadow-xl hover:shadow-[#25D366]/45 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
      >
        {/* Subtle attention ring */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] opacity-25 animate-ping pointer-events-none"
        />

        {/* Desktop hover/focus label */}
        <span className="hidden sm:inline-flex items-center whitespace-nowrap absolute right-full mr-3 px-3 py-1.5 rounded-full bg-slate-900 text-white text-xs font-headline font-bold shadow-md opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200 pointer-events-none">
          Book on WhatsApp
        </span>

        {/* Official WhatsApp Glyph SVG */}
        <svg
          viewBox="0 0 32 32"
          className="w-7 h-7 fill-current relative z-10"
          aria-hidden="true"
        >
          <path d="M16.002 3.2c-7.068 0-12.8 5.731-12.8 12.8 0 2.256.588 4.458 1.705 6.4L3.1 28.8l6.557-1.72a12.74 12.74 0 0 0 6.345 1.685h.005c7.067 0 12.798-5.732 12.798-12.8 0-3.418-1.331-6.632-3.748-9.05A12.716 12.716 0 0 0 16.002 3.2zm0 23.404h-.004a10.6 10.6 0 0 1-5.405-1.48l-.388-.23-3.892 1.021 1.039-3.794-.253-.402a10.562 10.562 0 0 1-1.621-5.643c0-5.856 4.765-10.62 10.625-10.62 2.836 0 5.502 1.105 7.507 3.112a10.556 10.556 0 0 1 3.108 7.51c0 5.857-4.765 10.626-10.616 10.626zm5.826-7.954c-.32-.16-1.89-.933-2.182-1.04-.293-.106-.506-.16-.72.16-.213.32-.826 1.04-1.012 1.253-.187.213-.373.24-.693.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.895-1.778-2.215-.187-.32-.02-.493.14-.652.144-.144.32-.373.48-.56.16-.187.213-.32.32-.533.106-.213.053-.4-.027-.56-.08-.16-.72-1.733-.986-2.373-.26-.624-.524-.54-.72-.55l-.613-.01c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.666 0 1.573 1.146 3.093 1.306 3.306.16.213 2.256 3.445 5.465 4.83.763.33 1.36.526 1.825.674.767.244 1.464.21 2.016.127.615-.092 1.89-.773 2.156-1.52.266-.746.266-1.386.186-1.52-.08-.133-.293-.213-.613-.373z" />
        </svg>
      </a>
    </div>
  );
};
