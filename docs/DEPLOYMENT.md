# Distribuição e replicação / Deployment and replication

## Português

O repositório permanece privado durante o desenvolvimento. GitHub/HACS são objetivos futuros de distribuição, não métodos atualmente validados para o Home Card. Antes de publicar, definir licença, visibilidade e um método de acesso compatível com HACS; nunca distribuir tokens pessoais.

### Instalação LAB

1. Prepare grupos, sensores e vistas do cliente segundo a infraestrutura existente.
2. Copie `techathome-home-card.js` para `/config/www/techathome/`.
3. Registe `/local/techathome/techathome-home-card.js?v=0.2.4` como módulo JavaScript.
4. Crie uma vista `panel` Casa e adicione o cartão.
5. Crie vistas opcionais de sistemas na barra superior nativa e subvistas para destinos agregados.
6. Configure entidades, acessos, áreas, integrações e paths no editor visual.
7. Valide estados, comandos e layout nos dispositivos e registe a versão instalada.

O integrador escolhe livremente DIVISÕES, pisos, garagem, anexo, EXTERIOR ou destinos híbridos. Varandas e terraços podem integrar EXTERIOR. Não é necessário criar pisos artificiais num apartamento.

### Atualização V0.2.4

Guarde o YAML e JavaScript anteriores. Substitua o JavaScript pelo ficheiro V0.2.4 e altere a query do recurso para `?v=0.2.4`. Recarregue o frontend, verifique a consola e confirme editor, contadores, paths, estados e integrações automáticas. A configuração deve permanecer independente do código e sem IDs de clientes no source.

### Rollback

Restaure o JavaScript anterior e o URL de recurso com o cache-buster anterior. Restaure o YAML guardado se a configuração tiver sido alterada. Recarregue o frontend e confirme navegação, estados e comandos. O rollback do Home Card não altera as integrações Tech@Home instaladas.

### Limitações de distribuição

Não existe `hacs.json`, workflow de release nem licença definida para distribuição do Home Card. A instalação e atualização HACS permanecem pendentes. Não publicar uma release stable de V0.2.4.

## English

The repository remains private during development. GitHub/HACS are future distribution goals, not currently validated Home Card installation methods. Before publication, define licensing, visibility, and a HACS-compatible access method; never distribute personal tokens.

### LAB installation

1. Prepare customer groups, sensors, and views using the existing installation infrastructure.
2. Copy `techathome-home-card.js` to `/config/www/techathome/`.
3. Register `/local/techathome/techathome-home-card.js?v=0.2.4` as a JavaScript module.
4. Create a Home `panel` view and add the card.
5. Create optional system views in the native top bar and subviews for aggregate destinations.
6. Configure entities, access controls, areas, integrations, and paths in the visual editor.
7. Validate states, commands, and layout on target devices and record the installed version.

The installer may freely choose ROOMS, floors, garage, annex, OUTDOOR, or hybrid destinations. Balconies and terraces may belong to OUTDOOR. An apartment does not require artificial floors.

### V0.2.4 update

Save the previous YAML and JavaScript. Replace the JavaScript with V0.2.4 and update the resource query to `?v=0.2.4`. Reload the frontend, inspect the console, and confirm the editor, counters, paths, states, and automatic integrations. Configuration must remain independent from code and customer IDs must not enter the source.

### Rollback

Restore the previous JavaScript and resource URL with its former cache-buster. Restore saved YAML if configuration changed. Reload the frontend and verify navigation, states, and commands. Rolling back Home Card does not modify installed Tech@Home integrations.

### Distribution limitations

Home Card has no `hacs.json`, release workflow, or defined distribution license. HACS installation and updates remain pending. Do not publish V0.2.4 as a stable release.
