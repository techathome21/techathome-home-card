# Tech@Home Home Card

![Tech@Home](assets/logo.png)

**Release candidate / Candidato a release:** `1.0.0-rc.4`

Visão geral Quiet Luxury da casa, com descoberta nativa e configuração mínima. The card aggregates weather, outdoor temperature, lighting, covers, climate and alarm information while preserving legacy manual configuration.

## Funcionalidades / Features

- Contadores automáticos e configuração manual retrocompatível.
- Meteorologia dinâmica, temperatura exterior e histórico térmico.
- Resumo de iluminação, estores, climatização e alarme.
- Indicadores navegáveis com paths opcionais e editor visual.
- Custom element preservado: `techathome-home-card`.

## Arquitetura / Architecture

O cartão consulta estados e registos nativos do Home Assistant; não contém IDs de clientes. As integrações Tech@Home Lighting, Covers, Climate e Alarm continuam independentes. As vistas e Navigation Paths são criados manualmente pelo integrador; esta release não gera dashboards.

## Pré-requisitos / Prerequisites

Home Assistant com recursos frontend JavaScript `module`. A fonte RC.3 foi funcionalmente aceite pelo integrador em LAB em 2026-12-15, incluindo utilização por conta não administradora. Isso não equivale a testes automatizados ou instalação HACS independente.

## Instalação HACS / HACS installation

O repositório está privado e não possui licença de distribuição explícita; HACS exige repositório público. Até estes gates serem resolvidos, usar apenas instalação autorizada/manual. Depois, adicionar `https://github.com/techathome21/techathome-home-card` como repositório personalizado **Dashboard**, instalar uma release e recarregar o frontend.

## Instalação manual / Manual installation

Copiar `techathome-home-card.js` para `/config/www/`, adicionar `/local/techathome-home-card.js` como recurso `module` e limpar o cache.

```yaml
type: custom:techathome-home-card
title: TECH@HOME
lighting_auto: true
covers_auto: true
climate_auto: true
interior_path: /dashboard-casa/luzes-interior
exterior_path: /dashboard-casa/luzes-exterior
covers_path: /dashboard-casa/estores
grid_options:
  columns: full
```

Paths inválidos ou ausentes mantêm o indicador informativo. Configuração manual legada permanece suportada. Usar labels em entidades finais; grupos sobrepostos podem atuar fora do âmbito esperado.

## Troubleshooting

Se o cartão não surgir, confirmar filename, URL e tipo `module`, consola do browser e cache. Para contadores vazios, confirmar labels/registos e permissões. Para navegação, usar paths internos iniciados por `/`.

## Upgrade e rollback

Guardar o JS e YAML atuais. Para rollback, selecionar uma release anterior no HACS ou restaurar o ficheiro anterior e o cache-buster. Não remover o Room Card clássico nem as integrações existentes.

## Limitações conhecidas / Known limitations

- Repositório privado: incompatível com distribuição HACS convencional.
- Sem licença explícita: validação HACS oficial bloqueada até decisão do proprietário.
- Browser/Playwright, matriz de dispositivos e HACS real ainda pendentes.
- Geração automática de dashboards fora do âmbito.

Related: [Room Card](https://github.com/techathome21/techathome-room-card), [Lighting](https://github.com/techathome21/techathome-lighting), [Covers](https://github.com/techathome21/techathome-covers), [Climate](https://github.com/techathome21/techathome-climate).

## Licença / License

Nenhuma licença de distribuição foi definida neste repositório. All rights remain with the copyright holder until an explicit license is added.
