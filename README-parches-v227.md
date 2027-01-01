# Serie v0.1.227 — parches del linaje Merkle

Etiqueta upstream: **v0.1.227** (`a6c3172557`, 2026-12-29 18:40:02 UTC), con la **v0.1.226** (`90645468b4`, 2026-12-29 11:06:54 UTC) incluida.
Rama propia: **`merkle/v227-cos`** en `pepeneif/OMB-Propio-Merkle`.
Árbol en el VPS: `/home/pepeneif/m227`.

## Rango 225 → 227 (upstream)

- **237 commits**, **727 archivos**, **+31,675 / −3,600** líneas.
  - 225 → 226: 224 commits, 683 archivos, +30,115 / −3,190.
  - 226 → 227: 13 commits, 66 archivos, +1,586 / −436.
- La **226** suma: Team Cloud (compartir, departamentos y salir de un equipo); lienzo de automatizaciones (solo lectura, tras ajuste); páginas que el bot crea dentro de la respuesta (dimensionadas en el navegador); fila de «cambio de contexto» al cambiar el modelo del hilo; gestión del acceso a bots desde cada servidor MCP; marcar todo como leído en una sola petición; islas de aviso en iPhone; reconexión de Slack más rápida; descarga e instalación de skills por lotes; límite a las imágenes del compositor; y endurecimiento de seguridad (OTP, hosts privados, historiales fuera del proyecto).
- La **227** suma: cinco arreglos de revisión de Team Cloud; **vista previa del escritorio VPS en un solo viaje** (antes tres llamadas `docker exec`); bots Claude sin esperar 30 s por un servidor de herramientas inalcanzable; rechazo de llamadas al computador enviadas en un turno anterior; motor de IA de un chat con Local VM conservado entre mensajes; ventana del escritorio usable si un equipo tarda en abrirse; arreglos de Windows y de pruebas.
- **Nada de esto requiere acción en nuestro Docker.**
- Formato de datos: **escribe 2 / lee 3** (igual que la 225). Volver a la 225-r3 es solo cambio de imagen.

## Imagen y commit

| Revisión | Imagen | ID | Commit | Contenido |
|---|---|---|---|---|
| r1 | `openmausbot:v0.1.227-cos-r1` | `e20451ef4507` | `6083224aae` | Merge de `v0.1.227` (con la 226) sobre `merkle/v225-cos` (`8d271f2f0c`): **164 archivos, +3,946/−607** contra el tag; **3 conflictos** resueltos (`file-size-ratchet.test.ts`, `ChatHeadPill.tsx`, `ChatView.tsx`) y un auto-merge en `Composer.tsx`. Conserva todo el linaje propio y suma `stacked` (pastilla apilada en teléfono para chats del Chief), `ResultSuggestion` (sugerencia de Cloud en resultados de automatización) y `followUpDefault = "queue"` del Chief. Commit extra `6083224aae` ajusta la prueba propia de vista previa diferida al nuevo script de un solo viaje. |
| r2 | `openmausbot:v0.1.227-cos-r2` | `f9b3a3e674ed` | `1811617793` | **Routine updates, Tool activity y Open run history en el menú «Sidebar view»** (desplegado y compactado). Recupera las tres funciones de `ChatActivityControls` que se habían quitado de la cabecera: los dos interruptores filtran el chat en vivo (preferencia en `localStorage` compartida con `ChatView` mediante el evento `omb-chat-activity-change`) y `Open run history` abre Run logs del bot abierto (o el global si no hay chat). **5 archivos, +122/−5**; añade `SidebarViewMenu.activity.dom.test.ts` y amplía `ChatActivity.dom.test.ts`. |
| r3 | `openmausbot:v0.1.227-cos-r3` | `91ee1b918403` | `31ee897ce6` | **Palomita visible y tooltip de ayuda** en los interruptores Routine updates y Tool activity del menú Sidebar view (el estado cambiaba pero no se dibujaba marca; ahora llevan `trailing` con `Check` y `title` con `showInChatHelp` / `showToolsHelp`). **2 archivos, +5/−2**; amplía la prueba de la palomita. |

Notas de despliegue: r1 construida de 2027-01-01 11:00:21 a 11:02:57 UTC y cortada en alfa el **2027-01-01 11:03:23 UTC** (`RESULTADO=OK`). r2 construida de 16:18:21 a 16:20:04 UTC y cortada el **2027-01-01 16:20:20 UTC** (`RESULTADO=OK`). r3 construida de 16:46:38 a 16:48:19 UTC y cortada el **2027-01-01 16:48:37 UTC** (`RESULTADO=OK`). Los tres cortes se lanzaron desde el host con `/home/pepeneif/mgr-guards/bin/cortar-alfa.sh` como unidad transitoria de systemd; en los tres: healthy, 0 reinicios, versión `0.1.227`, doctor 12, `problems: []`, formato 2.

## Conflictos y decisión

