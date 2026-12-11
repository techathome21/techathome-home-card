# Tech@Home Home Card

Premium responsive Home Assistant dashboard by Tech@Home — Quiet Luxury UI.

**Estado:** arquitetura acordada; preparação do LAB; sem versão instalável.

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
Quiet Luxury V7 — Universal Layout: página inicial simples, sem fotografias, com estados dinâmicos e navegação rápida. Layout adaptável à largura e altura; sem scroll quando o conteúdo cabe com legibilidade e segurança, com fallback para scroll quando necessário.

Navegação por áreas configuráveis: divisões em apartamentos, pisos em moradias ou combinação híbrida. Não exige seleção de tipologia.

Desenvolvimento isolado no Tech@Home LAB, com dados reais a mapear após preparação das entidades. Não destinado aos NSPanel. Distribuição futura via GitHub/HACS. Licença e condições de distribuição por definir.
