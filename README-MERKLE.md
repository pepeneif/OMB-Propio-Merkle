# OMB-Propio-Merkle

> **Versión propia de Merkle.Space** — instalación **independiente** de OpenMausBot. Hoy:
> **v0.1.227 + el port propio** en alfa (imagen `v0.1.227-cos-r3`) y **v0.1.171 + parches 022–033**
> en beta (imagen `v0.1.171-cos-r12`).

Repo propio de **Merkle.Space** para nuestro uso personal. **No es un fork de trabajo del upstream**:
el upstream sigue conectado para mandar parches, pero aquí vive nuestra copia con nuestras
modificaciones y la bitácora.

- **Repo:** `pepeneif/OMB-Propio-Merkle` (público, independiente).
- **Estado vigente:** rama **`merkle/v227-cos`**, código `31ee897ce6`, lo que corre **alfa** (`v0.1.227-cos-r3`).
- **Beta:** rama `merkle/v171-p0008` → `0399246e41`, imagen `openmausbot:v0.1.171-cos-r12`.
- El repo `pepeneif/OMB-Merkle` es el fork histórico del upstream (v0.1.130 → 171). **La 192 no se sube
  ahí**: vive solo en este repo.

## Ramas

- **`merkle/v227-cos`** (`31ee897ce6`) = **estado vigente en alfa**: v0.1.227 (con 226) + el port propio (164 archivos, +3,946/−607 sobre el tag; 3 conflictos), con r1, r2 y r3.
- **`merkle/v225-cos`** (`6906d0b2c1`) = anterior de alfa: v0.1.225 + el port propio (159 archivos, +3,718/−682 sobre el tag; 3 conflictos), con r1, r2 y r3.
- **`merkle/v223-cos`** (`2b66c4514a`) = anterior de alfa: v0.1.223 + el port propio (159 archivos, +3,623/−596 sobre el tag; 4 conflictos), con r1.
- **`merkle/v222-cos`** (`1046961b6d`) = anterior de alfa: v0.1.222 + el port propio (159 archivos, +3,624/−597 sobre el tag; 4 conflictos), con r1.
- **`merkle/v221-cos`** (`5281adf709`) = anterior de alfa: v0.1.221 + el port propio (159 archivos, +3,575/−597 sobre el tag; 5 conflictos), con r1.
- **`merkle/v220-cos`** (`3227dda3bc`) = anterior de alfa: v0.1.220 + el port propio (147 archivos, +3,162/−575 en la r1; 5 conflictos), con r1 a r7.
- **`merkle/v210-cos`** (`1cba2f1924`) = anterior de alfa: v0.1.210 + el port propio (139 archivos, +3,076/−540; 46 conflictos: 19 idiomas y 27 código/pruebas), con r1, r2, r3 y r4.
- **`merkle/v201-cos`** (`0617269cd`) = anterior de alfa: v0.1.201 + el port propio (25 conflictos: 19 idiomas y 6 de código).
- **`merkle/v200-cos`** (`6ff61c480`) = anterior de alfa: v0.1.200 + el port propio, con la r2 (Inbox fuera de la columna) y la r3 (riel colapsado).
- **`merkle/v199-cos`** (`b267ea008`) = anterior de alfa: v0.1.199 + el port propio.
- **`merkle/v198-cos`** (`cd2de9fae`) = anterior de alfa: v0.1.198 + el port propio.
- **`merkle/v192-cos`** (`a3711771a`) = anterior: v0.1.192 + el port propio + r2 a r6.
- **`merkle/v187-cos`** (`3688a971e`) = anterior: v0.1.187 + el port propio (r1).
- **`merkle/v181-cos`** (`2ff798d87`) = anterior: v0.1.181 + el port propio (r1).
- **`merkle/v180-cos`** (`807e187f5`) = anterior: v0.1.180 + el port propio + r2 a r5.
- **`merkle/v171-p0008`** (`0399246e41`) = **lo que corre beta**: v0.1.171 + 022–033.
- **`merkle/v171-cos-r10`** (`e2cc7b13b`) = anterior: v0.1.171 + 022–031. Rollback de beta.
- `merkle/v170-cos` (`9947747aa`) = anterior (v0.1.170 + 022 + 023 + gate).
- `merkle/v169-cos` (`d040e854`) = v0.1.169 + parches 001–022 + cosméticos + riel.
- `merkle/v169-port`, `merkle/v169-mcpgate`, `merkle/v167-port`, `merkle/v165-port`, `merkle/v153-port`,
  `merkle/port-v143`, `base-v0.1.140` = etapas anteriores, conservadas como historia.

## La línea v0.1.227 (alfa, 2027-01-01)

