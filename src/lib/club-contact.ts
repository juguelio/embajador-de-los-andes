/**
 * Identidad del club — ÚNICA fuente de verdad.
 *
 * Todo consumidor (footer, contacto, metadata, manifest, emails) lee de acá.
 * Cambiar de cliente = editar este archivo, no cuarenta componentes.
 *
 * REGLA: los datos de contacto en `null` significan PENDIENTE de confirmación
 * por el club. Nunca inventar teléfonos, emails ni redes, y nunca dejar los de
 * la marca anterior: cada superficie que los usa debe ocultarse si el valor es
 * null (ver footer.tsx y contact/page.tsx).
 */

export const CLUB_NAME = 'Embajador de los Andes';
export const CLUB_SHORT_NAME = 'Embajador';
export const CLUB_TAGLINE =
  'Fútbol infantil y juvenil en San Martín de los Andes';
export const CLUB_CITY = 'San Martín de los Andes';
export const CLUB_PROVINCE = 'Neuquén';
export const CLUB_COUNTRY = 'Argentina';
export const CLUB_FOUNDED_YEAR = 2012;

/** Paleta oficial (hex de marca; los tokens HSL viven en globals.css). */
export const CLUB_COLORS = {
  verdeProfundo: '#0A4A2A',
  amarillo: '#F3FB1A',
  rojo: '#F2203F',
  verdeEscudo: '#08CC62',
} as const;

/* ---------------------------------------------------------------------------
 * Contacto — PENDIENTE de confirmación por el club.
 * Dejar en null hasta que el club confirme los datos reales.
 * ------------------------------------------------------------------------- */

export const CLUB_CONTACT_EMAIL: string | null = null;
export const CLUB_TREASURY_EMAIL: string | null = null;
export const CLUB_WHATSAPP_NUMBER: string | null = null;
export const CLUB_WHATSAPP_DISPLAY: string | null = null;
export const CLUB_INSTAGRAM_HANDLE: string | null = null;
export const CLUB_INSTAGRAM_URL: string | null = null;
export const CLUB_YOUTUBE_URL: string | null = null;

export const CLUB_WHATSAPP_URL: string | null = CLUB_WHATSAPP_NUMBER
  ? `https://wa.me/${CLUB_WHATSAPP_NUMBER}`
  : null;

/** true si hay al menos un canal de contacto publicado. */
export const HAS_CONTACT_CHANNELS = Boolean(
  CLUB_CONTACT_EMAIL || CLUB_WHATSAPP_NUMBER
);
