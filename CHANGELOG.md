# Changelog

### 1.0.1 — stable (2026-12-18)

- Promoção do RC.1 com alteração exclusiva de versão/metadados no JavaScript.
- Instalação manual, múltiplos dispositivos e reinícios HA aprovados pelo integrador.
- Exceção específica autorizada pelo responsável: teste real HACS prévio não executado; CI/HACS automático do RC PASS. Ver RELEASE_NOTES.md.

### 1.0.1-rc.1 — LAB (2026-12-18)

- Acessos: estado secundário em português e ícone alternativo opcional para abertura, preservando a entidade de comando e confirmação.
- Testes Node de apresentação, compatibilidade e acionamento com mocks; validação real e promoção pendentes.

### 1.0.0 — stable (2026-12-15)

- Integrator confirmed real HACS install, update, rollback and device validation.
- Promoted the qualified RC.5 runtime without additional functional changes.

### 1.0.0-rc.5 — final qualification (2026-12-15)

- Adopted the owner-approved MIT licence and public repository distribution.
- Added browser regression qualification and renewed HACS validation.
- Stable promotion remains conditioned on real HACS install/rollback and device validation.

### 1.0.0-rc.4 — distribution candidate (2026-12-15)

- Functional baseline remains RC.3; runtime changes are limited to version and production-facing description.
- Added HACS metadata, CI, regression tests and release documentation.
- Stable release remains blocked by repository visibility, licensing and real HACS/browser validation.

## Português

### 1.0.0-rc.3 — LAB (2026-12-15)

- Indicadores interativos e três Navigation Paths opcionais; editor visual; aceitação LAB.
- RC.2.1: espaçamento responsivo; RC.2: apenas indicação Exterior; RC.1: ícones meteorológicos e temperatura exterior com uma decimal.
- 0.2.5: editor inteligente, campos manuais ocultos quando substituídos por automáticos.

### 0.2.4 — LAB (2026-12-14)

- Native Climate: descoberta automática por `system_id`, estado, cor, ordem, ícone, contador opcional de zonas ativas e paths por sistema.
- Sistemas vazios sem erro são ocultados; diagnósticos permanecem visíveis. O modo automático substitui a apresentação manual sem apagar a configuração anterior.
- 14 testes JavaScript sintéticos e sintaxe reportados como aprovados; instalação e reconhecimento automático de novo climate aceites no LAB.
- Documentação bilingue consolidada. O JavaScript funcional permanece inalterado nesta consolidação.
- Referências documentais atualizadas para Covers V1.0.1 e Climate V1.0.1 após validação HACS/Hassfest; JavaScript inalterado.

### 0.2.3 — LAB

- Native Covers: global, pisos, áreas, múltiplas áreas, indicadores de movimento e indisponibilidade, configuração manual prioritária.
- 14 testes sintéticos reportados como aprovados; apresentação LAB aceite.

### 0.2.2 — LAB

- Native Lighting por piso, com IDs nativos estáveis, seleção exclusiva de piso/global ou múltiplas áreas.

### 0.2.1 — LAB

- Editor visual de climatização múltipla; normalização da configuração legada sem perda de compatibilidade.

### 0.2.0 — LAB

- Múltiplos sistemas de climatização; separação entre modo e atividade, navegação e contagem opcional.

### 0.1.9 — LAB

- Alarme: ícones e cores por estado, animação respeitando preferência por movimento reduzido.

### 0.1.8 — LAB

- Lighting: agregação de áreas distintas e proteção contra dupla contabilização.

### 0.1.7 — LAB

- Integração automática Lighting global interior/exterior e seleção de âmbitos por cartão.

### 0.1.4 — LAB

- Meteorologia em português de Portugal e prefixo do alarme, ambos confirmados no LAB.
- Mantém a base 0.1.3, sem alterações de layout ou comandos.

### 0.1.3 — LAB

- Recuperada a base completa 0.1.1, incluindo aparência, transparências e `backdrop-filter`.
- Quiet Luxury V8: remoção da barra inferior, seletores nativos de ícone e Navigation Path e compatibilidade com path anterior.

### 0.1.2 — LAB (descartada)

- Base incompleta, com regressão nas opções de aparência; substituída pela 0.1.3.

### 0.1.1 — LAB

- Base LAB com personalização de aparência.

### 0.1.0 — LAB

- Protótipo configurável com editor visual, estados, histórico, acessos e áreas.

## English

### 1.0.0-rc.3 — LAB (2026-12-15)

- Interactive summaries and three optional navigation paths, visual editor; LAB accepted.
- RC.2.1 responsive spacing; RC.2 Exterior caption only; RC.1 dynamic weather icons and one-decimal outdoor temperature.
- 0.2.5 smart editor hides superseded manual fields.

### 0.2.4 — LAB (2026-12-14)

- Native Climate: automatic discovery by `system_id`, status, color, order, icon, optional active-zone count, and per-system paths.
- Empty systems without errors are hidden while diagnostics remain visible. Automatic mode replaces manual presentation without deleting previous configuration.
- 14 synthetic JavaScript tests and syntax checks were reported as passed; installation and automatic discovery of a new climate entity were accepted in the LAB.
- Bilingual documentation consolidated. Functional JavaScript remains unchanged by this consolidation.
- Documentation references updated to Covers V1.0.1 and Climate V1.0.1 after HACS/Hassfest validation; JavaScript unchanged.

### 0.2.3 — LAB

- Native Covers: global, floor, area, and multiple-area support; movement and availability indicators; manual configuration takes precedence.
- 14 synthetic tests were reported as passed; LAB presentation accepted.

### 0.2.2 — LAB

- Native Lighting by floor with stable native IDs and exclusive floor/global or multiple-area selection.

### 0.2.1 — LAB

- Multi-system climate visual editor and backward-compatible legacy-configuration normalization.

### 0.2.0 — LAB

- Multiple climate systems, mode/activity separation, navigation, and optional counts.

### 0.1.9 — LAB

- Alarm state icons and colors; animation respects reduced-motion preference.

### 0.1.8 — LAB

- Lighting aggregation across distinct areas with double-counting protection.

### 0.1.7 — LAB

- Automatic global indoor/outdoor Lighting integration and per-card scope selection.

### 0.1.4 — LAB

- European Portuguese weather and alarm prefix confirmed in the LAB; no layout or command changes from 0.1.3.

### 0.1.3 — LAB

- Restored the complete 0.1.1 base, including appearance, transparency, and `backdrop-filter`.
- Quiet Luxury V8 removed the custom bottom bar and added native icon and Navigation Path selectors with legacy path compatibility.

### 0.1.2 — LAB (discarded)

- Incomplete base with appearance regression; replaced by 0.1.3.

### 0.1.1 — LAB

- LAB base with appearance customization.

### 0.1.0 — LAB

- Configurable prototype with visual editor, states, history, access controls, and areas.

No stable Home Card release has been published.
