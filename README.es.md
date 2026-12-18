<p align="center"><img src="assets/demo.gif" alt="ARA 2001 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 2001 logo" width="120"></p>

# ARA 2001 — Planificador de Tareas de Robot Doméstico

**Programa las tareas del robot doméstico entre habitaciones, recarga y zonas prohibidas, sin chocar con la vida real.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara2001/actions/workflows/ci.yml/badge.svg)

## Qué hace

Suma minutos de tareas, desplazamientos entre habitaciones y pausas de recarga, comprueba el plan contra tu ventana de tiempo y señala conflictos creados por zonas prohibidas y tareas prioritarias.

- Interfaz única: mapa de tareas por habitación (dark premium dashboard, accent `#a3e635`)
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interfaz

![ARA 2001](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript on Node 22+ (native type stripping))

```bash
./bin/ara2001 demo
./bin/ara2001 plan exemplo/entrada.json
./bin/ara2001 grafico assets/grafico.svg
./bin/ara2001 serve   # http://127.0.0.1:20010
make check
```

## Demo determinista

```text
ARA 2001 — Home Robot Task Planner (demo, 2026-12-18)
verdict: fits
- total_minutes: 187.50 min
- window_use_pct: 78.13 %
- room_trips: 9.00
- conflicts: 3.00
- idle_minutes: 52.50 min
- battery_cycles: 2.00
warnings: none
```

## Entrada de ejemplo

See [`exemplo/entrada.json`](exemplo/entrada.json) — datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Method | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara2001","porta":20010}` |
| GET | `/api/demo` | resultado de la demo determinista |
| POST | `/api/plan` | ejecuta el análisis con tu JSON |

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Se ejecuta solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con preferencia guardada en `localStorage`.

## Límites honestos

Un boceto de planificación con tiempos medios. Los robots reales se atascan, los mapas derivan y la gente mueve muebles; mantén control humano y revisa el manual.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
