# Home Card RC.3 — Production readiness / Preparação de produção

Accepted in LAB on 2026-12-15 by integrator. Source blob 5798c527fdbe81b35479306ad42e4b74150775bd; commit cea6019b5d9dd98b8426f769e83d96e4b29e4f9e.

## PT-PT
Base RC.2.1: meteorologia dinâmica, temperatura exterior a uma decimal, indicação Exterior, espaçamento responsivo. RC.3: indicadores de conforto interativos e editor de caminhos opcionais. Vistas criadas manualmente pelo integrador.

```yaml
type: custom:techathome-home-card
lighting_auto: true
covers_auto: true
climate_auto: true
interior_path: /dashboard-casa/luzes-interior
exterior_path: /dashboard-casa/luzes-exterior
covers_path: /dashboard-casa/estores
```

Exemplo parcial: manter a configuração existente de áreas, temperatura, meteorologia e alarme. Paths válidos internos; sem path válido, indicador informativo. Contador zero permite navegar se indicador visível; exterior/estores sem equipamentos são ocultados pelo modo automático. Editor visual: Navegação — indicadores de conforto. Integrações Lighting V1.1.3, Covers V1.0.1, Climate V1.0.1. Cartões de destino independentes.

## EN
RC.2.1 baseline: dynamic weather icon, one-decimal outdoor temperature, Exterior label, responsive spacing. RC.3 adds interactive comfort indicators and optional navigation fields. Use the partial YAML above alongside existing configuration. Internal paths only; absent/invalid path leaves indicator informational. Zero counts remain navigable when visible; automatic exterior/covers indicators hide if no equipment exists. Views and paths remain manually configured.

## Evidence / Evidência
- RC.1: 22/22 synthetic weather assertions; RC.2 caption refinement accepted visually.
- RC.2.1: syntax and functional-source preservation check; accepted by integrator.
- RC.3: 16/16 synthetic path assertions, syntax, published source verified; integrator reports all IS01–IS10 tests positive.
- Non-admin validation: integrator confirmed all proposed functional tests passed on 2026-12-15. No independent browser automation or HACS installation claimed.

## Release gates / Critérios de publicação
1. Freeze accepted source and preserve LAB branches.
2. Non-admin functional validation: PASS as reported by integrator; negative authorization/fault tests not independently executed.
3. Validate reconnect, unavailable entities, real device/browser layout and existing manual YAML.
4. HACS: independent repositories per downloadable card or explicitly verified single-bundle packaging; do not overwrite classic Room Card resource or move existing tags. Home Card repository currently private; verify authenticated installation and distribution access.
5. Version bump after gates; validate package, then main/tag/release via authorized workflow.

No stable release yet. / Sem release estável.
