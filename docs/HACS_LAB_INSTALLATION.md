# HACS LAB installation / Instalação HACS no LAB

## Repositories / Repositórios

Add each URL in HACS as a custom repository, category **Dashboard**:

- `https://github.com/techathome21/techathome-home-card`
- `https://github.com/techathome21/techathome-room-view`
- `https://github.com/techathome21/techathome-lighting-view`
- `https://github.com/techathome21/techathome-covers-view`

Select/show pre-releases and install Home Card `v1.0.0-rc.5`; the other three components use `v1.0.0-rc.2`.

## Before installation / Antes da instalação

1. Export the current dashboard YAML and record every existing Lovelace resource URL and type.
2. Back up the validated LAB JavaScript files and note their cache-buster query strings.
3. Keep the classic `techathome-room-card` installed and unchanged.
4. Do not delete manual resources until the HACS-managed resource is visible.

## Installation / Instalação

1. Add the four custom repositories above as **Dashboard** repositories.
2. Enable pre-release display when HACS does not show the requested RC.
3. Install one component at a time and verify the downloaded filename exactly matches `hacs.json`.
4. In Settings → Dashboards → Resources, confirm one JavaScript `module` resource per component.
5. If a previous manual resource points to the same custom element, disable or remove only that duplicate after confirming the HACS resource. Never remove the classic Room Card resource.
6. Preserve all existing YAML. The custom-card identifiers are unchanged.
7. Restart Home Assistant only if requested by HACS, then hard-refresh the browser and clear the Companion/WebView frontend cache where applicable.

## Version verification / Verificação da versão

Open the browser console and confirm:

- `TECH@HOME HOME CARD V1.0.0-rc.5`
- `TECH@HOME ROOM VIEW V1.0.0-rc.2`
- `TECH@HOME LIGHTING VIEW V1.0.0-rc.2`
- `TECH@HOME COVERS VIEW V1.0.0-rc.2`

Validate rendering, visual editors, navigation, state updates and a non-administrator account. Run the Covers STOP01–STOP11 checklist separately. Record HA, frontend, HACS, browser/device and installed release versions.

## Rollback test / Teste de rollback

1. In HACS, select the component and redownload the immediately previous pre-release.
2. Hard-refresh and verify the previous console version and existing YAML behavior.
3. If HACS rollback fails, restore the backed-up JS file and original resource URL/cache-buster.
4. Restore any disabled manual resource only after removing its HACS duplicate.
5. Record the outcome; do not promote stable without a successful install, update and rollback cycle.

This document prepares the procedure; it does not claim that a real HACS installation has been completed.