Árbol `/home/pepeneif/m227`, rama `merkle/v227-cos` (código **`31ee897ce6`**; r2 en `1811617793`, r1 en `6083224aae`), desde **`v0.1.227`**
(`a6c3172557`, 2026-12-29 18:40:02 UTC), con la **`v0.1.226`** (`90645468b4`, 2026-12-29 11:06:54 UTC)
incluida. Sobre la 225 son **237 commits, 727 archivos, +31,675/−3,600** (225→226: 224 commits,
683 archivos, +30,115/−3,190; 226→227: 13 commits, 66 archivos, +1,586/−436). La **226** suma Team
Cloud (compartir, departamentos y salir de un equipo), lienzo de automatizaciones (solo lectura, tras
ajuste), páginas que el bot crea dentro de la respuesta (dimensionadas en el navegador), fila de
«cambio de contexto» al cambiar el modelo del hilo, acceso a bots desde cada servidor MCP, marcar
todo como leído en una sola petición, islas de aviso en iPhone, reconexión de Slack más rápida,
descarga e instalación de skills por lotes y límite a imágenes del compositor. La **227** suma cinco
arreglos de revisión de Team Cloud, **vista previa del escritorio VPS en un solo viaje** (antes tres),
Claude sin esperar 30 s por un servidor de herramientas inalcanzable, rechazo de llamadas al
computador enviadas en un turno anterior, motor de IA de un chat con Local VM conservado entre
mensajes, ventana del escritorio usable si un equipo tarda en abrirse, y arreglos de Windows y de
pruebas. **Nada de esto requiere acción en nuestro Docker.** El port propio sobre el tag son
**164 archivos, +3,946/−607** con **3 conflictos** resueltos (ratchet, `ChatHeadPill.tsx` y
`ChatView.tsx`) y un auto-merge en `Composer.tsx` (`followUpDefault`); se conserva todo el linaje
propio (Skill Burger, `bbl-`, cita del reply-to, A17, buzón solo en la barra superior, cabecera sin
controles de actividad, sin badge de Chief y sin botón «+» de nuevo hilo, `MESSAGE_PAGE_SIZE = 50`,
030/031/032/033, emojis r2/r3). `typecheck` RC=0, `i18n:check` 21 idiomas / 16,169 cadenas, ratchet y
oxlint en verde, **1,615 pruebas dirigidas** en verde (los 2 fallos de `chat-width` son previos y
también fallan sin el cambio).

| Commit | Imagen | Qué trae |
|---|---|---|
| `3c7b104478` | — | Merge de `v0.1.227` (con la 226) sobre `merkle/v225-cos` (`8d271f2f0c`): 3 conflictos resueltos y `Composer.tsx` auto-mergeado |
| `6083224aae` | `v0.1.227-cos-r1` (`e20451ef4507`, 2.26 GB) | Ajusta la prueba propia de vista previa diferida al nuevo script de un solo viaje (`--screenshot-out-file` va dentro de `-c`), con lo que las pruebas quedan en verde |
| `1811617793` | `v0.1.227-cos-r2` (`f9b3a3e674ed`, 2.26 GB) | Routine updates, Tool activity y Open run history en el menú Sidebar view (desplegado y compactado); preferencia compartida en vivo con el chat y prueba nueva. 5 archivos, +122/−5 |
| `31ee897ce6` | `v0.1.227-cos-r3` (`91ee1b918403`, 2.26 GB) | Palomita visible y tooltip de ayuda en los dos interruptores (el estado cambiaba pero no se dibujaba marca). 2 archivos, +5/−2 |

Alfa quedó healthy con la r3 desde el 2027-01-01 16:48:37 UTC, 0 reinicios, doctor 12 y
`problems: []` (r1 desde las 11:03:23 UTC, r2 desde las 16:20:20 UTC). `typecheck` RC=0, oxlint
0/0, 56 pruebas dirigidas en verde (más el ratchet) para r2/r3. Formato de datos: escribe 2 y lee 3,
igual que la 225; volver a la 225-r3 es solo cambio de imagen. Rollback: `~/revertir-r227-r3.sh` →
r2 (`f9b3a3e674ed`), `~/revertir-r227-r2.sh` → r1 (`e20451ef4507`), `~/revertir-r227-r1.sh` →
`v0.1.225-cos-r3` (`08a9411609ea`). Los `.patch` están en `versiones-omb/parches/v227/`:
`v227-r1-port-completo.patch`, `v227-r2-menu-sidebar-view-actividad.patch` y
`v227-r3-palomita-interruptores.patch`.

## La línea v0.1.225 (anterior, 2026-12-29; r2/r3 2026-12-30)

Árbol `/home/pepeneif/m225`, rama `merkle/v225-cos` (código **`6906d0b2c1`**), desde **`v0.1.225`**
(`4b25f5d8e7`, 2026-12-29 05:22 +0530; release publicada a las 00:46:02 UTC), con la **`v0.1.224`**
(`b5b92c0367`, release del 2026-12-28 18:48:40 UTC) incluida. Sobre la 223 son **229 commits,
429 archivos, +14,382/−3,862** (223→224: 223 commits, 403 archivos, +12,794/−3,797; 224→225:
6 commits, 39 archivos, +1,598/−75). La **224** suma Devin en Settings → AI → Providers (sign-in
por código en Linux; `devin auth login` en Mac/Windows), GitHub Copilot reconstruido con el SDK
oficial (sign-in por código, cuenta, gasto, preguntas/formularios/planes, salida en vivo; requiere
Copilot CLI 1.0.113+), app de escritorio (workspaces como pestañas en la barra de título, sin
selector lateral ni anillos de límites; abrir/guardar imagen a tamaño completo; mejoras CSV; botones
de ventana en Windows; tema Mulberry importable), bots que siguen (prueba de respaldos si la IA no
arranca, reconexión MCP, aviso a las 2 h si un compañero no arranca, búsqueda en hindi/tailandés,
Antigravity 1.5.26+), teléfono/My Cloud, servidor propio (`OOMPolicy=continue` en unidades systemd
Linux: un hijo muerto por OOM ya no tumba el servicio; requiere re-ejecutar `openmausbot service
install` en Linux fuera de Docker), `context.summaryTimeoutMs`, botón NVIDIA NIM y endurecimiento de
seguridad. La **225** es un arreglo crítico para bots Codex en Linux con herramientas de comando muy
largo (antes podían quedarse en «Working» sin responder; ahora arrancan desde archivo privado;
`python -c` y `node -e` largos también), aviso inmediato si Codex no arranca (antes hasta 20 min) y
una herramienta que no arranca deja log con causa y el bot sigue sin ella. **Nada de esto requiere
acción en nuestro Docker.** El port propio sobre el tag son **159 archivos, +3,718/−682** con
**3 conflictos** resueltos (ratchet, `Sidebar.header.test.ts`, `ChromeRailToggle.tsx` eliminado como
en upstream). `typecheck` RC=0, `i18n:check` 21 idiomas / 16,052 cadenas, ratchet y oxlint en verde,
**972 pruebas dirigidas** en verde.

