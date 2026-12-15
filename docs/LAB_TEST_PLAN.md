# Plano de validação LAB

Base atual: 0.2.4. Apenas os resultados explicitamente comunicados pelo integrador estão assinalados como validados; restantes testes pendentes.

## Preparação
- [ ] Registar configuração LAB sem exportar dados de cliente; selecionar entidades e paths no editor visual.
- [ ] Confirmar formato de contadores e membros dos grupos.
- [ ] Confirmar sensor interior e retenção de histórico.
- [ ] Criar dashboard independente techathome-home-lab, vista panel.
- [ ] Registar versão HA/frontend/Companion, dispositivo e viewport útil.

## Interface
- [ ] Android e iOS; tablet vertical/horizontal; rotação; browser e Companion.
- [ ] Dimensões compactas, normais e amplas; barras do sistema, notch e teclado.
- [ ] Sem scroll quando cabe; fallback acessível em ecrã curto, texto ampliado e muitas áreas/acessos.
- [ ] Sem clipping, sobreposição, botões inacessíveis; contraste e alvos de toque.
- [ ] Navegação Home/pisos/divisões/sistemas e regresso à página correta.

## Funcionalidade e robustez
- [ ] Comparar contadores com estados reais e verificar zero vs unknown/unavailable.
- [ ] Área ativa com qualquer luz ligada, inativo quando todas desligadas; toque apenas navega.
- [ ] Histórico real, lacunas, ausência de histórico e atualização.
- [ ] Comandos de acesso, confirmação e feedback de sensor físico; falha de serviço.
- [ ] Climatização: off/heat/cool e atividade efetiva, quando disponível.
- [ ] Alarme: desarmado, armado em casa/ausente, transições e disparado; testes seguros sem ativar sirenes reais sem preparação.
- [ ] CCTV: navegação, estado disponível quando suportado; nenhum stream carregado na Home.
- [ ] Alertas contextuais; sistemas opcionais; entidades removidas.
- [ ] Perda/reconexão HA, reinício, respostas atrasadas, navegação repetida, desmontagem do cartão.
- [ ] Editor visual, validação de configuração, preservação após atualização.

## Replicação e release
- [ ] LAB real: apartamento, navegação agregada DIVISÕES para subvista de Room Cards, sem qualquer piso obrigatório.
- [ ] Configuração simulada de moradia: áreas por piso com grupos agregados.
- [ ] Configuração híbrida: pisos e outras áreas agregadas, garagem e exterior na mesma lista.
- [ ] Testar grelha com 1, 2, 4, 6, 8, 9, 12 e mais áreas, nomes longos e mudança de orientação.
- [ ] Segunda configuração com nomes/quantidades de entidades diferentes.
- [ ] Instalação limpa e atualização via HACS quando distribuição estiver preparada.
- [ ] Medir tempo de configuração (meta 5 min em cliente preparado).
- [ ] Registar evidências, versão, resultado, regressão e limitações. Bloquear release estável perante falhas críticas.

## Resultados reportados pelo integrador
- [x] V0.1.3: barra superior nativa HA e eliminação da inferior.
- [x] V0.1.3: seletor de ícones e Navigation Path.
- [x] V0.1.4: prefixo do alarme e tradução meteorológica.

## Próxima ronda — responsividade V0.2.4
| Cenário | Resultado |
|---|---|
| Smartphone Android/iOS vertical e horizontal | Pendente |
| Tablet vertical e horizontal | Pendente |
| Barra HA visível; browser e Companion | Pendente |
| Sem acessos; DIVISÕES + EXTERIOR | Pendente |
| Só DIVISÕES; sem exterior | Pendente |
| Moradia multipiso com acessos | Pendente |
| Texto ampliado / ecrã curto: scroll de segurança | Pendente |

Registar dispositivo, resolução/viewport CSS, orientação, versão frontend, captura e presença de scroll/clipping. Não assumir aprovação a partir da sintaxe JavaScript.

## Aceitação posterior

Consultar [relatório V0.2.4](LAB_VALIDATION_0.2.4.md) para evidência de Lighting, Covers e Climate e limitações pendentes. Não assumir aprovação de todos os cenários a partir da aceitação funcional geral.

## English

# LAB validation plan

Current baseline: 0.2.4. Only results explicitly reported by the installer are marked as validated; all others remain pending.

### Preparation and interface

- [ ] Record the LAB configuration without exporting customer data; use a separate `techathome-home-lab` panel view.
- [ ] Record HA/frontend/Companion versions, device, usable viewport, and source sensor/history behavior.
- [ ] Test Android, iOS, browser, and Companion on phone/tablet portrait and landscape, including rotation, notches, system bars, keyboard, enlarged text, short screens, and many areas/access controls.
- [ ] Confirm safe no-scroll behavior where content fits and accessible scroll fallback otherwise, with no clipping, overlap, unreachable controls, or navigation regressions.

### Functionality and robustness

- [ ] Compare counters with real state and distinguish zero from unknown/unavailable.
- [ ] Verify area lighting highlights, cover movement/open indicators, real thermal history, and reported HVAC mode/action.
- [ ] Safely test access confirmation/feedback, alarm states, CCTV navigation without Home streaming, contextual alerts, optional systems, missing entities, reconnect/restart, delayed responses, repeated navigation, and card teardown.
- [ ] Verify editor validation and configuration preservation after update.

### Replication and release

- [ ] Test apartment, multi-floor home, and hybrid destinations; grids with 1, 2, 4, 6, 8, 9, 12, and more areas; long names; and a second installation with different entities.
- [ ] Validate clean installation and update through HACS only when distribution exists.
- [ ] Measure the five-minute configuration target on a prepared installation and record evidence, version, regressions, and limitations. Block stable release for critical failures.

Reported results: V0.1.3 native top bar, removed bottom bar, icon selector, and Navigation Path; V0.1.4 alarm prefix and Portuguese weather. See [V0.2.4 report](LAB_VALIDATION_0.2.4.md) for native integration evidence. General functional acceptance does not prove every individual scenario.
