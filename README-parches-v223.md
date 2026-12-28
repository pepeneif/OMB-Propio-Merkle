# Serie v0.1.223 — parches del linaje Merkle

Etiqueta upstream: **v0.1.223** (`ccbaeaf545`, 2026-12-27 18:08 UTC; release publicada a las 19:07 UTC).
Rama propia: **`merkle/v223-cos`** en `pepeneif/OMB-Propio-Merkle`.
Árbol en el VPS: `/home/pepeneif/m223`.

## Rango 222 → 223 (upstream)

- **62 commits**, **14 merges**, **336 archivos**, **+14,081 / −1,179** líneas.
- La release suma un **arranque nuevo** (elegir IA y objetivo; dos bots empiezan juntos; tareas sugeridas en chats vacíos), **compartir respuestas como imagen** y «continuar en mi teléfono», **vigilancia de páginas por horario**, **comparar** precios con totales, **repaso semanal en el Inbox**, mejoras de la app de escritorio (cambio entre equipos, límites de IA en el riel, visor PDF con impresión, fila de no leídos), **mensajes privados entre compañeros de equipo**, edición por rangos y búsqueda de archivos en modelos de API, **bienvenida propia con `welcome.json`** y voz aprobada en una Mac emparejada, más arreglos.
- Formato de datos: **escribe 2 / lee 3** (igual que la 222). Volver a la 222 es solo cambio de imagen.

## Imagen y commit

| Revisión | Imagen | ID | Commit | Contenido |
|---|---|---|---|---|
| r1 | `openmausbot:v0.1.223-cos-r1` | `4ecd141016ee` | `2b66c4514a` | Merge de `v0.1.223` sobre `merkle/v222-cos` (`1046961b6d`): **159 archivos, +3,623/−596** contra el tag; **4 conflictos** resueltos (`file-size-ratchet.test.ts`, `ChatHeadPill.tsx`, `ChatView.tsx`, `src/locales/en.json`). Conserva todo el linaje propio de la v222-r1. |

Notas de despliegue: imagen construida de 2026-12-28 10:16:35 a 10:18:29 UTC (`BUILD_RC=0`) y cortada en alfa el **2026-12-28 12:10:46 UTC** mediante `/home/pepeneif/mgr-guards/bin/cortar-alfa.sh` como unidad transitoria de systemd. El corte terminó con `RESULTADO=OK`.

## Parches

| Archivo | Bytes | md5 | Aplica sobre |
|---|---:|---|---|
| `v223-r1-port-completo.patch` | 754,222 | `2d260a25da7b49b4e07d179d40c4fb5e` | `v0.1.223` (limpio, `git apply --check`) |

## Reconstrucción

```bash
git checkout v0.1.223
git apply v223-r1-port-completo.patch
pnpm install --frozen-lockfile
pnpm run typecheck
pnpm build:server && pnpm build
docker build -t openmausbot:v0.1.223-cos-r1 .
```

## Verificación de la r1

- `pnpm run typecheck`: RC=0.
- `pnpm run i18n:check`: válido (21 idiomas, 16,030 cadenas).
- `pnpm run lint` (oxlint): 0 errores.
- Ratchet de tamaño en verde y **735 pruebas dirigidas en verde** sobre los módulos tocados.
- Smoke aislado: versión `0.1.223`, doctor con 12 chequeos, `problems: []`, `thisStart: true`, formato de datos 2.
- Bundle de la imagen con los marcadores `skill-burgers`, `bbl-bot` y `bubble-quote-edge`.
- En vivo en alfa: `omb-alfa165-omb-1`, `Up (healthy)`, 0 reinicios, versión `0.1.223`, doctor 12, `problems: []`, formato 2; arrancó el 2026-12-28 12:10:46 UTC.

## Rollback

- **`~/revertir-r223-r1.sh`** → `openmausbot:v0.1.222-cos-r1` (`b7993b8fd416`) desde la r223-r1.
- Parada suave, lease verificado, `up-verificado.sh` y exigencia de versión + imagen + `problems: []`.
- `--check` valida el plan sin tocar nada; el motor es `/home/pepeneif/mgr-guards/bin/revertir-version.sh`.
- No se toca el volumen: 223 y 222 escriben formato 2 y leen 3.
- El lote anterior sigue disponible en `versiones-omb/parches/v222/`; la cadena de rollback continúa con `revertir-r222-r1.sh` a la `v0.1.221-cos-r1` (`9273ab759075`).
