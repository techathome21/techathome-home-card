# Especificação funcional — V1.0 (objetivo)

Baseline: Quiet Luxury V7 — Universal Layout, acordada em dezembro de 2026. Destino: smartphones e tablets (vertical/horizontal), não NSPanel.

## Página principal
- Cabeçalho: marca, saudação, meteorologia e temperatura EXTERIOR; estado explícito do alarme, se configurado.
- Conforto: temperatura INTERIOR atual e histórico real do mesmo sensor, período configurável (24h como proposta inicial). Estado da climatização junto da temperatura; distinguir modo selecionado de atividade real.
- Resumo: contagens de luzes interiores e exteriores ligadas e estores/blackouts abertos. Reutilizar os templates e grupos já existentes nas instalações.
- Acessos: botões circulares com nome, comando configurável e estado físico apenas quando há sensor. Não inferir porta aberta/fechada do estado de um relé. Evitar comandos involuntários; ações sensíveis com confirmação configurável.
- Áreas de navegação: número variável; cada área pode representar uma divisão, piso, garagem, anexo ou exterior; navegação por toque, sem comando de iluminação. Destaque âmbar se algum interruptor de iluminação associado estiver ligado. Contadores opcionais de luzes ligadas e estores abertos; zero não significa indisponível. Nome, ícone, caminho, entidade de iluminação, contadores opcionais e ordem configuráveis. Destaque ativo opcional. Suporte nativo a apartamentos sem pisos, moradias e configurações híbridas, sem seletor obrigatório de tipologia.
- Sistemas opcionais: climatização, alarme, CCTV; barra inferior com Casa e atalhos configuráveis. Estado dinâmico, navegação para vistas próprias; nenhum stream na Home.
- Avisos contextuais apenas quando relevantes e fundamentados em entidades configuradas: alarme disparado, acesso aberto, equipamento indisponível. Não alegar disponibilidade de vídeo apenas com base no estado da entidade camera.

## Configuração
Editor visual HA como objetivo V1.0: seleção de entidades, nomes, ícones, caminhos, ordem, cores e módulos opcionais. Não exigir nomes de entidades padronizados nem novos templates obrigatórios. Não apresentar dados fictícios como reais.

## Critérios de aceitação
Uma única configuração por instalação para smartphone/tablet, independentemente da tipologia; conteúdo essencial acessível; sem scroll nas dimensões normais suportadas, fallback seguro em espaço insuficiente. Compatibilidade com Room Card; nenhuma alteração manual ao código para replicação. Meta de configuração de cinco minutos em cliente previamente preparado, a medir no LAB.
