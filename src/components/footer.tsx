'use client';

import Link from 'next/link';
import {
  CLUB_CITY,
  CLUB_COLORS,
  CLUB_COUNTRY,
  CLUB_INSTAGRAM_HANDLE,
  CLUB_INSTAGRAM_URL,
  CLUB_NAME,
  CLUB_PROVINCE,
  CLUB_WHATSAPP_DISPLAY,
  CLUB_WHATSAPP_URL,
  CLUB_YOUTUBE_URL,
} from '@/lib/club-contact';

export default function Footer() {
  return (
    <footer
      className="text-white"
      style={{ background: CLUB_COLORS.verdeProfundo }}
    >
      {/* Barra tricolor del club: verde | amarillo | rojo */}
      <div className="flex h-1.5 w-full" aria-hidden="true">
        <span
          className="flex-1"
          style={{ background: CLUB_COLORS.verdeEscudo }}
        />
        <span className="flex-1" style={{ background: CLUB_COLORS.amarillo }} />
        <span className="flex-1" style={{ background: CLUB_COLORS.rojo }} />
      </div>

      <div className="px-4 py-8">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-col items-center gap-8 text-center">
            <p className="text-lg font-semibold">{CLUB_NAME}</p>

            {/* Links */}
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <Link
                href="/"
                className="opacity-80 hover:opacity-100 transition-opacity"
              >
                Inicio
              </Link>
              <Link
                href="/contact"
                className="opacity-80 hover:opacity-100 transition-opacity"
              >
                Contacto
              </Link>
              <Link
                href="/faq"
                className="opacity-80 hover:opacity-100 transition-opacity"
              >
                Preguntas Frecuentes
              </Link>
            </div>

            {/* Canales directos — sólo se muestran si el club los confirmó */}
            {CLUB_WHATSAPP_URL || CLUB_INSTAGRAM_URL || CLUB_YOUTUBE_URL ? (
              <div className="flex flex-wrap justify-center gap-6">
                {CLUB_WHATSAPP_URL ? (
                  <a
                    href={CLUB_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 opacity-80 transition-opacity hover:opacity-100 text-sm"
                    aria-label="WhatsApp"
                  >
                    <span className="text-sm">
                      WhatsApp {CLUB_WHATSAPP_DISPLAY}
                    </span>
                  </a>
                ) : null}
                {CLUB_INSTAGRAM_URL ? (
                  <a
                    href={CLUB_INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 opacity-80 transition-opacity hover:opacity-100"
                    aria-label="Instagram"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4.1" />
                      <circle
                        cx="17.2"
                        cy="6.8"
                        r="1"
                        fill="currentColor"
                        stroke="none"
                      />
                    </svg>
                    <span className="text-sm">{CLUB_INSTAGRAM_HANDLE}</span>
                  </a>
                ) : null}
                {CLUB_YOUTUBE_URL ? (
                  <a
                    href={CLUB_YOUTUBE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 opacity-80 transition-opacity hover:opacity-100"
                    aria-label="YouTube"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="currentColor"
                    >
                      <path d="M21.8 8.2c-.2-.8-.8-1.4-1.6-1.6C18.6 6.2 12 6.2 12 6.2s-6.6 0-8.2.4c-.8.2-1.4.8-1.6 1.6-.4 1.6-.4 3.9-.4 3.9s0 2.3.4 3.9c.2.8.8 1.4 1.6 1.6 1.6.4 8.2.4 8.2.4s6.6 0 8.2-.4c.8-.2 1.4-.8 1.6-1.6.4-1.6.4-3.9.4-3.9s0-2.3-.4-3.9ZM10.1 15.1v-6l5.2 3-5.2 3Z" />
                    </svg>
                    <span className="text-sm">YouTube</span>
                  </a>
                ) : null}
              </div>
            ) : null}

            <p className="text-sm opacity-60">
              {CLUB_CITY}, {CLUB_PROVINCE}, {CLUB_COUNTRY} 🇦🇷
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
