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
