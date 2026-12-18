<p align="center"><img src="assets/demo.gif" alt="ARA 2001 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 2001 logo" width="120"></p>

# ARA 2001 — Planejador de Tarefas de Robô Doméstico

**Agende tarefas do robô doméstico entre cômodos, recarga e zonas proibidas — sem colidir com a vida real.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara2001/actions/workflows/ci.yml/badge.svg)

## O que faz

Soma minutos de tarefas, deslocamentos entre cômodos e pausas de recarga, confere o plano contra sua janela de tempo e aponta conflitos criados por zonas proibidas e tarefas prioritárias.

- Interface única: mapa de tarefas por cômodo (dark premium dashboard, accent `#a3e635`)
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interface

![ARA 2001](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (TypeScript on Node 22+ (native type stripping))

```bash
./bin/ara2001 demo
./bin/ara2001 plan exemplo/entrada.json
./bin/ara2001 grafico assets/grafico.svg
./bin/ara2001 serve   # http://127.0.0.1:20010
make check
```

## Demo determinística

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

## Entrada de exemplo

See [`exemplo/entrada.json`](exemplo/entrada.json) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Method | Rota | Descrição |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara2001","porta":20010}` |
| GET | `/api/demo` | resultado da demo determinística |
| POST | `/api/plan` | executa a análise com seu JSON |

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com preferência salva em `localStorage`.

## Limites honestos

Um esboço de planejamento com tempos médios. Robôs reais travam, mapas derivam e pessoas movem móveis; mantenha controle humano e confira o manual do produto.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
