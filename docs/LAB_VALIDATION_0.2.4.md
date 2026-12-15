# Home Card V0.2.4 — aceitação LAB

2026-12-14. Código de referência: 11dff694f780b0eb8fcb32e98d146c95bdf234dd. Branch lab/v0.1.0.

| Área | Evidência |
|---|---|
| Lighting V0.2.2 | Operador confirmou atualização; 11 testes sintéticos de scopes/floors passaram |
| Covers V0.2.3 | 14 testes sintéticos passaram; captura e aceitação confirmaram apresentação horizontal, contador global e interior, coexistência com iluminação e clima |
| Climate V0.2.4 | 14 testes sintéticos passaram; sintaxe JavaScript verificada |
| Climate em HA | Operador confirmou instalação coerente com esperado e reconhecimento automático de novo climate |
| Compatibilidade manual | Testes sintéticos de preservação/alternância e ausência de integração; não ensaio completo de migração HA |

Os testes sintéticos V0.2.4 cobriram ordem, sistemas vazios, etiqueta em falta, conflitos, contagem, contagem opcional, navegação, disponibilidade parcial, contadores inválidos, indisponível, modo manual, modo automático exclusivo, ausência de integração e preservação da configuração anterior. Não são testes de browser ou HA automatizados.

A aceitação geral não prova individualmente todas as combinações. Permanecem por verificar: navegação automática por sistema em browser, transições de indisponibilidade/conflito, editor em múltiplos dispositivos, layouts verticais e ecrãs curtos, reconexão, testes de comandos de acesso, instalação HACS e replicação alargada. Home Card continua LAB; não há promoção stable neste passo. Não incluir identificadores de clientes, capturas privadas ou credenciais no repositório.

## English

# Home Card V0.2.4 — LAB acceptance

Date: 2026-12-14. Functional code reference: `11dff694f780b0eb8fcb32e98d146c95bdf234dd`. Branch: `lab/v0.1.0`.

| Area | Evidence |
|---|---|
| Lighting V0.2.2 | Operator confirmed the update; 11 synthetic scope/floor tests passed |
| Covers V0.2.3 | 14 synthetic tests passed; screenshot and acceptance confirmed horizontal presentation, global/indoor counters, and coexistence with lighting and climate |
| Climate V0.2.4 | 14 synthetic tests passed; JavaScript syntax checked |
| Climate in HA | Operator confirmed expected installation and automatic discovery of a new climate entity |
| Manual compatibility | Synthetic preservation/toggle/absent-integration tests; no complete live HA migration test |

The synthetic V0.2.4 tests covered ordering, empty systems, missing labels, conflicts, counts, optional counts, navigation, partial availability, invalid counters, unavailable state, manual mode, exclusive automatic mode, missing integration, and preservation of previous configuration. They are not automated browser or Home Assistant tests.

General acceptance does not prove every combination. Browser navigation per system, availability/conflict transitions, the editor on multiple devices, vertical/short layouts, reconnect behavior, access-command tests, HACS installation, and wider replication remain pending. Home Card remains LAB and is not promoted to stable. Never add customer identifiers, private screenshots, or credentials to the repository.