| Commit | Imagen | Qué trae |
|---|---|---|
| `c45748ed5b` | `v0.1.225-cos-r1` (`9ec7e87fd6ae`, 2.26 GB) | Merge de v0.1.225 sobre `merkle/v223-cos`: todo el linaje propio de la v223-r1 + el trabajo de la 224 y la 225 |
| `5f111b5c41` | `v0.1.225-cos-r2` (`9a085bc14d6d`, 2.26 GB) | Emojis solos grandes (estilo Signal): 40 px (28 px si son más de 6), sin burbuja, color ni tinte del bot; el texto mezclado conserva la burbuja. 5 archivos, +154/−12; añade `src/lib/emoji-only.ts` y pruebas |
| `6906d0b2c1` | `v0.1.225-cos-r3` (`08a9411609ea`, 2.26 GB) | Reacciones a 40 px sin borde ni burbuja (a la izquierda en mensajes del bot) y emojis sueltos del usuario alineados al borde derecho de las burbujas del bot con `--bubble-bot` (en simple también `--chat-bubble-inset`), moviéndose al arrastrar el mango. 5 archivos, +31/−4 |

Alfa quedó healthy con la r3 desde el 2026-12-30 11:25:28 UTC, 0 reinicios, doctor 12,
`problems: []` (la r2 corrió healthy desde las 11:10:26 UTC). Formato de datos: escribe 2 y lee 3,
igual que la 223; moverse entre r1, r2, r3 y la 223 es solo cambio de imagen. Rollback:
`~/revertir-r225-r3.sh` → `v0.1.225-cos-r2` (`9a085bc14d6d`); `~/revertir-r225-r2.sh` →
`v0.1.225-cos-r1` (`9ec7e87fd6ae`); `~/revertir-r225-r1.sh` → `v0.1.223-cos-r1` (`4ecd141016ee`).
Los `.patch` están en `versiones-omb/parches/v225/`: `v225-r1-port-completo.patch`,
`v225-r2-emojis-solos-grandes.patch` (13,536 B, md5 `5311405afaadf7719a6145aa79d7d32d`) y
`v225-r3-reacciones-y-emojis-al-borde.patch` (5,886 B, md5 `be1fb975363b11da12df3ae108eafbae`).

## La línea v0.1.223 (anterior, 2026-12-28)

Árbol `/home/pepeneif/m223`, rama `merkle/v223-cos` (código **`2b66c4514a`**), desde **`v0.1.223`**
(`ccbaeaf545`, 2026-12-27 18:08 UTC; release publicada a las 19:07 UTC). Sobre la 222 son **62 commits
(14 merges), 336 archivos, +14,081/−1,179**. La release suma un arranque nuevo (elegir IA y objetivo;
dos bots empiezan juntos; tareas sugeridas en chats vacíos), compartir respuestas como imagen y
«continuar en mi teléfono», vigilancia de páginas por horario, comparar precios con totales, repaso
semanal en el Inbox, mejoras de la app de escritorio, mensajes privados entre compañeros de equipo,
edición por rangos y búsqueda de archivos en modelos de API, bienvenida propia con `welcome.json`,
voz aprobada en una Mac emparejada y arreglos. El port propio sobre el tag son **159 archivos,
+3,623/−596** con **4 conflictos** resueltos (ratchet, `ChatHeadPill.tsx`, `ChatView.tsx`,
`src/locales/en.json`). `typecheck` RC=0, `i18n:check` 21 idiomas / 16,030 cadenas, ratchet y oxlint
en verde, **735 pruebas dirigidas** en verde.

| Commit | Imagen | Qué trae |
|---|---|---|
| `2b66c4514a` | `v0.1.223-cos-r1` (`4ecd141016ee`, 2.26 GB) | Merge de v0.1.223 sobre `merkle/v222-cos`: todo el linaje propio de la v222-r1 + el trabajo de la v223 |

Alfa quedó healthy con la r1 desde el 2026-12-28 12:10:46 UTC, 0 reinicios, doctor 12,
`problems: []`. Formato de datos: escribe 2 y lee 3, igual que la 222; volver a la 222 es solo
cambio de imagen. Rollback: `~/revertir-r223-r1.sh` → `v0.1.222-cos-r1` (`b7993b8fd416`). El
`.patch` está en `versiones-omb/parches/v223/` (`v223-r1-port-completo.patch`).

## La línea v0.1.222 (anterior, 2026-12-27)

