# Roadmap

## Português

**Atualização 2026-12-15:** RC.3 aceite; V1.0.0 em preparação. Ver [critérios](docs/RELEASE_READINESS_RC3.md).

| Versão / horizonte | Objetivo | Estado |
|---|---|---|
| 0.1.0–0.1.4 | Quiet Luxury V8, aparência, navegação, editor, localização PT | Base LAB |
| 0.1.7–0.2.2 | Lighting, pisos, múltiplos sistemas e alarme visual | Aceite LAB |
| 0.2.3 | Native Covers | Aceite LAB |
| 0.2.4 | Native Climate | Aceite LAB; histórico |
| Próxima etapa | Avaliar integração automática Tech@Home Alarm | Planeada |
| Posterior | Avaliar CCTV e estados de disponibilidade | Planeada |
| Futuro | Tech@Home Auto-Configuration Engine | Visão estratégica; não implementado |
| 1.1.0 | Consolidação, distribuição e validação de replicação | Objetivo; não publicado |

### Tech@Home Auto-Configuration Engine

Objetivo futuro: transformar o ecossistema numa plataforma de configuração automática de instalações Home Assistant. O integrador instalará as integrações Tech@Home, organizará dispositivos e entidades por áreas e pisos nativos, aplicará as etiquetas corretas e configurará apenas os sistemas específicos do cliente quando necessário.

O futuro engine deverá descobrir equipamentos e sistemas, criar a navegação, gerar dashboards e subvistas por divisão, incluir iluminação, estores e climatização, integrar futuramente alarme, CCTV e acessos, e atualizar a configuração quando a instalação mudar. A meta é minimizar ou eliminar YAML manual.

Esta visão não descreve funcionalidade existente. Na V0.2.4, os parâmetros automáticos ativam apenas mecanismos de descoberta e apresentação já implementados; as vistas e a navegação continuam a exigir configuração do integrador.

RC.3 é a referência LAB atual. Preparar V1.0.0 após os critérios de produção; geração automática de vistas em standby. Validar regressões, responsividade, segurança dos comandos de acesso e atualização HACS antes de distribuição alargada.

## English

**2026-12-15 update:** RC.3 accepted; V1.0.0 in preparation. See [gates](docs/RELEASE_READINESS_RC3.md).

| Version / horizon | Objective | Status |
|---|---|---|
| 0.1.0–0.1.4 | Quiet Luxury V8, appearance, navigation, editor, PT localization | LAB base |
| 0.1.7–0.2.2 | Lighting, floors, multiple systems, and alarm presentation | LAB accepted |
| 0.2.3 | Native Covers | LAB accepted |
| 0.2.4 | Native Climate | LAB accepted; historical |
| Next | Evaluate automatic Tech@Home Alarm integration | Planned |
| Later | Evaluate CCTV and availability states | Planned |
| Future | Tech@Home Auto-Configuration Engine | Strategic vision; not implemented |
| 1.1.0 | Consolidation, distribution, and replication validation | Objective; unpublished |

### Tech@Home Auto-Configuration Engine

The future objective is to evolve the ecosystem into an automatic Home Assistant installation-configuration platform. The installer would install Tech@Home integrations, organize devices and entities into native areas and floors, apply the correct labels, and configure only customer-specific systems where needed.

The future engine should discover equipment and systems, create navigation, generate dashboards and per-room subviews, include lighting, covers, and climate, later integrate alarm, CCTV, and access control, and update configuration as the installation changes. The goal is to minimize or eliminate manual YAML.

This is a roadmap vision, not existing functionality. In V0.2.4, automatic flags enable only the discovery and presentation mechanisms already implemented; views and navigation still require installer configuration.

RC.3 is the current LAB reference. Prepare V1.0.0 after production gates; automatic view generation deferred. Validate regression behavior, responsiveness, access-command safety, and HACS updates before wider distribution.
