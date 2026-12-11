# Arquitetura proposta

Um custom card Lovelace (custom:techathome-home-card) numa vista panel para a Home. Código centralizado, módulos internos independentes: header, comfort/history, summary, access, floors, alerts, systems/navigation. Sem dependências obrigatórias de Mushroom, card-mod ou outros custom cards.

## Layout
CSS Grid/Flexbox, clamp(), ResizeObserver, container queries quando suportadas, altura dinâmica disponível e safe-area insets. Medir o espaço real considerando frontend HA e Companion, não assumir 100dvh como altura útil. Usar breakpoints de largura e altura; preservar dimensões mínimas dos controlos; permitir scroll se conteúdo não couber. Sem alterações globais destrutivas ao DOM do HA.

## Dados e ações
Configuração por instalação via setConfig e estado hass; separar configuração, resolução de entidades, renderização e ações. Reutilizar sensores/templates existentes e grupos para atividade dos pisos. Lidar com estados unknown/unavailable, entidades ausentes e reconexão. Histórico via interface HA suportada a validar; limitar pedidos, atualizar de forma eficiente e cancelar/ignorar respostas obsoletas. Navegação para paths configuráveis; comandos via ações/serviços HA com permissões existentes. Não armazenar credenciais, tokens ou dados de clientes no repositório.

## Navegação
A Home contém barra inferior; persistência entre vistas é requisito a validar, não capacidade já implementada. Avaliar componente reutilizável nas vistas ou outra arquitetura suportada sem acoplamento frágil ao frontend. Não confundir seleção da vista com estado funcional do sistema.

## Configuração
Definir schema versionado após inventário LAB, com campos opcionais, validação e migração compatível. Editor visual como objetivo. Isolar a vista LAB do dashboard diário. Estratégia técnica sujeita a testes com versões reais do HA e dispositivos.
