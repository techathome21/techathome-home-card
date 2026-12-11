# Plano de validação LAB

Estado inicial: todos os testes pendentes. Não são resultados de execução.

## Preparação
- [ ] Inventariar entidades reais e paths das vistas.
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
- [ ] LAB real: apartamento, navegação direta para divisões, sem qualquer piso obrigatório.
- [ ] Configuração simulada de moradia: áreas por piso com grupos agregados.
- [ ] Configuração híbrida: pisos, divisões, garagem e exterior na mesma lista.
- [ ] Testar grelha com 1, 2, 4, 6, 8, 9, 12 e mais áreas, nomes longos e mudança de orientação.
- [ ] Segunda configuração com nomes/quantidades de entidades diferentes.
- [ ] Instalação limpa e atualização via HACS quando distribuição estiver preparada.
- [ ] Medir tempo de configuração (meta 5 min em cliente preparado).
- [ ] Registar evidências, versão, resultado, regressão e limitações. Bloquear release estável perante falhas críticas.