Árbol `/home/pepeneif/m222`, rama `merkle/v222-cos` (código **`1046961b6d`**), desde **`v0.1.222`**
(`758dbc1167`, 2026-12-27 14:36 UTC). Sobre la 221 son **131 commits (36 merges), 350 archivos,
+18,949/−1,622**. La release suma chat en terminal, barra lateral configurable, notificaciones del
teléfono Android, voz en Ogg Opus y arreglos de Windows, estabilidad, permisos, Telegram y
automatizaciones. El port propio sobre el tag son **159 archivos, +3,624/−597** con **4 conflictos**
resueltos (ratchet, `GroupView.tsx`, `Sidebar.header.test.ts`, `Sidebar.tsx`). `typecheck` RC=0,
`i18n:check` 21 idiomas / 15,795 cadenas, ratchet y oxlint en verde, **283 pruebas dirigidas** en
verde.

| Commit | Imagen | Qué trae |
|---|---|---|
| `1046961b6d` | `v0.1.222-cos-r1` (`b7993b8fd416`, 2.26 GB) | Merge de v0.1.222 sobre `merkle/v221-cos`: todo el linaje propio de la v221-r1 + el trabajo de la v222 |

Alfa quedó healthy con la r1 desde el 2026-12-27 22:08:30 UTC, 0 reinicios, doctor 12,
`problems: []`. Formato de datos: escribe 2 y lee 3, igual que la 221; volver a la 221 es solo
cambio de imagen. Rollback: `~/revertir-r222-r1.sh` → `v0.1.221-cos-r1` (`9273ab759075`). El
`.patch` está en `versiones-omb/parches/v222/` (`v222-r1-port-completo.patch`).

## La línea v0.1.221 (anterior, 2026-12-26)

Árbol `/home/pepeneif/m221`, rama `merkle/v221-cos` (HEAD **`d2a01d4ec0`**), desde **`v0.1.221`**
(`b218b09c8f`, 2026-12-26 17:50 UTC). Sobre la 220 son **437 commits, 747 archivos,
+18,894/−7,146**. La release concentra el trabajo del **teléfono emparejado** (bots, equipos, rooms,
departamentos, colas, automatizaciones, apps conectadas, MCP, computadoras cloud, voz y push) y varios
arreglos de archivado, planes de room, búsqueda y sesión. El port propio sobre el tag son **159
archivos, +3,575/−597** con **5 conflictos** resueltos (ratchet, `ChatView.tsx`, `Sidebar.tsx`,
`SidebarFooterNav.test.ts`, `en.json`). `typecheck` RC=0, `i18n:check` 21 idiomas / 15,766 cadenas,
ratchet y oxlint en verde, **153 pruebas dirigidas** en verde.

| Commit | Imagen | Qué trae |
|---|---|---|
| `d2a01d4ec0` | `v0.1.221-cos-r1` (`9273ab759075`, 2.26 GB) | Merge de v0.1.221 sobre `merkle/v220-cos` (r7): todo el linaje propio de la v220-r7 + el trabajo de la v221 |

Quedó healthy en alfa con la r1 desde el 2026-12-26 22:22:43 UTC, 0 reinicios, doctor 12, `problems: []`.
Formato de datos: escribe 2 y lee 3, igual que la 220; volver a la 220 es solo cambio de imagen.
Rollback: `~/revertir-r221-r1.sh` → `v0.1.220-cos-r7` (`377c1afb45aa`). El `.patch` está en
`versiones-omb/parches/v221/` (`v221-r1-port-completo.patch`).

## La línea v0.1.220 (anterior, 2026-12-26)

Árbol `/home/pepeneif/m220`, rama `merkle/v220-cos` (HEAD **`3227dda3bc`**), desde **`v0.1.220`**
(`3a15513fa9`, 2026-12-26 09:52 UTC). Sobre la 210 son **1,178 commits, 3,979 archivos,
+333,316/−35,381**. El port propio sobre el tag son **147 archivos, +3,162/−575** en la r1
(**5 conflictos**: ratchet, `ChatView.tsx`, `Sidebar.tsx`, `SidebarFooterNav.test.ts`, `en.json`) y
**159 archivos, +3,590/−612** en el tip. `typecheck` RC=0, `i18n:check` 21 idiomas / 15,766 cadenas,
ratchet y oxlint en verde, **153 pruebas dirigidas** en verde en el tip.

| Commit | Imagen | Qué trae |
|---|---|---|
| `c413c81321` | `v0.1.220-cos-r1` (`f434ffa117f4`, 2.26 GB) | La v0.1.220 con todo el linaje propio (Skill Burger, `bbl-`, reply-to en blanco, cabecera A17, `MESSAGE_PAGE_SIZE = 50`, 030/031/032/033, emojis) |
| `7ec944321a` | `v0.1.220-cos-r2` (`338cf0d95312`, 2.26 GB) | 4 archivos, +9/−9: favicon SVG propio (robot Atelier) como beta |
| `5d47bec5fa` | `v0.1.220-cos-r3` (`b2feecd59e4c`, 2.26 GB) | 7 archivos, +147/−31: pastilla del bot solo nombre con el lápiz dentro; pastilla de hilos con Pin / New conversation / About en pie fijo; sin botón New thread en la cabecera |
| `28ef9e5ef6` | `v0.1.220-cos-r4` (`5d27542cb883`, 2.26 GB) | 9 archivos, +304/−40: pastilla de hilos solo con New conversation en el pie; arrastrar un bot sobre la lista del calendario lo reacomoda y guarda el orden; nombre del bot a 15 px semibold como beta |
| `c689ad220d` | `v0.1.220-cos-r5` (`0e15de34066e`, 2.26 GB) | 2 archivos, +3/−3: el icono Automations de la columna izquierda abre el calendario por defecto |
| `c5f97c2897` | `v0.1.220-cos-r6` (`acea4601aa56`, 2.26 GB) | 5 archivos, +28/−17: pastilla del bot de ancho fijo centrada en el nombre; panel de pasos (Skill Burger) hasta el ancho de la pantalla |
| `3227dda3bc` | `v0.1.220-cos-r7` (`377c1afb45aa`, 2.26 GB) | 2 archivos, +2/−2: el espacio izquierdo de la pastilla del bot baja 30% (`38 px` → `27 px`), nombre centrado |

