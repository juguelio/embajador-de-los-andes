import './globals.css';
import type { ReactNode } from 'react';
import type { Viewport } from 'next';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import Providers from '@/components/providers';
import { isMercadoPagoTestingEnvironment } from '@/lib/mercadopago';
import {
  CLUB_COLORS,
  CLUB_NAME,
  CLUB_SHORT_NAME,
  CLUB_TAGLINE,
} from '@/lib/club-contact';

export const dynamic = 'force-dynamic';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: CLUB_COLORS.verdeProfundo,
};

export async function generateMetadata() {
  return {
    title: CLUB_NAME,
    description: CLUB_TAGLINE,
    manifest: '/manifest.webmanifest',
    applicationName: CLUB_NAME,
    appleWebApp: {
      capable: true,
      title: CLUB_SHORT_NAME,
      statusBarStyle: 'default',
    },
    icons: [
      { rel: 'icon', url: '/favico.png', type: 'image/png' },
      { rel: 'apple-touch-icon', url: '/favico.png', type: 'image/png' },
    ],
  };
}

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen text-foreground flex flex-col font-body">
        <Providers>
          {isMercadoPagoTestingEnvironment() ? (
            <div className="w-full bg-yellow-300 text-yellow-950 text-sm font-semibold text-center py-2 px-4">
              Mercado Pago en modo TESTING
            </div>
          ) : null}
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
