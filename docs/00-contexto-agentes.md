# Contexto para agentes — Embajador de los Andes

Este archivo replica el contenido que corresponde a `AGENTS.md` / `CLAUDE.md`.
Esos dos archivos son de instrucciones protegidas y **todavía contienen el texto y
la marca del producto anterior (Embajador)**; quedan pendientes de aprobación humana
para reemplazarlos. Mientras tanto, este documento es la referencia vigente.

Antes de empezar cualquier tarea, leer:

1. `PROJECT_CONTEXT.md`
2. `ROUTE_MAP.md`
3. `.agent-registry.yaml`

## Comportamiento base

1. Entender el pedido.
2. Clasificar tipo y complejidad de la tarea.
3. Ubicar rutas relevantes con `ROUTE_MAP.md`.
4. Decidir qué agentes hacen falta.
5. Pedir aportes focalizados; si ningún agente extra sirve, resolver local.
6. Comparar resultados cuando existan.
7. Integrar la solución.
8. Actualizar la documentación para agentes de todo lo nuevo o cambiado.
9. Correr tests y chequeos finales, incluido Prettier y un build de producción.
10. Hacer una revisión corta antes de cerrar.

## Regla de identidad de marca

Este producto pertenece a **Club Embajador de los Andes** (fútbol infantil y
juvenil, San Martín de los Andes, Neuquén).

- La única fuente de verdad de nombre, contacto, ciudad y paleta es
  `src/lib/club-contact.ts`. Nunca hardcodear una cadena de marca, teléfono,
  email o red social en un componente: importar desde ahí.
- Los valores de contacto (`CLUB_CONTACT_EMAIL`, `CLUB_WHATSAPP_*`,
  `CLUB_INSTAGRAM_*`, `CLUB_YOUTUBE_URL`, `CLUB_TREASURY_EMAIL`) pueden ser
  `null` = **PENDIENTE de confirmación por el club**. Los consumidores deben
  renderizar de forma condicional; nunca imprimir teléfono, email o alias
  bancario de relleno, y nunca reintroducir los datos del dueño anterior.
- La paleta vive en `src/app/globals.css` como tokens HSL: verde profundo
  `#0A4A2A` (primary, 10.37:1 sobre blanco), rojo `#F2203F` (link/destructive,
  4.16:1), verde escudo `#08CC62` (2.14:1) y amarillo `#F3FB1A` (1.13:1).
  Los dos últimos son **solo decorativos**: nunca color de texto ni fondo de texto.
- El principio del club es **superación personal, sin ranking público**.
  Cualquier función que compare jugadores entre sí de forma pública queda fuera
  de alcance.
- Los datos médicos y los datos de menores son confidenciales: solo cuerpo técnico.

## Regla de sincronización de documentación

Toda funcionalidad, ruta, endpoint, flujo de roles, modelo de datos, capacidad
móvil, variable de entorno o cambio de comportamiento importante debe actualizar
la documentación para agentes en la misma tarea.

Como mínimo revisar:

- `PROJECT_CONTEXT.md`: alcance del producto, stack, roles, modelos, reglas de acceso y pagos.
- `ROUTE_MAP.md`: rutas frontend, rutas API, guards, archivos compartidos, entrypoints nativos.
- `.agent-registry.yaml`: agentes y reglas de activación.
- `iphone/README.md`, `android/README.md`, `android/API_CONTRACT.md` si cambia lo nativo.
- `README.md` si cambian setup, comandos, deploy o variables de entorno.

## Regla de verificación final

Antes de cerrar cualquier tarea:

```bash
pnpm test
pnpm build
```

Si un chequeo no puede correr por falta de secretos, servicios o credenciales,
reportar el comando exacto y el motivo. No saltear Prettier ni el build en silencio.

## Clientes nativos (marca pendiente)

`iphone/` y `android/` fueron heredados del producto anterior y **todavía llevan
su marca** (bundle identifiers, package names, labels, assets). No están
rebrandeados. No tratarlos como autoridad de identidad de Embajador. Antes de
invertir trabajo ahí, preguntar al dueño si se rebrandean o se eliminan.

## Backend móvil

- Los clientes nativos usan las rutas `/api/mobile/*` con auth por bearer token.
- No llamar rutas de cookie de NextAuth desde código nativo.
- Si cambia el comportamiento móvil, mantener `ROUTE_MAP.md` y el contrato API en sincronía.

## Requisito de revisión

No cerrar una tarea no trivial sin un paso de revisión.

## Formato de respuesta final

- qué cambió
- archivos tocados
- tests o verificación corridos
- riesgos sin resolver