La r7 quedó healthy en alfa desde el 2026-12-26 21:44:45 UTC, 0 reinicios, doctor 12, `problems: []`.
r2 y r5 se construyeron pero no se cortaron solas; entraron a alfa con r3 y r6. Formato de datos:
escribe 2 y lee 3, igual que la 210; volver a la 210 es solo cambio de imagen. Rollback:
`~/revertir-r220-r7.sh` → r6, `~/revertir-r220-r6.sh` → r5, `~/revertir-r220-r4.sh` → r3,
`~/revertir-r220-r3.sh` → r1 y `~/revertir-r220-r1.sh` → 210-r4. Los `.patch` están en
`versiones-omb/parches/v220/` (`v220-r1-port-completo.patch` a `v220-r7-pastilla-margen-izq.patch`).

## La línea v0.1.210 (anterior, 2026-12-18)

Árbol `/home/pepeneif/m210`, rama `merkle/v210-cos` (HEAD **`1cba2f1924`**), desde **`v0.1.210`**
(`5d8e98c0f3`, 2026-12-17 18:04 UTC). Sobre la 201 son **479 commits, 2,734 archivos,
+135,965/−17,013**. El port propio sobre el tag son **139 archivos, +3,076/−540** y **46 conflictos**
resueltos (19 catálogos de idioma y 27 archivos de código/pruebas). `typecheck` RC=0, `i18n:check`
19 idiomas / 14,591 cadenas, ratchet y oxlint en verde, **2,021 pruebas dirigidas** en verde.

| Commit | Imagen | Qué trae |
|---|---|---|
| `a5a14152b1` | `v0.1.210-cos-r1` (`fb3ffa7969b8`, 2.24 GB) | La v0.1.210 con todo el linaje propio (Skill Burger, `bbl-`, reply-to en blanco, cabecera A17, `MESSAGE_PAGE_SIZE = 50`, 030/031/032, emojis) |
| `e273b7be39` | `v0.1.210-cos-r2` (`8c7255f9297d`, 2.24 GB) | 9 archivos, +53/−33: pruebas del port al asa `[data-bot-drag-handle]` y al diseño de burbujas 17/25 con `bg-card`; restaura el departamento por drop (`botDropPlace` / `SidebarBotDrag`) |
| `58192a2be2` | `v0.1.210-cos-r3` (`07c61b7cad91`, 2.24 GB) | 4 archivos, +7/−7: en Avanzado, `Chat text size: Large` con interlineado de 25 px (de 24) y, con la columna colapsada y Tools plegadas, solo el ícono de Automations en vez de Device status |
| `1cba2f1924` | `v0.1.210-cos-r4` (`c515493ccb09`, 2.24 GB) | 5 archivos, +25/−1: el shim de ssh respeta `ControlPath=none`/`ControlMaster=no` y el túnel del escritorio vivo añade `ControlMaster=no`; arregla `SSH viewer tunnel exited 0` al abrir la VM desde la UI, y sube el ratchet de `server/vps-computer.ts` de 1,458 a 1,460 líneas |

Alfa healthy con la r4 desde el 2026-12-25 16:05:56 UTC, 0 reinicios, `problems: []`; la r4 se
verificó en vivo con `join` 200, `desktop-viewer` 200 y `vnc.html` 200. Formato de datos: escribe 2
y lee 3, igual que la 201; volver a la 201 es solo cambio de imagen. Rollback:
`~/revertir-r210-r4.sh` → r3, `~/revertir-r210-r3.sh` → r2 y `~/revertir-r210-r2.sh` → 201-r2.
Los `.patch` están en `versiones-omb/parches/v210/` (`v210-r1-port-completo.patch`,
`v210-r2-pruebas-asa-y-departamento.patch`, `v210-r3-interlinea-y-automations.patch`,
`v210-r4-tunel-escritorio.patch`).

## La línea v0.1.200 (alfa, 2026-12-09)

Árbol `/home/pepeneif/m200`, rama `merkle/v200-cos` (HEAD **`6ff61c480`**), desde **`v0.1.200`**
(`a475ee099`, 2026-12-09 05:38 UTC). El port propio sobre la 200 son **138 archivos, +2,954/−518**;
el merge tuvo **23 conflictos** (4 de código —`main.tsx`, `message-history.ts`, `ChatView.tsx` y el
ratchet— y 19 catálogos de idioma). `typecheck` RC=0, `i18n:check` 19 idiomas / **13,743** cadenas,
**246 pruebas dirigidas** en verde. Imagen `openmausbot:v0.1.200-cos-r1` (`06c255cee681`, 2.24 GB).
La **r2** (`25152e9dc`, `f7dfd2a2b7c2`) saca el Inbox de las tres posiciones de la columna izquierda y lo
deja solo en la barra superior, también en móvil; la **r3** (`6ff61c480`, `152fed04e7dc`) achica y
acerca Buscar y Nuevo en el riel colapsado (46→40 px, ícono 20→18, gap 4→2 px) sin cambiar el ancho del
riel. Alfa healthy desde el 2026-12-09 19:15:19 UTC, 0 reinicios, `problems: []`. Datos: escribe 2 /
lee 3; la vuelta a la 199 es solo cambio de imagen. Rollback: `~/revertir-r200-r3.sh` → r2,
`~/revertir-r200-r2.sh` → r1, `~/revertir-r200-r1.sh` → 199. Se mantiene `MESSAGE_PAGE_SIZE = 50` en
`src/state/first-snapshot.ts`.

