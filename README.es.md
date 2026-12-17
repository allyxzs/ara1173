<p align="center"><img src="assets/demo.gif" alt="ARA 1173 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1173 logo" width="120"></p>

# ARA 1173 — Apoyo de Accesibilidad Física

**Apoyo práctico, gota a gota: qué resolver primero, qué puede esperar y dónde ya hay ayuda.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1173/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1173 organiza necesidades prácticas de apoyo — hogar, transporte, trabajo, ocio, salud — puntuando urgencia, esfuerzo, ayuda disponible y coste en prioridades hacer ahora / después / más tarde, con logros rápidos destacados.

- Panel verde agua de gotas, prioridad máxima como número grande
- Puntuación transparente: urgencia×20 − esfuerzo×4 + ayuda − coste
- CLI + API JSON local, demo determinista sin conexión, gráfico SVG del propio código
- Interfaz trilingüe: inglés (predeterminado), portugués y español, con selector EN/PT/ES visible y preferencia guardada en localStorage.

## Interfaz

![ARA 1173](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutarlo

TypeScript, standard library only — zero dependencies.

```bash
./bin/ara1173 demo
./bin/ara1173 plan exemplo/apoio.json
./bin/ara1173 grafico > assets/grafico.svg
./bin/ara1173 serve   # http://127.0.0.1:11730
make check
```

## Demo determinista

```text
ARA 1173 — Physical Accessibility Support (demo, 2026-12-17)
Your support priorities: top 99
  Do now · Grab bars in bathroom (home) — 99 · quick win
  Do now · Ramp at home entrance (home) — 95
  Do now · Accessible transport card (transport) — 76 · quick win
  Next · Physiotherapy referral (health) — 69 · quick win
  Next · Adjustable desk at work (work) — 52
  Later · Wheelchair sports group (leisure) — 42
  Start with the top item: it is urgent and help is already within reach.
```

## Entrada de ejemplo

Mira [`exemplo/`](exemplo/) — datos ficticios fijos (fecha de referencia 2026-12-17), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1173","porta":11730}` |
| GET | `/api/demo?lang=en|pt|es` | deterministic demo summary |
| POST | `/api/plan?lang=en|pt|es` | main analysis (JSON body; see exemplo/) |

## Pruebas

```bash
make check  # pruebas (incl. paridad EN/PT/ES) + diff del gráfico + demo + ejemplo
```

## Privacidad

Local y privado: el servidor escucha solo en `127.0.0.1:11730`, sin red externa, sin CDN, sin telemetría, solo biblioteca estándar. Tus datos nunca salen de tu máquina.

## Límites honestos

Solo ayuda práctica de organización. No sustituye servicios sociales, terapia ocupacional ni emergencias — en una emergencia, llama a tu número local.

## Licencia

MIT © 2026 allyxzs
