<p align="center"><img src="assets/demo.gif" alt="ARA 1173 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1173 logo" width="120"></p>

# ARA 1173 — Apoio de Acessibilidade Física

**Suporte prático, gota a gota: o que resolver primeiro, o que pode esperar e onde já existe ajuda.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1173/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1173 organiza necessidades práticas de apoio — casa, transporte, trabalho, lazer, saúde — pontuando urgência, esforço, ajuda disponível e custo em prioridades fazer agora / em seguida / depois, com ganhos rápidos destacados.

- Dashboard verde-água de gotas, prioridade máxima como número grande
- Pontuação transparente: urgência×20 − esforço×4 + ajuda − custo
- CLI + API JSON local, demo determinística offline, gráfico SVG do próprio código
- Interface trilíngue: inglês (padrão), português e espanhol, com seletor EN/PT/ES visível e preferência salva em localStorage.

## Interface

![ARA 1173](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

TypeScript, standard library only — zero dependencies.

```bash
./bin/ara1173 demo
./bin/ara1173 plan exemplo/apoio.json
./bin/ara1173 grafico > assets/grafico.svg
./bin/ara1173 serve   # http://127.0.0.1:11730
make check
```

## Demo determinística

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

## Entrada de exemplo

Veja [`exemplo/`](exemplo/) — dados fictícios fixos (data de referência 2026-12-17), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1173","porta":11730}` |
| GET | `/api/demo?lang=en|pt|es` | deterministic demo summary |
| POST | `/api/plan?lang=en|pt|es` | main analysis (JSON body; see exemplo/) |

## Testes

```bash
make check  # testes (incl. paridade EN/PT/ES) + diff do gráfico + demo + exemplo
```

## Privacidade

Local e privado: o servidor escuta só em `127.0.0.1:11730`, sem rede externa, sem CDN, sem telemetria, só biblioteca padrão. Seus dados nunca saem da sua máquina.

## Limites honestos

Ajuda prática de organização apenas. Não substitui assistência social, terapia ocupacional nem serviços de emergência — em emergência, ligue para o número local.

## Licença

MIT © 2026 allyxzs
