# Tech@Home Home Card

Premium responsive Home Assistant dashboard by Tech@Home — Quiet Luxury UI.

**Estado:** V0.1.4 — protótipo LAB com validação funcional parcial; responsividade multi-dispositivo pendente.

Custom card para a página principal de smartphones e tablets, complementar ao Tech@Home Room Card. Uma configuração por habitação, um código central, sem entidades de clientes hardcoded.

## Documentação
- [Especificação funcional](docs/PRODUCT_SPECIFICATION.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Arquitetura](docs/ARCHITECTURE.md)
- [Plano de testes LAB](docs/LAB_TEST_PLAN.md)
- [Distribuição e replicação](docs/DEPLOYMENT.md)
- [Roadmap](ROADMAP.md)
- [Changelog](CHANGELOG.md)

## Princípios
Quiet Luxury V8 — Universal Layout: página inicial simples, sem fotografias, com estados dinâmicos e navegação rápida. Layout adaptável à largura e altura; sem scroll quando o conteúdo cabe com legibilidade e segurança, com fallback para scroll quando necessário.

Navegação por áreas agregadas configuráveis: DIVISÕES em apartamentos e moradias térreas, pisos em moradias multipiso, EXTERIOR quando aplicável (incluindo varandas e terraços). Sistemas na barra superior nativa HA; sem barra inferior própria. Não exige seleção de tipologia.

Desenvolvimento isolado no Tech@Home LAB, com entidades reais selecionadas no editor visual, sem IDs ou divisões predefinidos. Não destinado aos NSPanel. Distribuição futura via GitHub/HACS. Licença e condições de distribuição por definir.

## Instalação LAB
Copiar `techathome-home-card.js` desta branch para `/config/www/techathome/` e registar `/local/techathome/techathome-home-card.js?v=0.1.4` como módulo JavaScript. Adicionar `type: custom:techathome-home-card` numa vista panel independente. Configurar no editor visual. Não é uma release HACS.
