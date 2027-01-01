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

Notas de despliegue: imagen de 2.26 GB construida de 2027-01-01 11:00:21 a 11:02:57 UTC (`BUILD_RC=0`). Cortada en alfa el **2027-01-01 11:03:23 UTC** mediante `/home/pepeneif/mgr-guards/bin/cortar-alfa.sh` como unidad transitoria de systemd; `RESULTADO=OK` (healthy, 0 reinicios, versión `0.1.227`, doctor 12, `problems: []`, formato 2).

## Conflictos y decisión

Ningún parche propio se quitó. Los 3 conflictos se resolvieron conservando nuestro comportamiento:
- **`file-size-ratchet.test.ts`**: se actualizaron los límites reales de los archivos que encogieron (`server/index.ts` 14,299, `server/store.ts` 2,206, `server/vps-computer.ts` 1,361); `Composer.tsx` se compactó a una línea para quedar en 1,038.
- **`ChatHeadPill.tsx`**: unión de props, `pickerBeside` (nuestro) + `stacked` (nuevo de upstream).
- **`ChatView.tsx`**: se conservaron nuestros parches y remociones; se añadieron `stacked`, la clase `has-[[data-chathead-stacked]]:items-start` y el import `ResultSuggestion`.

Chocan con parches nuestros y **se mantuvieron quitados** como antes:
- **`ChatActivityControls` en la cabecera** (parche 024): perdemos los controles rápidos de actividad en la cabecera; ganamos la cabecera limpia que pediste.
- **`chiefOfStaffBadge` / A17**: perdemos el badge visible del Chief en la cabecera; ganamos la pastilla propia sin esa marca.
- **`NewThreadHeaderButton`** (v220-r3): perdemos el botón «+» de nuevo hilo en la cabecera; ganamos la cabecera sin ese botón (el nuevo hilo sigue disponible en la pastilla de hilos).

## Parches

| Archivo | Bytes | md5 | Aplica sobre |
|---|---:|---|---|
| `v227-r1-port-completo.patch` | 781,449 | `e60ef4d7bacfb1c0f9240840ca5528cb` | `v0.1.227` (limpio, `git apply --check`) |

## Reconstrucción

```bash
git checkout v0.1.227
git apply v227-r1-port-completo.patch
pnpm install --frozen-lockfile
pnpm run typecheck
pnpm build:server && pnpm build
docker build -t openmausbot:v0.1.227-cos-r1 .
```

## Verificación

- `pnpm run typecheck`: RC=0.
- `pnpm run i18n:check`: válido (21 idiomas, 16,169 cadenas).
- `pnpm exec oxlint` sobre los archivos tocados: 0 warnings / 0 errores.
- Ratchet de tamaño en verde; **1,615 pruebas dirigidas en verde** en 55 archivos (los 2 fallos de `chat-width` son previos y también fallan en la v225; el de `vps-computer.test.ts` se corrigió en `6083224aae`).
- Bundle de la imagen con los marcadores `skill-burgers`, `bbl-bot`, `bubble-quote-edge`, `data-emoji-jumbo`, `data-emoji-user-edge` y `data-chathead-inbox`; `vpsEnvironmentId` presente en `dist-server/index.js`.
- En vivo en alfa: `omb-alfa165-omb-1`, `Up (healthy)`, 0 reinicios, versión `0.1.227`, doctor 12, `problems: []`; arrancó el 2027-01-01 11:03:23 UTC.

## Rollback

- **`~/revertir-r227-r1.sh`** → `openmausbot:v0.1.225-cos-r3` (`08a9411609ea`) desde la r227-r1.
- Parada suave, lease verificado, `up-verificado.sh` y exigencia de versión + imagen + `problems: []`.
- `--check` valida el plan sin tocar nada; el motor es `/home/pepeneif/mgr-guards/bin/revertir-version.sh`.
- No se toca el volumen: 227 y 225 escriben formato 2 y leen 3.
- La cadena de rollback continúa con `revertir-r225-r3.sh` a la r2, `revertir-r225-r2.sh` a la r1 y `revertir-r225-r1.sh` a la `v0.1.223-cos-r1` (`4ecd141016ee`).
