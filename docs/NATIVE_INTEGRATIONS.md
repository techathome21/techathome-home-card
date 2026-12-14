# Home Card V0.2.4 — integração nativa

Referência LAB de 2026-12-14. Integrações independentes: [Lighting V1.1.3](https://github.com/techathome21/techathome-lighting), [Covers V1.0.0](https://github.com/techathome21/techathome-covers), [Climate V1.0.0](https://github.com/techathome21/techathome-climate).

## Preparação
Etiquetar diretamente entidades light/switch com Iluminação, adicionar Exterior às exteriores; cover com Cover; climate com a etiqueta do sistema configurado nas opções Climate. Não etiquetar grupos e os seus membros simultaneamente. Associar áreas e pisos nativos quando aplicável. Não criar pisos artificiais num apartamento.

## Exemplo de moradia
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
IDs e paths são ilustrativos; selecionar os reais no editor. Apartamentos podem usar DIVISÕES e EXTERIOR, com listas de áreas distintas. Lighting permite global/interior/exterior, piso ou múltiplas áreas; Covers permite global, piso ou múltiplas áreas (não possui scope exterior nativo). Nunca combinar piso ou global com outros âmbitos. Áreas vazias previamente descobertas podem continuar disponíveis nas integrações. Indicadores Covers com total zero são ocultados; dados incompletos não são tratados como zero.

## Precedência
- Lighting global: configuração manual interior_count/exterior_count prevalece; por cartão, lighting_scopes prevalece quando selecionado.
- Covers global e por cartão: cover_count manual prevalece; scopes automáticos usados na sua ausência.
- Climate: climate_auto true substitui apresentação manual, sem apagar climates/climate legado. Desativar auto recupera modo manual. Não há fallback automático quando a integração está ausente. Sistemas vazios sem erro são ocultados; conflitos/etiquetas em falta são mostrados quando os sensores existem.
- climate_paths: mapa opcional de system_id persistente para path de navegação; editar visualmente. Nome, ícone, ordem e opção de contagem vêm da integração.

## Estados
Lighting: atividade âmbar e destaque de fundo de navegação. Covers: azul para aberto, animação suave em movimento (respeita reduced motion), laranja para erros. Contador mostra abertos, setas e quantidades de movimento; indisponíveis e dados incompletos explícitos. Climate: uma linha por sistema; modo não implica atividade, usa status/tone da integração; aquecimento âmbar, arrefecimento azul, espera dourada, ventilação verde, desumidificação turquesa, off cinzento, erro vermelho. Contagem opcional active/total, indicada como confirmada se dados parciais. Não envia comandos HVAC.

## Atualização
Guardar JS e YAML anteriores. Copiar JS V0.2.4 para o caminho local já registado, alterar cache-buster para v=0.2.4, recarregar e verificar consola. Confirmar editor, contadores, caminhos e estados. Rollback: restaurar ficheiro/recurso anterior e configuração compatível. Sem release HACS do cartão nesta fase.
