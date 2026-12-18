# 1.0.1 — Acessos

- Informação secundária em português e ícone alternativo opcional de abertura (`icon_open`) no editor visual.
- Preserva `entity`, `state_entity`, confirmação, serviço de comando e configurações existentes.
- Sensores de outras classes não são interpretados como abertura; estados arbitrários mantêm o texto original.
- Sem migração YAML ou dependências novas.

## Evidência e exceção autorizada

RC: `9e23cd5c9721cf0c1f611560dfa37e02058cc7b1`. O integrador confirmou em 18/12/2026 a instalação manual, funcionamento em vários dispositivos e após reinícios do Home Assistant. Testes Node e sintaxe passaram; [CI/HACS automático do RC](https://github.com/techathome21/techathome-home-card/actions/runs/50278528769) PASS.

Em 18/12/2026 o responsável Tech@Home autorizou explicitamente a opção B: promoção sem teste real prévio de instalação/atualização/rollback via HACS desta versão. A exceção não equivale a teste executado nem altera o procedimento de futuras releases. A v1.0.0 mantém-se como versão de rollback. Não foi declarada execução individual de todos os cenários do checklist ou teste separado de conta não administradora nesta versão.

## Atualização

Instalar v1.0.1 pelo HACS, recarregar o frontend e verificar a versão na consola. Se necessário, selecionar v1.0.0 pelo HACS ou restaurar o JS/recurso anterior. Manter um único recurso module para o custom element.