Ningún parche propio se quitó. Los 3 conflictos de r1 se resolvieron conservando nuestro comportamiento:
- **`file-size-ratchet.test.ts`**: se actualizaron los límites reales de los archivos que encogieron (`server/index.ts` 14,299, `server/store.ts` 2,206, `server/vps-computer.ts` 1,361); `Composer.tsx` se compactó a una línea para quedar en 1,038.
- **`ChatHeadPill.tsx`**: unión de props, `pickerBeside` (nuestro) + `stacked` (nuevo de upstream).
- **`ChatView.tsx`**: se conservaron nuestros parches y remociones; se añadieron `stacked`, la clase `has-[[data-chathead-stacked]]:items-start` y el import `ResultSuggestion`.

Chocan con parches nuestros y **se mantuvieron quitados** como antes:
- **`ChatActivityControls` en la cabecera** (parche 024): no regresa a la cabecera; ganamos la cabecera limpia que pediste. En **r2** sus tres funciones viven en el menú **Sidebar view** (Routine updates, Tool activity y Open run history), así que no se pierde la funcionalidad.
- **`chiefOfStaffBadge` / A17**: perdemos el badge visible del Chief en la cabecera; ganamos la pastilla propia sin esa marca.
- **`NewThreadHeaderButton`** (v220-r3): perdemos el botón «+» de nuevo hilo en la cabecera; ganamos la cabecera sin ese botón (el nuevo hilo sigue disponible en la pastilla de hilos).

## Parches

| Archivo | Bytes | md5 | Aplica sobre |
|---|---:|---|---|
| `v227-r1-port-completo.patch` | 781,449 | `e60ef4d7bacfb1c0f9240840ca5528cb` | `v0.1.227` (limpio, `git apply --check`) |
| `v227-r2-menu-sidebar-view-actividad.patch` | 13,711 | `ceae781232601fff8e47b05e880cfb69` | r1 (`c4bfc8fbee`; limpio, `git apply --check`) |
| `v227-r3-palomita-interruptores.patch` | 3,403 | `ce8b5bb6486086e74f41af16fb572a44` | r2 (`1811617793`; limpio, `git apply --check`) |

## Reconstrucción

Desde el tag, aplicar el port completo (r1) y, si se quiere el tip exacto de alfa, los incrementales r2 y r3 en orden:

```bash
git checkout v0.1.227
git apply v227-r1-port-completo.patch
git apply v227-r2-menu-sidebar-view-actividad.patch
git apply v227-r3-palomita-interruptores.patch
pnpm install --frozen-lockfile
pnpm run typecheck
pnpm build:server && pnpm build
docker build -t openmausbot:v0.1.227-cos-r3 .
```

También se puede partir de la rama `merkle/v227-cos` en `pepeneif/OMB-Propio-Merkle` (tip `31ee897ce6`).

## Verificación

- r1: `pnpm run typecheck` RC=0; `pnpm run i18n:check` válido (21 idiomas, 16,169 cadenas); `oxlint` 0/0 sobre lo tocado; ratchet en verde; **1,615 pruebas dirigidas en verde** en 55 archivos (los 2 fallos de `chat-width` son previos y también fallan en la v225). Bundle con `skill-burgers`, `bbl-bot`, `bubble-quote-edge`, `data-emoji-jumbo`, `data-emoji-user-edge` y `data-chathead-inbox`; `vpsEnvironmentId` presente en `dist-server/index.js`.
- r2 y r3: `pnpm exec tsc --noEmit -p .` RC=0; `oxlint` 0 warnings / 0 errores sobre los archivos tocados; **56 pruebas dirigidas en verde** en 4 archivos (`Sidebar.header` 23, `Sidebar.simple-layout` 28, `SidebarViewMenu.activity` 2, `ChatActivity` 3) más el ratchet de tamaño (1). Sin cambios de formato de datos (formato 2). En vivo: r3 healthy desde 2027-01-01 16:48:37 UTC, 0 reinicios, doctor 12, `problems: []`.

## Rollback

- **`~/revertir-r227-r3.sh`** → `openmausbot:v0.1.227-cos-r2` (`f9b3a3e674ed`).
- **`~/revertir-r227-r2.sh`** → `openmausbot:v0.1.227-cos-r1` (`e20451ef4507`).
- **`~/revertir-r227-r1.sh`** → `openmausbot:v0.1.225-cos-r3` (`08a9411609ea`).
- Parada suave, lease verificado, `up-verificado.sh` y exigencia de versión + imagen + `problems: []`.
- `--check` valida el plan sin tocar nada; el motor es `/home/pepeneif/mgr-guards/bin/revertir-version.sh`.
- No se toca el volumen: 227 y 225 escriben formato 2 y leen 3.
- La cadena de rollback continúa con `revertir-r225-r3.sh` a la r2, `revertir-r225-r2.sh` a la r1 y `revertir-r225-r1.sh` a la `v0.1.223-cos-r1` (`4ecd141016ee`).
