# Arquitetura proposta

Um custom card Lovelace (custom:techathome-home-card) numa vista panel para a Home. Código centralizado, módulos internos independentes: header, comfort/history, summary, access, areas, alerts, systems status / area navigation. Sem dependências obrigatórias de Mushroom, card-mod ou outros custom cards.

## Layout
CSS Grid/Flexbox, clamp(), ResizeObserver, container queries quando suportadas, altura dinâmica disponível e safe-area insets. Medir o espaço real considerando frontend HA e Companion, não assumir 100dvh como altura útil. Usar breakpoints de largura e altura; preservar dimensões mínimas dos controlos; permitir scroll se conteúdo não couber. Sem alterações globais destrutivas ao DOM do HA.

## Dados e ações
Configuração por instalação via setConfig e estado hass; separar configuração, resolução de entidades, renderização e ações. Reutilizar sensores/templates existentes e grupos para atividade das áreas. Lidar com estados unknown/unavailable, entidades ausentes e reconexão. Histórico via interface HA suportada a validar; limitar pedidos, atualizar de forma eficiente e cancelar/ignorar respostas obsoletas. Navegação para paths configuráveis; comandos via ações/serviços HA com permissões existentes. Não armazenar credenciais, tokens ou dados de clientes no repositório.

## Navegação
V8: a barra superior nativa HA gere Casa, Climatização, Alarme e CCTV, conforme as vistas configuradas pelo integrador. Não há barra inferior própria. Áreas agregadas apontam para subvistas; estas usam o retrocesso nativo. O card não manipula a barra HA. Não confundir seleção da vista com estado funcional do sistema.

## Configuração
Editor visual inicial já implementado. Evoluir schema com validação e migração compatível; navigation_path aceita fallback para path legado. Nenhum inventário de entidades é obrigatório no código. Isolar a vista LAB do dashboard diário. Estratégia técnica sujeita a testes com versões reais do HA e dispositivos.

## Modelo universal de navegação
Lista configurável de áreas, sem hierarquia de pisos obrigatória. Cada entrada representa um destino de navegação e os seus indicadores opcionais; representa uma área agregada: DIVISÕES, piso, EXTERIOR ou outra zona agregada configurada. Divisões individuais pertencem às vistas do cliente e aos Room Cards. Componente interno Area Card (em substituição de Floor Card), sem necessidade de custom card independente. O schema definitivo será definido após inventário LAB. A grelha adapta-se à quantidade de áreas e dimensões disponíveis; nenhuma área essencial fica escondida.

## Secções opcionais
Omitir módulos não configurados, incluindo o título ACESSOS quando a lista está vazia; manter indicação de indisponibilidade para entidades configuradas. Varandas e terraços integram EXTERIOR quando associados pelo integrador.

## Contrato implementado V0.2.4

Lighting e Covers resolvem sensores através de atributos de scope e IDs nativos; global/piso não se combinam com outros âmbitos, apenas áreas distintas podem ser somadas. Climate resolve system_id persistente e usa status/tone e contadores da integração, sem inferir atividade térmica. O modo automático é opt-in e independente em cada subsistema. Climate paths são indexados por system_id; modos manuais preservados. Sem comandos de controlo térmico na Home. Ver [guia de configuração](NATIVE_INTEGRATIONS.md).

## English

# Architecture

One `custom:techathome-home-card` Lovelace card runs in a Home `panel` view. The centralized codebase contains independent header, comfort/history, summary, access, area, alert, and system-status/navigation modules, with no required Mushroom, card-mod, or other custom-card dependency.

CSS Grid/Flexbox, `clamp()`, `ResizeObserver`, container queries where supported, safe-area insets, and real available height provide responsive layout. The card must not assume `100dvh`, reduce controls below safe dimensions, or perform destructive global HA DOM changes. Safe scrolling is allowed when content cannot fit.

Configuration enters through `setConfig`; live data enters through `hass`. Configuration, entity resolution, rendering, and actions remain separated. Unknown, unavailable, missing, reconnecting, and stale-response cases must be handled without credentials or customer data. Navigation uses configured paths and HA permissions. Native HA top navigation owns system views; the card has no bottom bar.

The configurable area list represents aggregate destinations rather than a mandatory floor hierarchy. Each Area Card may represent ROOMS, a floor, OUTDOOR, or another aggregate destination and points to installer-created Room Card subviews. Optional modules are omitted entirely when unconfigured.

In V0.2.4, Lighting and Covers resolve sensors by scope attributes and native IDs; global/floor scopes do not combine with other scopes, while distinct areas may be added. Climate resolves persistent `system_id` and consumes integration status, tone, and counters without inferring thermal activity. Automatic mode is opt-in per subsystem; manual configuration is preserved. Climate paths are keyed by `system_id`. Home Card sends no HVAC control commands. See [Native integrations](NATIVE_INTEGRATIONS.md).
