# Home Card V0.2.4 — Integrações nativas / Native integrations

Referência LAB de 2026-12-14. Integrações independentes: [Lighting V1.1.3](https://github.com/techathome21/techathome-lighting), [Covers V1.0.0](https://github.com/techathome21/techathome-covers) e [Climate V1.0.0](https://github.com/techathome21/techathome-climate).

## Português

### Preparação

- Lighting: aplique `Iluminação` diretamente às entidades `light`/`switch` e `Exterior` também às exteriores.
- Covers: aplique `Cover` diretamente às entidades `cover`.
- Climate: crie uma etiqueta por sistema, aplique-a às entidades `climate` e configure o sistema no Options Flow Climate.
- Não etiquete simultaneamente grupos e respetivos membros.
- Associe áreas e pisos nativos quando aplicável. Não crie pisos artificiais num apartamento.

Ative os mecanismos automáticos disponíveis:

```yaml
lighting_auto: true
covers_auto: true
climate_auto: true
```

Estas opções não geram atualmente todas as vistas nem toda a navegação. O integrador continua a criar dashboards, subvistas e Navigation Paths.

### Exemplo de moradia

```yaml
type: custom:techathome-home-card
title: TECH@HOME
lighting_auto: true
covers_auto: true
climate_auto: true
areas:
  - name: PISO 0
    icon: mdi:home-floor-0
    navigation_path: /dashboard-casa/piso-0
    lighting_scopes: ['floor:piso_0']
    cover_scopes: ['floor:piso_0']
  - name: PISO 1
    icon: mdi:home-floor-1
    navigation_path: /dashboard-casa/piso-1
    lighting_scopes: ['floor:piso_1']
    cover_scopes: ['floor:piso_1']
accesses: []
history_hours: 24
grid_options:
  columns: full
```

IDs e paths são ilustrativos; selecione os valores reais no editor. Apartamentos podem usar DIVISÕES e EXTERIOR com listas de áreas distintas.

### Lighting V1.1.3

Fornece contadores globais, interior/exterior, por área e por piso. Uma entrada do Home Card pode usar o âmbito global, um piso ou várias áreas distintas. Não combine global ou piso com outros âmbitos. Múltiplas áreas são somadas com proteção contra duplicação. A iluminação ativa usa âmbar e pode destacar o cartão de navegação.

### Covers V1.0.0

Fornece contadores globais, por área e por piso, abertura, movimento, indisponibilidade e posição conhecida. O Home Card apresenta azul para abertura, setas e quantidades de movimento, laranja para erros e oculta indicadores quando o total é zero. Dados incompletos não são tratados como zero. Covers não possui um âmbito exterior nativo. Use global, um piso ou várias áreas distintas, sem misturar global/piso com outros âmbitos.

### Climate V1.0.0

Descobre sistemas automaticamente através de `system_id`; a apresentação é por sistema, nunca por divisão. Nome, ícone, ordem e `show_active_count` vêm da integração. O cartão utiliza o estado e `tone` agregados, permite um Navigation Path por `system_id`, oculta sistemas vazios sem erro e mostra conflitos ou etiquetas em falta. Não infere atividade térmica e não envia comandos HVAC.

Cores: aquecimento âmbar, arrefecimento azul, espera dourada, ventilação verde, desumidificação turquesa, desligado cinzento e erro vermelho. O contador opcional mostra zonas ativas/total e assinala evidência parcial.

### Precedência e retrocompatibilidade

- Lighting global: `interior_count`/`exterior_count` manuais prevalecem; por cartão, `lighting_scopes` selecionados prevalecem.
- Covers: `cover_count` manual prevalece; scopes automáticos são usados na sua ausência.
- Climate: `climate_auto: true` substitui a apresentação manual sem apagar `climates`/`climate` legado. Desativar a opção recupera o modo manual. Não há fallback automático se a integração estiver ausente.
- `climate_paths` associa `system_id` persistente a um Navigation Path.

### Atualização e rollback

Guarde o JavaScript e YAML anteriores. Copie o JavaScript V0.2.4, altere o cache-buster para `?v=0.2.4`, recarregue o frontend e verifique a consola, editor, contadores, caminhos e estados. Para rollback, restaure ficheiro, recurso e YAML anteriores. Não existe release HACS do cartão nesta fase.

## English

### Preparation

- Lighting: apply `Iluminação` directly to `light`/`switch` entities and also apply `Exterior` to outdoor circuits.
- Covers: apply `Cover` directly to `cover` entities.
- Climate: create one label per system, apply it to `climate` entities, and configure the system in Climate Options Flow.
- Do not label both groups and their members.
- Associate native areas and floors where applicable. Do not create artificial floors in an apartment.

Enable `lighting_auto: true`, `covers_auto: true`, and `climate_auto: true`. These options do not currently generate every view or all navigation. The installer still creates dashboards, subviews, and Navigation Paths.

The YAML example in the Portuguese section is equally applicable in English; all IDs and paths are illustrative and must be selected from the actual installation. Apartments may use ROOMS and OUTDOOR destinations backed by distinct area lists.

### Lighting V1.1.3

Provides global, indoor/outdoor, per-area, and per-floor counters. One Home Card entry may use global, one floor, or multiple distinct areas. Do not combine global or floor with other scopes. Multiple areas are added with duplicate protection. Active lighting uses amber and can highlight a navigation card.

### Covers V1.0.0

Provides global, area, and floor counts plus open, movement, availability, and known-position information. Home Card uses blue for open covers, arrows and counts for movement, orange for errors, and hides indicators when total is zero. Incomplete data is not treated as zero. Covers has no native outdoor scope. Use global, one floor, or multiple distinct areas without combining global/floor with other scopes.

### Climate V1.0.0

Discovers systems automatically by `system_id`; presentation is per system, never per room. Name, icon, order, and `show_active_count` come from the integration. The card uses aggregate status and `tone`, supports a Navigation Path per `system_id`, hides empty systems without errors, and shows conflicts or missing labels. It does not infer thermal activity or send HVAC commands.

Colors: amber for heating, blue for cooling, gold for standby, green for fan, turquoise for drying, gray for off, and red for errors. The optional count shows active/total zones and marks partial evidence.

### Precedence and backward compatibility

- Global Lighting: manual `interior_count`/`exterior_count` wins; selected `lighting_scopes` wins on each area card.
- Covers: manual `cover_count` wins; automatic scopes are used when it is absent.
- Climate: `climate_auto: true` replaces manual presentation without deleting legacy `climates`/`climate`. Disabling it restores manual mode. There is no automatic fallback when the integration is absent.
- `climate_paths` maps persistent `system_id` values to Navigation Paths.

### Update and rollback

Save the previous JavaScript and YAML. Copy V0.2.4 JavaScript, update the cache-buster to `?v=0.2.4`, reload the frontend, and verify console, editor, counters, paths, and states. To roll back, restore the previous file, resource URL, and YAML. No HACS card release exists at this stage.
