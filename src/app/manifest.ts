import type { MetadataRoute } from 'next';
import {
  CLUB_COLORS,
  CLUB_NAME,
  CLUB_SHORT_NAME,
  CLUB_TAGLINE,
} from '@/lib/club-contact';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: CLUB_NAME,
    short_name: CLUB_SHORT_NAME,
    description: CLUB_TAGLINE,
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: CLUB_COLORS.verdeProfundo,
    icons: [
      {
        src: '/favico.png',
        sizes: '500x500',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/favico.png',
        sizes: '500x500',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
