# Home Card v1.0.1-rc.1 — Acessos

Registo histórico do candidato LAB RC.1, aceite pelo integrador. Baseline anterior: v1.0.0. Promoção v1.0.1 autorizada, com exceção documentada em [RELEASE_NOTES.md](../RELEASE_NOTES.md).

## Alteração

O campo existente `state_entity` continua a fornecer somente o estado visual. O campo opcional `icon_open` permite escolher um ícone alternativo no editor visual. O campo `entity` e a confirmação de acionamento mantêm-se inalterados.

```yaml
accesses:
  - name: Portão Garagem
    icon: mdi:gate
    icon_open: mdi:gate-open
    entity: switch.portao_garagem
    state_entity: binary_sensor.portao_garagem_contact
```

Para sensores binários com device_class door, garage_door, opening ou window, on = Aberto e off = Fechado. Para um sensor binário sem device_class, escolher explicitamente icon_open permite usar essa semântica; não se aplica a sensores com outra classe conhecida. Estados open/closed também são apresentados em português; opening/closing, locked/unlocked, unknown e unavailable têm traduções. Sem icon_open, mantém-se o ícone original; sem state_entity, não se apresenta informação secundária. Um estado arbitrário não reconhecido conserva o texto original.

## Validação LAB antes de publicar uma pre-release

- Guardar o JS, recurso Lovelace e YAML anteriores.
- Testar o JS candidato como recurso module num dashboard de LAB, substituindo temporariamente o recurso anterior (nunca carregar as duas versões simultaneamente). Confirmar a versão na consola e limpar cache.
- Validar nome, ícones e estado em português; alternar contacto físico em condições seguras.
- Verificar sensor sem classe, sensor de outra classe, sensor desconhecido/indisponível, ausência do sensor e ausência do ícone alternativo; sem mensagens enganosas.
- Confirmar seleção, edição, limpeza e persistência de icon_open no editor visual; reabrir o editor e verificar YAML.
- Cancelar o comando; confirmar que não é enviado. Com o ambiente físico desimpedido, confirmar comando autorizado e estado independente, incluindo conta não administradora.
- Repetir em smartphone/tablet e validar restantes secções, navegação e rollback para v1.0.0.

Testes Node locais: 16/16 PASS e sintaxe PASS. Os testes usam estados/mocks e não acionam equipamento físico. O integrador confirmou instalação manual, testes em vários dispositivos e após reinícios em 18/12/2026; não alegamos execução individual de todos os cenários. CI/HACS automático do RC PASS; teste real HACS prévio dispensado por exceção específica.
