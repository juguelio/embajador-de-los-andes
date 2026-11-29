import ContactForm from './contact-form';
import {
  CLUB_CITY,
  CLUB_CONTACT_EMAIL,
  CLUB_COUNTRY,
  CLUB_INSTAGRAM_HANDLE,
  CLUB_INSTAGRAM_URL,
  CLUB_NAME,
  CLUB_PROVINCE,
  CLUB_TREASURY_EMAIL,
  CLUB_WHATSAPP_DISPLAY,
  CLUB_WHATSAPP_URL,
} from '@/lib/club-contact';

export default function ContactPage() {
  const hasChannels = Boolean(
    CLUB_WHATSAPP_URL ||
    CLUB_CONTACT_EMAIL ||
    CLUB_INSTAGRAM_URL ||
    CLUB_TREASURY_EMAIL
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
        {/* Columna izquierda — info */}
        <div className="space-y-6">
          <div>
            <span className="text-xs text-muted-foreground uppercase tracking-widest font-body">
              Contacto
            </span>
            <h1 className="font-heading text-4xl font-semibold mt-1">
              Hablemos
            </h1>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed font-body">
              ¿Tenés alguna consulta sobre {CLUB_NAME}, las categorías o querés
              sumarte al club? Escribinos.
            </p>
          </div>

          <ul className="space-y-4 text-sm font-body">
            {CLUB_WHATSAPP_URL ? (
              <li className="flex items-start gap-3">
                <span className="text-base mt-0.5">☎</span>
                <div>
                  <p className="font-medium">WhatsApp</p>
                  <a
                    href={CLUB_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link hover:text-link/80 underline underline-offset-4"
                  >
                    {CLUB_WHATSAPP_DISPLAY}
                  </a>
                </div>
              </li>
            ) : null}

            <li className="flex items-start gap-3">
              <span className="text-base mt-0.5">📍</span>
              <div>
                <p className="font-medium">Ubicación</p>
                <p className="text-muted-foreground">
                  {CLUB_CITY}, {CLUB_PROVINCE}, {CLUB_COUNTRY}
                </p>
              </div>
            </li>

            {CLUB_INSTAGRAM_URL ? (
              <li className="flex items-start gap-3">
                <span className="text-base mt-0.5">📸</span>
                <div>
                  <p className="font-medium">Instagram</p>
                  <a
                    href={CLUB_INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link hover:text-link/80 underline underline-offset-4"
                  >
                    {CLUB_INSTAGRAM_HANDLE}
                  </a>
                </div>
              </li>
            ) : null}

            {CLUB_CONTACT_EMAIL ? (
              <li className="flex items-start gap-3">
                <span className="text-base mt-0.5">✉️</span>
                <div>
                  <p className="font-medium">Email general</p>
                  <a
                    href={`mailto:${CLUB_CONTACT_EMAIL}`}
                    className="text-link hover:text-link/80 underline underline-offset-4"
                  >
                    {CLUB_CONTACT_EMAIL}
                  </a>
                </div>
              </li>
            ) : null}

            {CLUB_TREASURY_EMAIL ? (
              <li className="flex items-start gap-3">
                <span className="text-base mt-0.5">💰</span>
                <div>
                  <p className="font-medium">Tesorería</p>
                  <a
                    href={`mailto:${CLUB_TREASURY_EMAIL}`}
                    className="text-link hover:text-link/80 underline underline-offset-4"
                  >
                    {CLUB_TREASURY_EMAIL}
                  </a>
                </div>
              </li>
            ) : null}
          </ul>

          {!hasChannels ? (
            <div className="rounded-xl border border-border bg-muted/40 p-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground font-body">
                Pendiente
              </p>
              <p className="mt-2 text-sm text-muted-foreground font-body">
                Los canales oficiales del club (WhatsApp, email, redes) todavía
                no están confirmados. Se publican acá cuando el club los defina.
              </p>
            </div>
          ) : null}

          {/* Mapa embebido */}
          <div className="rounded-xl overflow-hidden border border-border h-52">
            <iframe
              title={`${CLUB_CITY} — ${CLUB_NAME}`}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d47685.15!2d-71.3586!3d-40.1569!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9610be21a87b3b29%3A0x3f3d5fc3f3da0c0!2sSan%20Mart%C3%ADn%20de%20los%20Andes%2C%20Neuqu%C3%A9n!5e0!3m2!1ses!2sar!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Columna derecha — formulario */}
        <div
          className="rounded-2xl p-6 sm:p-8"
          style={{ background: '#F5F0E8' }}
        >
          <h2 className="font-heading text-2xl font-semibold mb-6">
            Envianos un mensaje
          </h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