## La línea v0.1.199 (alfa, 2026-12-08)

Árbol `/home/pepeneif/m199`, rama `merkle/v199-cos` (`b267ea008`), desde **`v0.1.199`** (`e096d48b4`).
Port propio: **137 archivos, +2,997/−523**; 27 conflictos resueltos. Imagen
`openmausbot:v0.1.199-cos-r1` (`7d8adace60fd`, 2.23 GB); alfa del 2026-12-08 17:30 al 2026-12-09
18:21 UTC. Rollback `~/revertir-r199-r1.sh` a la 198.

## La línea v0.1.192 (alfa, 2026-12-02)

Árbol `/home/pepeneif/m192`, rama `merkle/v192-cos`, desde **`v0.1.192`** (`b73c43d5e`,
2026-12-02 05:18 UTC). El port propio sobre la 192 son **135 archivos, +3,216/−511**; el merge
`5ee8ec3d5` tuvo **29 conflictos** (15 catálogos de idioma y 14 archivos de código). `typecheck`
limpio y 46 pruebas dirigidas en verde antes del corte.

| Commit | Imagen | Qué trae |
|---|---|---|
| `5ee8ec3d5` | `v0.1.192-cos-r1` (`6d18b50699c7`) | Port completo de la v0.1.192 con todo el linaje propio: cabecera completa, píldoras A17, mango de burbujas, mango en Skill Burger, selección de texto, 030/031/032, emojis y `/setup`, compositor a 2 renglones y avatar del riel sin el nombre del cuerpo |
| `65dd1deb6` | `v0.1.192-cos-r2` (`bbcf69f0809e`) | **A24:** cabecera a la izquierda como A17, sin el `+` de hilo nuevo, organigrama dentro de Team map y riel de avatares un poco más abajo |
| `9b6308801` | `v0.1.192-cos-r3` (`28be9c4f37ad`) | Pie de iconos más compacto para que el riel de avatares baje ~50 px |
| `4843b5caa` | `v0.1.192-cos-r4` (`16bb003f9e94`) | `--glass-reach: 0` en línea sobre el frame de la columna: quita la banda opaca de 24 px entre el último avatar y «Collapse tools» |
| `0c6aa5684` | `v0.1.192-cos-r5` (`fee395158959`) | Cajas de los iconos del pie a 40 px, igual que «Device status» (automations, Skill Burgers, Triggers, Team map, Files, Published apps y Team files) |
| `a3711771a` | `v0.1.192-cos-r6` (`4cbdeef23c84`) | Solo las cajas del pie a 40 px; el riel simple vuelve a 36 px (la r5 lo había cambiado por error) |

Los `.patch` de cada revisión están en `versiones-omb/parches/v192/` del sitio de datos
(`data.merkle.space/reportes/versiones-omb/parches/v192/`) y en
`/home/pepeneif/omb-upgrade-docs/patches/v192/`. La `r1` es `v192-r1-port-completo.patch`
(`git diff v0.1.192..5ee8ec3d5`).

## La línea v0.1.181 (alfa, 2026-11-26)

Árbol `/home/pepeneif/omb-181-cos`, rama `merkle/v181-cos`, desde **`v0.1.181`** (`4556df23f`,
148 commits sobre la 180, 604 archivos, +30,462/−5,072). El port de nuestro linaje son los mismos
130 archivos de la 180 más lo que trajo el merge: **17 conflictos** —los 16 catálogos de idioma
(ambos lados agregan claves al final, se juntan) y un import en `Sidebar.tsx` (el upstream borró
`attentionHasRunningWork` y `hasCrossBotRunningWork`)—. `tsc` limpio y 61 pruebas dirigidas en verde.

| Commit | Imagen | Qué trae |
|---|---|---|
| `2ff798d87` | `v0.1.181-cos-r1` | La release v0.1.181 con los parches propios de la 180 (022, 023/026, 024, 028, 030, 031, 032 y la UI propia: emojis, compositor a 2 renglones, mango de burbujas, riel de 72 px, cabecera A17, mango en Skill Burger, `--color-selection`) y **el avatar del riel ya no muestra el nombre del cuerpo**: al pasar el cursor sobre un avatar del riel aparecía el `<title>` del SVG con «Star», «Mug», «Lightbulb» en vez del nombre y la descripción del bot. El motor de avatares pone el nombre en `aria-label` y ya no repite un `<title>` |

La 181 **lee y escribe formato 2 igual que la 180** (`server/data-format.ts` = `{writes:2, reads:2}` en
las dos), así que el volumen de alfa no se toca al cortar: volver a la r5 de la 180 es solo cambiar la
imagen. Beta sigue en la `v0.1.171-cos-r11` hasta que la 181 lleve un día limpia en alfa.

## La línea v0.1.180 (alfa, 2026-11-25/26)

