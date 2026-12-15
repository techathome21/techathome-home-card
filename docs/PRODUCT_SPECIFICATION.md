# Especificação funcional — V1.0 (objetivo)

Baseline: Quiet Luxury V8 — Universal Layout, acordada em dezembro de 2026. Destino: smartphones e tablets (vertical/horizontal), não NSPanel.

## Página principal
- Cabeçalho: marca, saudação, meteorologia e temperatura EXTERIOR; estado explícito do alarme, se configurado.
- Conforto: temperatura INTERIOR atual e histórico real do mesmo sensor, período configurável (24h como proposta inicial). Estado da climatização junto da temperatura; distinguir modo selecionado de atividade real.
- Resumo: contagens de luzes interiores e exteriores ligadas e estores/blackouts abertos. Reutilizar os templates e grupos já existentes nas instalações.
- Acessos: secção inteiramente opcional (incluindo título), botões circulares com nome, comando configurável e estado físico apenas quando há sensor. Não inferir porta aberta/fechada do estado de um relé. Evitar comandos involuntários; ações sensíveis com confirmação configurável.
- Áreas de navegação: número variável; cada área representa um destino agregado: DIVISÕES, piso, garagem, anexo ou EXTERIOR (inclui varandas e terraços); navegação por toque, sem comando de iluminação. Destaque âmbar se algum interruptor de iluminação associado estiver ligado. Contadores opcionais de luzes ligadas e estores abertos; zero não significa indisponível. Nome, ícone, caminho, entidade de iluminação, contadores opcionais e ordem configuráveis. Destaque ativo opcional. Suporte nativo a apartamentos sem pisos, moradias e configurações híbridas, sem seletor obrigatório de tipologia.
- Sistemas opcionais: climatização, alarme, CCTV; vistas configuradas no dashboard HA com atalhos na barra superior nativa, sem barra inferior própria. Estado dinâmico, navegação para vistas próprias; nenhum stream na Home.
- Avisos contextuais apenas quando relevantes e fundamentados em entidades configuradas: alarme disparado, acesso aberto, equipamento indisponível. Não alegar disponibilidade de vídeo apenas com base no estado da entidade camera.

## Configuração
Editor visual HA disponível em versão inicial, a aperfeiçoar até V1.0: seleção de entidades, nomes, ícones, caminhos, ordem, cores e módulos opcionais. Não exigir nomes de entidades padronizados nem novos templates obrigatórios. Não apresentar dados fictícios como reais.

## Critérios de aceitação
Uma única configuração por instalação para smartphone/tablet, independentemente da tipologia; conteúdo essencial acessível; sem scroll nas dimensões normais suportadas, fallback seguro em espaço insuficiente. Compatibilidade com Room Card; nenhuma alteração manual ao código para replicação. Meta de configuração de cinco minutos em cliente previamente preparado, a medir no LAB.

Módulos não configurados devem ser omitidos integralmente; entidades configuradas mas indisponíveis devem manter representação explícita. Não existem divisões, pisos, entidades ou caminhos predefinidos por cliente. O integrador cria as subvistas de Room Cards e associa os destinos agregados.

## English

# Functional specification — V1.0 objective

Baseline: Quiet Luxury V8 — Universal Layout, agreed in December 2026. Target devices are smartphones and tablets in portrait or landscape, not NSPanel.

### Home page

- Header: brand, greeting, weather and OUTDOOR temperature, plus explicit alarm state when configured.
- Comfort: current INDOOR temperature and real history from the same sensor; configurable period, initially 24 hours. Climate status sits beside temperature and distinguishes selected mode from reported activity.
- Summary: indoor/outdoor lights on and open cover/blackout counts, reusing existing installation templates and groups.
- Access: fully optional section, including its heading. Circular named buttons have a configurable command and show physical state only when a sensor exists. Never infer door position from a relay. Sensitive actions may require confirmation.
- Navigation areas: a variable number of aggregate destinations such as ROOMS, a floor, garage, annex, or OUTDOOR. Touch navigates and never controls lighting. Amber indicates associated lighting activity; light and cover counts are optional. Zero is distinct from unavailable. Names, icons, paths, entities, counters, order, and optional active highlighting are configurable. Apartments, single-floor homes, multi-floor homes, and hybrid layouts require no dwelling-type selector.
- Optional systems: climate, alarm, and CCTV use installer-created HA views and the native top bar. The card has no bottom navigation bar and loads no camera stream on Home.
- Contextual warnings appear only when supported by configured entities. Camera state alone must not be presented as proof of video availability.

### Configuration and acceptance

The initial visual editor supports entities, names, icons, paths, order, colors, and optional modules and must evolve with backward compatibility. It must not require standardized entity names or fabricate data.

One configuration must support phones and tablets across dwelling types. Essential content remains reachable, avoids scroll at normal supported sizes, and uses safe scroll fallback in constrained space. The target is five-minute configuration on a prepared customer installation, to be measured in the LAB. Unconfigured modules are omitted; configured unavailable entities remain explicit. Customer rooms, floors, entities, and paths are never hardcoded. The installer creates Room Card subviews and associates aggregate destinations.
