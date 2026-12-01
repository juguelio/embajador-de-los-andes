# Pendientes — Embajador de los Andes

Checklist único, ordenado por riesgo. Actualizar en el lugar, no crear archivos por día.

Estado de la base: fork de `p2pdevmedia/Embajador` rebrandeado a Embajador de los Andes.
Web (`src/`) compila, pasa tests y sirve en local. Clientes nativos sin rebrandear.

---

## 1. Dinero (riesgo alto)

- [ ] **`APP_BASE_URL` de producción**: hoy sólo existe en local. Mercado Pago construye URLs de retorno con este valor; sin el dominio real los retornos de pago quedan mal.
- [ ] **Credenciales de Mercado Pago**: el fork trae la integración armada (`MP_*`, `MERCADOPAGO_*`) pero **sin credenciales del club**. Verificar si el club va a cobrar por la app antes de conectar nada.
- [ ] **Alias/CBU y datos de tesorería**: los del producto anterior fueron removidos. `CLUB_TREASURY_EMAIL` está en `null`.
- [ ] **Cuota social**: confirmar si el club cobra cuota y con qué periodicidad antes de activar el módulo de contabilidad.

## 2. Legal (riesgo alto)

- [ ] **Responsable del tratamiento de datos**: la política de privacidad marca `[PENDIENTE DE CONFIRMACIÓN POR EL CLUB]` para razón social, CUIT y domicilio. No inventar.
- [ ] **Datos de menores**: el club necesita declarar el consentimiento de padres/tutores antes de cargar datos reales de jugadores.
- [ ] **Términos y condiciones**: no existen todavía.

## 3. Marca y contenido (riesgo medio)

- [x] ~~**`AGENTS.md` y `CLAUDE.md`**~~ **HECHO 2026-11-30:** reescritos para Embajador (el write fue autorizado en esta pasada). Referencia complementaria en `docs/00-contexto-agentes.md`.
- [x] ~~**Clientes nativos `iphone/` y `android/`**~~ **HECHO 2026-11-30:** rebrandeados. Package `com.embajadordelosandes.mobile` (main y test) con los directorios alineados, clases `EmbajadorApplication` / `EmbajadorNavGraph` / `EmbajadorFirebaseMessagingService` / `EmbajadorSmokeTest`, y `iphone/EmbajadorMobile` (xcodeproj, esquema, entitlements, entrypoint). Ícono adaptativo Android con el escudo real y `launcher_background` en `#0A4A2A`. **No verificado:** no se compiló Android (falta SDK/Gradle) ni iOS (falta firma); el rebrand nativo está hecho pero sin build de comprobación.
- [x] ~~`src/lib/sport-icons.ts`~~ **CORREGIDO 2026-11-30:** el club tiene **escalada además de fútbol**, así que el ícono de escalada es legítimo, no un remanente del producto anterior. Queda por definir cuáles de los otros íconos (kayak, montañismo, senderismo, campamento, huerta, circo) corresponden a la oferta real.
- [ ] **Categorías y ligas**: el club tiene 10ma, 9na, 8va (pre décima), 7ma (sub 13), 6ta (sub 15), 5ta (sub 15), repartidas entre **LIFUSMA** y **LIFUNE**. Ver `01-Club/Categorias-y-Ligas.md` en el vault. Sin confirmar: 6ta y 5ta figuran ambas como sub 15 (contradictorio), y falta el rango de edad de 10ma y 9na. No modelar en el schema hasta resolverlo.
- [ ] **Contacto oficial**: `CLUB_CONTACT_EMAIL`, `CLUB_WHATSAPP_*`, `CLUB_INSTAGRAM_*`, `CLUB_YOUTUBE_URL` en `null`. El footer y la página de contacto se ocultan solos; el formulario de contacto muestra "canal en preparación" en lugar de un `mailto:` vacío.
- [ ] **Dominio público**: sin definir. `robots.txt` y `sitemap.xml` sin configurar para producción.

## 4. Infraestructura heredada

- [ ] **La historia de migraciones de Prisma no reproduce desde cero**: `prisma migrate deploy` falla en `20240821000000_add_activity` con `type "Role" already exists` porque `0_init` ya lo crea. La base local se armó con `prisma db push`. Antes de crear una base nueva (staging/producción) hay que reparar el baseline, o el deploy se cae.
- [ ] **`yaml` faltaba en `package.json`**: `scripts/validate-agent-gate.mjs` lo importaba y el gate nunca pasó. Se agregó como devDependency (6/6 tests verdes).
- [ ] **PushAlert**: se quitó el script de notificaciones push del producto anterior (`cdn.pushalert.co`, cuenta ajena). Si el club quiere push, hay que crear cuenta propia.
- [ ] **`PINATA_JWT` / `BLOB_READ_WRITE_TOKEN`**: variables heredadas para IPFS y archivos privados. Revisar si se usan antes de configurarlas.

## 5. Producto

- [ ] **Contenido del home**: el copy institucional se reescribió con datos verificados (fútbol formativo, COTESMA, sin ranking público). Falta contenido real del club: historia, categorías, staff, calendario.
- [ ] **Módulo de arqueros / Escuela de Arqueros (Nacho Kovacs)**: existe en la app PWA anterior (`~/Dev/futbol_embajador`), no en este repo. Decidir si se porta.
- [ ] **Batería de tests físicos T0/T1/T2 y wellness**: también viven en la PWA anterior; no portadas.

---

## Cómo se verificó esta base

```bash
pnpm install          # 9.7s
pnpm test             # 52 suites / 192 tests OK (después de agregar yaml)
pnpm build            # compila, 100+ rutas
pnpm dev              # http://localhost:3100  (puerto fijado en package.json)
```

Postgres local aislado: `~/.hermes/cache/scratch/embajador-pg`, puerto 55432,
base `embajador`, esquema aplicado con `prisma db push`.

Barrido de marca sobre el DOM renderizado (8 rutas públicas): 0 ocurrencias de
`embajador`, 0 de `montaña`, `Embajador` presente en todas.