Árbol `/home/pepeneif/omb-180-cos` (worktree de `omb-140-src`), rama `merkle/v180-cos` desde
**`v0.1.180`** (`5478065c4`). El port son **130 archivos, +2,836/−538**. Del linaje v171 se portaron
el 022 (captura del navegador a disco), el 023 (gate MCP de tres herramientas), el 024 (fuera la
pastilla «Chat activity»), el 031 (compactación de 24k) y el arreglo de `isImageModel` en
`fastModelFor`; el **028** se rehízo porque `MESSAGE_PAGE_SIZE` vive ahora en
`src/state/message-history.ts`. **La Skill Burger de la 180 se quedó completa, sin tocar.**

| Commit | Imagen | Qué trae |
|---|---|---|
| `8cc8c7390` | `v0.1.180-cos-r1` (`01a126473bb3`) | El port completo a v0.1.180 + la UI propia (emojis y `/setup` en `ComposerAdvancedTools`, compositor a 2 renglones, texto 17/25, borde tintado, mango de ancho de burbujas, asa de arrastre, riel de 72 px, ajustes sin published-apps, cabecera sin rol) |
| `9585b334e` | `v0.1.180-cos-r2` (`e8bc25a3b784`) | La cabecera vuelve completa: lupa de buscar, chip de uso uncached + % de contexto, copiar/descargar Markdown, buzón y selector de hilos; el clip sale del menú del `+` y vuelve a ser botón. Piezas nuevas en `src/components/ChatHeadTools.tsx` |
| `36fd736a7` | `v0.1.180-cos-r3` (`76e16b283593`) | **A17:** cabecera en tres píldoras iguales (36 px, `bg-raised/60`); izquierda nombre + lápiz + selector + copiar/descargar, derecha buscar + uso + buzón + bot's screen + `⋯`. Fuera el badge de Chief of Staff, el `+` de hilo nuevo y el renglón de Inbox; clip a la izquierda del emoji |
| `775b7f71b` | `v0.1.180-cos-r4` (`14be44705de3`) | **El mango de ancho de burbujas vuelve a aplicar:** se reponen en `ChatView.tsx` las clases `!simple && "bbl"` y `!simple && (user ? "bbl-user" : "bbl-bot")`. Sin ellas se escribía `--bubble-bot` y nadie lo leía. Dos líneas |
| `807e187f5` | `v0.1.180-cos-r5` (`ba096b4f7150`) | **La tarjeta de Skill Burger se ensancha y adelgaza** con el mecanismo del parche 0010 (`bbl bbl-run` + `BubbleResizeHandle` al borde izquierdo, arranque 336 px, categoría `run`, pastilla de abajo intacta) y **la selección de texto usa el tono del compositor en todas las pieles** (`--color-selection` = `var(--color-raised-hover)`, en vez del acento al 45 % que salía casi negro en Atelier) |

Los `.patch` de cada revisión están en `versiones-omb/parches/v180/` del sitio de datos
(`data.merkle.space/reportes/versiones-omb/parches/v180/`) y en `/home/pepeneif/omb-upgrade-docs/patches/`.
La `r1` no tiene `.patch` propio: su estado exacto es el commit `8cc8c7390`.

## La línea v0.1.171 (beta) — cómo se armó

El árbol `~/omb-171-cos` parte de `2799c92e9` (*bump version to 0.1.171*, upstream) y encima lleva:

| Commit | Qué trae |
|---|---|
| `641d7460f` | Merge de la v0.1.170 sobre el port v169 con los 21 parches del linaje |
| `ba33cb05d` | **022** — la captura del navegador no se manda al chat: se guarda en disco (`browser-frames/`) |
| `50caf81c3` | **023** — el gate lista **tres herramientas** en vez del catálogo de computer y browser |
| `9947747aa` | **022** (cierre) — la decisión vive en el módulo; `index.ts` no crece |
| `844632ca8` | Merge de la v0.1.171 sobre el port v170 (022 + 023), salas a `RoomTextMessage` |
| `d6387e7e1` | **024** — fuera la pastilla «Chat activity» del chathead; sus dos interruptores viven en Ajustes › Apariencia › Chat |
| `1a2438f2e` | **023b** — el merge de la 171 tiró el guard de `buildDirectory`; lo repone y agrega la regresión |
| `bf73427a0` | **027** — barra superior vuelve a `flex`; tooltip del selector de hilos con el título completo; prueba del gate con el schema real |
| `31db9a5bf` | **028** — p0008 en la 171: página de red a 50, ventana retenida fija en 200/600 |
| `47cf2e3f2` | **029** — cerrada, la pastilla del hilo muestra el título completo en el tooltip, no las estadísticas de caché |
| `1890c4b63` | **030** — escritorio del VPS: multiplexado SSH por línea de comandos, concesión persistida y prueba perezosa |
| `e2cc7b13b` | **031** — compactación: presupuesto del resumen de 6,000 → 24,000 bytes |
| `f47143010` | **032** — al compactar se retira la lectura vieja del contexto y el segundo clic avisa en vez de callarse |
| `0399246e41` | **033** — el túnel del escritorio vivo no hereda el `ControlMaster` del shim ssh; arregla `SSH viewer tunnel exited 0` y sube el ratchet de `server/vps-computer.ts` de 1,466 a 1,468 |

Los `.patch` uno por uno están en `versiones-omb/parches/v171/` del sitio de datos
(`data.merkle.space/reportes/versiones-omb/parches/v171/`) y en `/home/pepeneif/omb-upgrade-docs/patches/v171/`.

