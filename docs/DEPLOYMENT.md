# Distribuição e replicação

Repositório central privado durante desenvolvimento. GitHub/HACS são o objetivo de distribuição, não uma instalação atualmente disponível. Antes de publicar, definir licença, visibilidade e método de acesso compatível com HACS para os clientes; nunca distribuir tokens pessoais.

## Fluxo
1. Preparar grupos, sensores e vistas do cliente segundo infraestrutura já existente.
2. Em LAB, copiar JS para www e registar como módulo com versão na query string. Para clientes, aguardar distribuição validada.
3. Criar vista panel Casa e adicionar cartão. Criar vistas principais opcionais de sistemas com ícones na barra superior HA e subvistas para áreas agregadas.
4. Selecionar entidades, acessos opcionais, áreas, entidades de sistemas e caminhos no editor visual.
5. Validar estados, comandos e layout nos dispositivos.
6. Registar versão instalada e procedimento de rollback.

O integrador escolhe livremente as áreas de navegação: DIVISÕES (agregado), pisos ou destinos agregados híbridos; EXTERIOR inclui varandas e terraços. Não é necessário criar pisos artificiais num apartamento.

Configuração independente do código, sem IDs de clientes no source. Atualizações devem preservar configuração; testar migrações e regressões no LAB antes de distribuir. Publicar changelog e instruções de instalação/rollback por release. Artefacto JS, hacs.json e workflow de release serão definidos quando existir implementação validada.

## Atualização V0.2.4

Guardar YAML e JS anterior; substituir JS pelo ficheiro da referência V0.2.4; usar query `?v=0.2.4` no recurso, recarregar frontend. Configurar etiquetas diretamente nas entidades e os sistemas no Options Flow Climate. Ativar as integrações no editor e escolher scopes de iluminação/estores e paths. Ver [guia](NATIVE_INTEGRATIONS.md). Para rollback, restaurar JS/recurso anterior e YAML se necessário. HACS do cartão ainda não validado.
