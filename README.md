# Tech@Home Home Card

Premium responsive Home Assistant dashboard by Tech@Home — Quiet Luxury UI.

**Estado:** V0.2.4 — referência LAB aceite em 2026-12-14; não é uma release estável.

Custom card para a página principal de smartphones e tablets, complementar ao Tech@Home Room Card. Uma configuração por habitação, um código central, sem entidades de clientes hardcoded.

## Documentação
- [Especificação funcional](docs/PRODUCT_SPECIFICATION.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Arquitetura](docs/ARCHITECTURE.md)
- [Plano de testes LAB](docs/LAB_TEST_PLAN.md)
- [Distribuição e replicação](docs/DEPLOYMENT.md)
- [Roadmap](ROADMAP.md)
- [Changelog](CHANGELOG.md)
- [Configuração automática V0.2.4](docs/NATIVE_INTEGRATIONS.md)
- [Relatório de aceitação V0.2.4](docs/LAB_VALIDATION_0.2.4.md)

## Princípios
Quiet Luxury V8 — Universal Layout: página inicial simples, sem fotografias, com estados dinâmicos e navegação rápida. Layout adaptável à largura e altura; sem scroll quando o conteúdo cabe com legibilidade e segurança, com fallback para scroll quando necessário.

Navegação por áreas agregadas configuráveis: DIVISÕES em apartamentos e moradias térreas, pisos em moradias multipiso, EXTERIOR quando aplicável (incluindo varandas e terraços). Sistemas na barra superior nativa HA; sem barra inferior própria. Não exige seleção de tipologia.

Desenvolvimento isolado no Tech@Home LAB, com entidades reais selecionadas no editor visual, sem IDs ou divisões predefinidos. Não destinado aos NSPanel. Distribuição futura via GitHub/HACS. Licença e condições de distribuição por definir.

## Instalação LAB
Copiar `techathome-home-card.js` desta branch para `/config/www/techathome/` e registar `/local/techathome/techathome-home-card.js?v=0.2.4` como módulo JavaScript. Adicionar `type: custom:techathome-home-card` numa vista panel independente. Configurar no editor visual. Não é uma release HACS.

## Integrações nativas opcionais

Lighting V1.1.3, Covers V1.0.0 e Climate V1.0.0. Ativar `lighting_auto: true`, `covers_auto: true` e `climate_auto: true` no editor ou YAML. Selecionar âmbitos de navegação para iluminação/estores; climatização é agregada por sistema, nunca por zona na Home. Configuração manual continua disponível. Ver [guia](docs/NATIVE_INTEGRATIONS.md).