## Qué hace cada parche de la 171

| Parche | Efecto |
|---|---|
| 022 | Las capturas del navegador van a `browser-frames/<turno>/` en el volumen, no como imagen al hilo |
| 023 | El gate de herramientas de computer/browser expone tres herramientas, no el catálogo entero |
| 024 | Se quita la pastilla «Chat activity» de la cabecera del chat (los interruptores pasan a Ajustes) |
| 026 | Repone `&& !builtDirectory` en la config del gate privado; sin eso, todo turno con `OMB_DIRECTORY_BUILTINS` se congelaba |
| 027 | Barra superior en `flex` (nombre, lápiz, hilos, copiar, descargar) y tooltip con el título completo del hilo |
| 028 | Paginación de red a 50 y ventana retenida fija en 200/600 |
| 029 | La pastilla del hilo ya no muestra estadísticas de caché; el tooltip lleva el título completo |
| 030 | `setup.computer` de 6,035–6,537 ms a 195–906 ms: `ControlMaster` forzado en la línea de comandos, concesión persistida con sonda y prueba perezosa del escritorio |
| 031 | `MAX_SUMMARY_BYTES` 6,000 → 24,000 y `DEFAULT_REBUILD_BYTES` 24,000 → 50,000; recortes consecutivos agrupados |
| 032 | Al compactar se retira la lectura vieja del contexto (el chip deja de repetir el % previo) y el segundo clic avisa en vez de callarse |
| 033 | El shim de ssh respeta `ControlPath=none`/`ControlMaster=no` y el túnel del escritorio vivo añade `ControlMaster=no`; abrir la VM desde la UI deja de fallar con `SSH viewer tunnel exited 0` |

## Verificación

- **v0.1.192:** `typecheck` limpio y 46 pruebas dirigidas en verde antes del corte; la r6 solo cambia
  el tamaño del riel simple. Bundles servidos comprobados y `problems: []` en alfa.
- **v0.1.180:** `typecheck`, `lint`, `i18n:check` y 433 pruebas dirigidas en la r1; 61 de
  `ChatView.controls` en la r2; `oxlint` 0/0 y 61 de cabecera + 18 de inbox/riel en la r3; 16 de
  `skill-burger` en la r5. Bundles servidos comprobados (`App-CUb8ewLa.js` con `burger-fold bbl bbl-run`,
  `styles-CQc26LgA.css` con `--color-selection:var(--color-raised-hover)`).
- **v0.1.171:** `tsc --noEmit` limpio, `pre-push` con **128 guards** en verde y turno real con navegador.
- Alfa corre `openmausbot:v0.1.192-cos-r6` (`4cbdeef23c84`, 2.1 GB) sana desde el
  2026-12-02 14:08:03 UTC, health `0.1.192` y `problems: []`.
- Beta corre `openmausbot:v0.1.171-cos-r12` (`1c4c0b960e87`, 3.35 GB) sana desde el
  2026-12-25 16:32:23 UTC, 0 reinicios, health `0.1.171` y `problems: []`; la r11 (`cef9c6fa0cf5`) queda como rollback.
- `context.compactAt`: **150,000** en alfa y **60,000** en beta.

## Lo que hay que saber al instalar estas imágenes

- **No hornean los CLI de los motores** (desde la `v0.1.171-cos-r5`). Viven en
  `<volumen>/_data/.openmausbot/tools/npm` (~438 MB). En un volumen que ya los tiene no hay que hacer
  nada; en uno vacío se instalan desde **Ajustes › Proveedores de modelos y cuentas** y hace falta red.
- **`compactAt` no viaja en la imagen**: es del `config.json` del volumen.
- **La imagen no trae los ajustes del host**: Caddy, systemd, drop-ins de las PWA y túneles noVNC se
  quedan como están; el nombre del contenedor **no** cambia al subir de versión.
- **Formato de datos 2:** la 180 escribió `.openmausbot/data-format.json` = `{format:2, writtenBy:"0.1.180"}`.
  Volver a una imagen que solo lee formato 1 (la `r11` de la 171) **exige restaurar el volumen** y borrar
  ese archivo; la v0.1.177 sí lee formato 2.

## Reversión

- Alfa dentro de la 192: cambiar la imagen a `r5` (`fee395158959`), `r4` (`16bb003f9e94`), `r3`
  (`28be9c4f37ad`), `r2` (`bbcf69f0809e`) o `r1` (`6d18b50699c7`), sin tocar el volumen. Scripts:
  `~/revertir-r192-r6.sh` (→ r5) y `~/revertir-r192-r5.sh` (→ r4).
- Alfa de la 192 a la 187: `/home/pepeneif/revertir-r187-r1.sh` (→ `v0.1.187-cos-r1`, `b0c071ab1fed`),
  sin tocar el volumen: todas leen y escriben formato de datos 2.
- Alfa de la 180 a la 171: `/home/pepeneif/revertir-r180.sh` (restaura `alfa_data-clean.tar.zst` y borra
  `data-format.json`).
- Beta: `/home/pepeneif/revertir-r171-r12.sh` (compose a `r11`); más atrás, `revertir-r11.sh` (a `r10`), `revertir-r10.sh` y `revertir-r8.sh`;
  y el compose `deploy-v165/docker-compose.yml.bak-pre-r3b-20261118T031927Z` → `v0.1.169-r3b`.
