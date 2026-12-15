# Tech@Home Home Card

Premium responsive Home Assistant dashboard by Tech@Home — Quiet Luxury UI.

**Version:** 1.0.0-rc.3 · **Status:** LAB accepted 2026-12-15; production preparation, not stable.

## Português

### Apresentação

Custom card para a página principal de smartphones e tablets, complementar ao Tech@Home Room Card. Uma configuração por habitação, um código central e nenhum identificador de cliente hardcoded. Não se destina a NSPanel.

Quiet Luxury V8 — Universal Layout privilegia uma página inicial simples, sem fotografias, com estados dinâmicos e navegação rápida. O layout adapta-se à largura e altura; evita scroll quando o conteúdo cabe com legibilidade e segurança e mantém um fallback com scroll quando necessário.

### Instalação LAB

1. Copie `techathome-home-card.js` desta branch para `/config/www/techathome/`.
2. Registe `/local/techathome/techathome-home-card.js?v=1.0.0-rc.3` como recurso JavaScript do tipo módulo.
3. Crie uma vista `panel` independente e adicione `type: custom:techathome-home-card`.
4. Configure o cartão no editor visual ou em YAML.

A RC.3 ainda não é uma release HACS; consultar os critérios de produção. Antes de atualizar, guarde o JavaScript e YAML atuais. Para rollback, restaure ambos e o cache-buster anterior.

### Integrações nativas opcionais

O cartão integra Tech@Home Lighting V1.1.3, Covers V1.0.1 e Climate V1.0.1. Ative os mecanismos automáticos disponíveis:

```yaml
lighting_auto: true
covers_auto: true
climate_auto: true
```

Estes parâmetros não significam que todas as vistas e toda a navegação sejam geradas automaticamente. O integrador continua a definir o dashboard, subvistas e Navigation Paths. A configuração manual permanece retrocompatível.

- Lighting: contadores globais, interior/exterior, áreas, pisos e múltiplas áreas.
- Covers: contadores globais, áreas e pisos; abertura, movimento e indisponibilidades; ocultação sem estores.
- Climate: descoberta por sistema, nome/ícone/ordem configurados na integração, estado agregado, contador opcional e Navigation Path por sistema; sistemas vazios são ocultados sem erro.

Consulte [Integrações nativas](docs/NATIVE_INTEGRATIONS.md) para configuração, precedência e estados.

### Design e navegação

Layout universal para smartphones e tablets, com navegação nativa do Home Assistant e sem barra inferior própria. Iluminação usa âmbar, estores azul e estados térmicos cores dinâmicas. Alarmes e indisponibilidades têm indicadores explícitos. Superfícies transparentes e `backdrop-filter` criam o efeito de vidro Quiet Luxury, com comportamento responsivo e respeito por movimento reduzido.

### Documentação

- [RC.3 — validação e preparação de produção / readiness](docs/RELEASE_READINESS_RC3.md)

- [Especificação funcional](docs/PRODUCT_SPECIFICATION.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Arquitetura](docs/ARCHITECTURE.md)
- [Instalação e rollback](docs/DEPLOYMENT.md)
- [Plano de testes LAB](docs/LAB_TEST_PLAN.md)
- [Integrações nativas](docs/NATIVE_INTEGRATIONS.md)
- [Relatório LAB V0.2.4](docs/LAB_VALIDATION_0.2.4.md)
- [Roadmap](ROADMAP.md)
- [Changelog](CHANGELOG.md)

## English

### Overview

Custom Home page card for smartphones and tablets, complementary to Tech@Home Room Card. It uses one configuration per home, one central codebase, and no hardcoded customer identifiers. It is not intended for NSPanel.

Quiet Luxury V8 — Universal Layout provides a simple photo-free home page with dynamic states and fast navigation. The layout adapts to available width and height, avoids scrolling where content fits safely and legibly, and falls back to scrolling when required.

### LAB installation

1. Copy `techathome-home-card.js` from this branch to `/config/www/techathome/`.
2. Register `/local/techathome/techathome-home-card.js?v=1.0.0-rc.3` as a JavaScript module resource.
3. Create a dedicated `panel` view and add `type: custom:techathome-home-card`.
4. Configure the card through the visual editor or YAML.

RC.3 is not a HACS release yet; see production gates. Before updating, save the current JavaScript and YAML. To roll back, restore both and the previous cache-buster.

### Optional native integrations

The card integrates Tech@Home Lighting V1.1.3, Covers V1.0.1, and Climate V1.0.1. Enable the available automatic mechanisms with `lighting_auto: true`, `covers_auto: true`, and `climate_auto: true`.

These flags do not mean every view and all navigation are currently generated automatically. The installer still defines the dashboard, subviews, and Navigation Paths. Manual configuration remains backward compatible.

- Lighting: global, indoor/outdoor, area, floor, and multiple-area counters.
- Covers: global, area, and floor counters; open, movement, and availability indicators; hidden when no covers exist.
- Climate: system-based discovery, configured names/icons/order, aggregate state, optional active-zone count, and Navigation Path per system; empty systems are hidden without errors.

See [Native integrations](docs/NATIVE_INTEGRATIONS.md) for configuration, precedence, and state semantics.

### Design and navigation

Universal smartphone/tablet layout with native Home Assistant navigation and no custom bottom bar. Lighting uses amber, covers blue, and thermal states dynamic colors. Alarms and unavailable states have explicit indicators. Transparent surfaces and `backdrop-filter` provide the Quiet Luxury glass effect, with responsive behavior and reduced-motion support.

### Documentation

The documents linked in the Portuguese section are bilingual and cover product behavior, design, architecture, deployment, validation, native integrations, roadmap, and history.
