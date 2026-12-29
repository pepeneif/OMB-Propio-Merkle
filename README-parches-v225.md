# Serie v0.1.225 — parches del linaje Merkle

Etiqueta upstream: **v0.1.225** (`4b25f5d8e7`, 2026-12-29 05:22 +0530; release publicada a las 00:46:02 UTC), con la **v0.1.224** (`b5b92c0367`, release del 2026-12-28 18:48:40 UTC) incluida.
Rama propia: **`merkle/v225-cos`** en `pepeneif/OMB-Propio-Merkle`.
Árbol en el VPS: `/home/pepeneif/m225`.

## Rango 223 → 225 (upstream)

- **229 commits**, **429 archivos**, **+14,382 / −3,862** líneas.
  - 223 → 224: 223 commits, 403 archivos, +12,794 / −3,797.
  - 224 → 225: 6 commits, 39 archivos, +1,598 / −75.
- La **224** suma: **Devin** en Settings → AI → Providers (sign-in por código en Linux; `devin auth login` en Mac/Windows); **GitHub Copilot reconstruido con el SDK oficial** (sign-in por código, cuenta, gasto, tarjetas de preguntas/formularios/planes, salida en vivo; requiere Copilot CLI 1.0.113+); app de escritorio (workspaces como pestañas en la barra de título, sin selector lateral ni anillos de límites; abrir/guardar imagen a tamaño completo con clic derecho; mejoras CSV; botones de ventana en Windows; sin iconos de búsqueda de Chrome en la barra de menú de macOS; tema **Mulberry** importable); bots que siguen (prueba de respaldos si la IA no arranca, reconexión MCP, aviso a las 2 h si un compañero no arranca, búsqueda en hindi/tailandés, Antigravity 1.5.26+); teléfono/My Cloud (ajustes por Wi-Fi sin sesión, secretos solo cifrados, teléfono desemparejado mudo tras reiniciar, nombres de archivo en cualquier idioma); servidor propio (**`OOMPolicy=continue`** en unidades systemd nuevas en Linux: un hijo muerto por OOM ya no tumba el servicio; hay que re-ejecutar `openmausbot service install` en instalaciones Linux fuera de Docker); `context.summaryTimeoutMs`, botón NVIDIA NIM, arreglos varios y endurecimiento de seguridad.
- La **225** trae: arreglo crítico para **bots Codex en Linux con herramientas de comando muy largo** (antes podían quedarse en «Working» sin responder; ahora arrancan desde archivo privado; `python -c` y `node -e` largos también), aviso inmediato si Codex no arranca (antes hasta 20 min) y log con causa cuando una herramienta no arranca (el bot sigue sin ella).
- **Nada de esto requiere acción en nuestro Docker:** ni `openmausbot service install` ni `OOMPolicy` aplican a alfa/beta. El rollback no se ve afectado.
- Formato de datos: **escribe 2 / lee 3** (igual que la 223). Volver a la 223 es solo cambio de imagen.

## Imagen y commit

| Revisión | Imagen | ID | Commit | Contenido |
|---|---|---|---|---|
| r1 | `openmausbot:v0.1.225-cos-r1` | `9ec7e87fd6ae` | `c45748ed5b` | Merge de `v0.1.225` sobre `merkle/v223-cos` (`2b66c4514a`): **159 archivos, +3,718/−682** contra el tag; **3 conflictos** resueltos (`file-size-ratchet.test.ts`, `Sidebar.header.test.ts`, y `ChromeRailToggle.tsx` eliminado como en upstream). Conserva todo el linaje propio de la v223-r1. |

Notas de despliegue: imagen de 2.26 GB construida de 2026-12-29 10:25:03 a 10:26:56 UTC (`BUILD_RC=0`), smoke aislado OK (versión `0.1.225`, doctor 12, `problems: []`, formato 2). Cortada en alfa el **2026-12-29 10:32:47 UTC** mediante `/home/pepeneif/mgr-guards/bin/cortar-alfa.sh` como unidad transitoria de systemd; el corte terminó con `RESULTADO=OK`.

## Parches

| Archivo | Bytes | md5 | Aplica sobre |
|---|---:|---|---|
| `v225-r1-port-completo.patch` | 752,825 | `4307eb3dc92b2d1e8c106442a62f4865` | `v0.1.225` (limpio, `git apply --check`) |

## Reconstrucción

```bash
git checkout v0.1.225
git apply v225-r1-port-completo.patch
pnpm install --frozen-lockfile
pnpm run typecheck
pnpm build:server && pnpm build
docker build -t openmausbot:v0.1.225-cos-r1 .
```

## Verificación de la r1

- `pnpm run typecheck`: RC=0.
- `pnpm run i18n:check`: válido (21 idiomas, 16,052 cadenas).
- `pnpm run lint` (oxlint): 0 warnings / 0 errores.
- Ratchet de tamaño en verde y **972 pruebas dirigidas en verde** (70 archivos).
- Smoke aislado: versión `0.1.225`, doctor con 12 chequeos, `problems: []`, `thisStart: true`, formato de datos 2.
- Bundle de la imagen con los marcadores `skill-burgers`, `bbl-bot` y `bubble-quote-edge`.
- En vivo en alfa: `omb-alfa165-omb-1`, `Up (healthy)`, 0 reinicios, versión `0.1.225`, doctor 12, `problems: []`, formato 2; arrancó el 2026-12-29 10:32:47 UTC.

## Rollback

- **`~/revertir-r225-r1.sh`** → `openmausbot:v0.1.223-cos-r1` (`4ecd141016ee`) desde la r225-r1.
- Parada suave, lease verificado, `up-verificado.sh` y exigencia de versión + imagen + `problems: []`.
- `--check` valida el plan sin tocar nada; el motor es `/home/pepeneif/mgr-guards/bin/revertir-version.sh`.
- No se toca el volumen: 225 y 223 escriben formato 2 y leen 3.
- El lote anterior sigue disponible en `versiones-omb/parches/v223/`; la cadena de rollback continúa con `revertir-r223-r1.sh` a la `v0.1.222-cos-r1` (`b7993b8fd416`).
