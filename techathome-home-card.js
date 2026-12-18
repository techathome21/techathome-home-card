/* Tech@Home Home Card 1.0.1-rc.1 — Release candidate
 * SPDX-License-Identifier: MIT
 */

const VERSION = '1.0.1-rc.1';

const esc = v => String(v ?? '').replace(
  /[&<>"']/g,
  c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c])
);

const fields = [
  ['title', 'Nome da marca', 'text'],
  ['weather', 'Meteorologia', 'entity'],
  ['temperature', 'Temperatura interior', 'entity'],
  ['climate_auto', 'Tech@Home Climate — sistemas automáticos', 'boolean'],
  ['lighting_auto', 'Tech@Home Lighting — contadores automáticos', 'boolean'],
  ['interior_count', 'Iluminação interior', 'entity'],
  ['exterior_count', 'Iluminação exterior', 'entity'],
  ['covers_auto', 'Tech@Home Covers — contador automático', 'boolean'],
  ['cover_count', 'Estores abertos (manual)', 'entity'],
  ['alarm', 'Alarme', 'entity'],
  ['history_hours', 'Horas de histórico', 'number']
];

const areaFields = [
  ['name', 'Designação', 'text'],
  ['icon', 'Ícone', 'icon'],
  ['navigation_path', 'Navigation path', 'navigation'],
  ['lighting_scopes', 'Tech@Home Lighting — pisos / áreas / âmbito', 'lighting_scopes'],
  ['lighting', 'Grupo iluminação', 'entity'],
  ['light_count', 'Contador luzes', 'entity'],
  ['cover_scopes', 'Tech@Home Covers — pisos / áreas / âmbito', 'cover_scopes'],
  ['cover_count', 'Contador estores (manual)', 'entity']
];

const climateFields = [
  ['name', 'Designação', 'text'],
  ['icon', 'Ícone', 'icon'],
  ['entities', 'Entidades de climatização', 'climate_entities'],
  ['navigation_path', 'Navigation path (opcional)', 'navigation'],
  ['show_active_count', 'Mostrar número de zonas ativas', 'boolean']
];

const accessFields = [
  ['name', 'Designação', 'text'],
  ['icon', 'Ícone', 'icon'],
  ['icon_open', 'Ícone quando aberto (opcional)', 'icon'],
  ['entity', 'Entidade de comando', 'entity'],
  ['state_entity', 'Sensor de estado', 'entity']
];

// Access status is independent of the command entity. Only opening sensors
// (or a classless binary sensor explicitly configured with icon_open) map on/off to open/closed.
function accessPresentation(access, state) {
  const baseIcon = access.icon || 'mdi:door';
  const openIcon = typeof access.icon_open === 'string' && access.icon_open.trim()
    ? access.icon_open : baseIcon;
  const domain = String(access.state_entity || '').split('.')[0];
  const deviceClass = state?.attributes?.device_class;
  const openingBinary = domain === 'binary_sensor' && (
    ['door', 'garage_door', 'opening', 'window'].includes(deviceClass) ||
    (!deviceClass && typeof access.icon_open === 'string' && Boolean(access.icon_open.trim()))
  );
  const raw = state?.state;
  if (!raw || raw === 'unavailable') return { icon: baseIcon, text: 'Indisponível' };
  if (raw === 'unknown') return { icon: baseIcon, text: 'Desconhecido' };
  if ((openingBinary && raw === 'on') || raw === 'open') return { icon: openIcon, text: 'Aberto' };
  if ((openingBinary && raw === 'off') || raw === 'closed') return { icon: baseIcon, text: 'Fechado' };
  const labels = {
    opening: 'A abrir', closing: 'A fechar', locked: 'Trancado', unlocked: 'Destrancado',
    locking: 'A trancar', unlocking: 'A destrancar', jammed: 'Bloqueado',
    on: domain === 'binary_sensor' ? 'Ativo' : 'Ligado',
    off: domain === 'binary_sensor' ? 'Inativo' : 'Desligado'
  };
  return { icon: baseIcon, text: Object.hasOwn(labels, raw) ? labels[raw] : raw };
}

function count(s, kind) {
  if (!s || ['unknown', 'unavailable'].includes(s.state)) {
    return '—';
  }

  // A group reports activity, not the number of active members.
  if (kind === 'lighting') {
    if (s.state === 'off') return '0';
    if (s.state === 'on') return 'Ligado';
  }

  const v = Number(s.state);

  return Number.isFinite(v) && s.state.trim() !== ''
    ? String(v)
    : s.state;
}

// Resolve Lighting 1.0.2 area/global and 1.1.3 native floor contracts.
function lightingMetric(states, scope, metric) {
  const prefix = 'sensor.techathome_lighting_';
  const direct = scope === 'global' ? prefix + metric :
    ['interior', 'exterior'].includes(scope) ? prefix + scope + '_' + metric : '';
  if (direct && states[direct]?.attributes?.scope === scope) return states[direct];
  const matches = Object.entries(states || {}).filter(([id, state]) =>
    id.startsWith(prefix) && id.endsWith('_' + metric) &&
    state.attributes?.scope === scope &&
    (!scope.startsWith('area:') || state.attributes?.area_id === scope.slice(5)) &&
    (!scope.startsWith('floor:') || state.attributes?.floor_id === scope.slice(6)));
  return matches.length === 1 ? matches[0][1] : undefined;
}

function lightingNumber(state) {
  if (!state || !/^[0-9]+$/.test(String(state.state))) return null;
  const n = Number(state.state);
  return Number.isSafeInteger(n) ? n : null;
}

function lightingReading(states, scope) {
  const on = lightingNumber(lightingMetric(states, scope, 'on'));
  const unavailable = lightingNumber(lightingMetric(states, scope, 'unavailable'));
  const total = lightingNumber(lightingMetric(states, scope, 'total'));
  return {
    active: on !== null && on > 0,
    text: on === null ? '—' :
      unavailable === null ? String(on) + ' · ?' :
      unavailable > 0 ? (on === 0 ? '—' : String(on)) + ' · ' + unavailable + ' indisp.' :
      String(on),
    total
  };
}

// A global scope may not be combined with any other scope: its members
// can overlap area scopes. Distinct native HA areas are disjoint.
function selectedLightingScopes(area) {
  const raw = Array.isArray(area.lighting_scopes) ? area.lighting_scopes :
    area.lighting_scope ? [area.lighting_scope] : [];
  return [...new Set(raw.filter(x => typeof x === 'string' && x.length))];
}

function validLightingScopes(scopes) {
  return scopes.every(x => ['global', 'interior', 'exterior'].includes(x) ||
    (x.startsWith('area:') && x.length > 5) ||
    (x.startsWith('floor:') && x.length > 6)) &&
    (scopes.length <= 1 || scopes.every(x => x.startsWith('area:')));
}

// A configured scope remains authoritative even if its sensors disappear.
function manualFieldHidden(key, config, area = false) {
  if (!area) return (config.lighting_auto === true && ['interior_count','exterior_count'].includes(key)) ||
    (config.covers_auto === true && key === 'cover_count');
  const lighting = selectedLightingScopes(config);
  const covers = selectedCoverScopes(config);
  return (['lighting','light_count'].includes(key) && lighting.length > 0) ||
    (key === 'cover_count' && covers.length > 0);
}

function aggregateLighting(states, scopes) {
  if (!validLightingScopes(scopes) || !scopes.length)
    return { active: false, text: '—', total: null };
  if (scopes.length === 1) return lightingReading(states, scopes[0]);
  let on = 0, unavailable = 0, total = 0, missing = 0, incompleteTotal = false;
  for (const scope of scopes) {
    const n = lightingNumber(lightingMetric(states, scope, 'on'));
    const u = lightingNumber(lightingMetric(states, scope, 'unavailable'));
    const t = lightingNumber(lightingMetric(states, scope, 'total'));
    if (n === null || u === null || t === null ||
        (n !== null && u !== null && t !== null && n + u > t)) missing++;
    if (n !== null) on += n;
    if (u !== null) unavailable += u;
    if (t === null) incompleteTotal = true;
    else total += t;
  }
  const uncertain = missing > 0 || unavailable > 0;
  let text = on === 0 && uncertain ? '—' : String(on);
  if (unavailable) text += ' · ' + unavailable + ' indisp.';
  if (missing) text += ' · ?';
  return { active: on > 0, text, total: incompleteTotal || missing ? null : total };
}

function lightingScopes(states) {
  const scopes = new Map([['interior', 'Interior (global)'], ['exterior', 'Exterior (global)'], ['global', 'Toda a iluminação']]);
  for (const [id, state] of Object.entries(states || {})) {
    const a = state.attributes || {};
    if (id.startsWith('sensor.techathome_lighting_') && id.endsWith('_on') &&
        typeof a.scope === 'string') {
      if (a.scope.startsWith('area:') && a.area_id === a.scope.slice(5))
        scopes.set(a.scope, 'Área — ' + (a.area_name || a.area_id));
      if (a.scope.startsWith('floor:') && a.floor_id === a.scope.slice(6) &&
          typeof a.floor_name === 'string' && a.floor_name.length)
        scopes.set(a.scope, 'Piso — ' + a.floor_name);
    }
  }
  return scopes;
}

// Covers v1.0.0 contract. IDs are discovered from native scope attributes.
function coverScopes(states) {
  const scopes = new Map();
  for (const [id, st] of Object.entries(states || {})) {
    const a = st.attributes || {};
    if (!id.startsWith('sensor.techathome_covers_') || !id.endsWith('_total')) continue;
    if (a.scope === 'global') scopes.set('global', 'Todos os estores');
    else if (typeof a.scope === 'string' && a.scope.startsWith('area:') && a.area_id === a.scope.slice(5))
      scopes.set(a.scope, 'Área — ' + (a.area_name || a.area_id));
    else if (typeof a.scope === 'string' && a.scope.startsWith('floor:') && a.floor_id === a.scope.slice(6))
      scopes.set(a.scope, 'Piso — ' + (a.floor_name || a.floor_id));
  }
  return scopes;
}

function selectedCoverScopes(area) {
  return [...new Set((Array.isArray(area.cover_scopes) ? area.cover_scopes : [])
    .filter(x => typeof x === 'string' && x.length))];
}

function validCoverScopes(scopes) {
  return scopes.every(x => x === 'global' || (x.startsWith('area:') && x.length > 5) ||
    (x.startsWith('floor:') && x.length > 6)) &&
    (scopes.length <= 1 || scopes.every(x => x.startsWith('area:')));
}

function coverMetric(states, scope, metric) {
  const prefix = 'sensor.techathome_covers_';
  const matches = Object.entries(states || {}).filter(([id, st]) =>
    id.startsWith(prefix) && id.endsWith('_' + metric) && st.attributes?.scope === scope &&
    (!scope.startsWith('area:') || st.attributes.area_id === scope.slice(5)) &&
    (!scope.startsWith('floor:') || st.attributes.floor_id === scope.slice(6)));
  return matches.length === 1 ? matches[0][1] : undefined;
}

function aggregateCovers(states, scopes) {
  const unknown = {text:'—', tone:'error', total:null};
  if (!scopes.length || !validCoverScopes(scopes)) return unknown;
  const keys = ['open','closed','opening','closing','unavailable'];
  const sums = Object.fromEntries(keys.map(k=>[k,0]));
  let total=0, missing=0;
  for (const scope of scopes) {
    const t = lightingNumber(coverMetric(states,scope,'total'));
    const counts = keys.map(k=>lightingNumber(coverMetric(states,scope,k)));
    if (t === null || counts.some(n=>n===null) || counts.reduce((a,b)=>a+b,0)!==t) {
      missing++; continue;
    }
    total += t;
    keys.forEach((k,i)=>sums[k]+=counts[i]);
  }
  const moving = sums.opening+sums.closing;
  let text = sums.open === 0 && (missing || sums.unavailable) ? '—' : String(sums.open);
  if (sums.opening) text += ' · ↑' + sums.opening;
  if (sums.closing) text += ' · ↓' + sums.closing;
  if (sums.unavailable) text += ' · ' + sums.unavailable + ' indisp.';
  if (missing) text += ' · ?';
  return {text, total:missing?null:total, tone:missing||sums.unavailable?'error':moving?'moving':sums.open?'open':'neutral'};
}

function climateSystems(c) {
  return Array.isArray(c.climates) ? c.climates.filter(x => x && typeof x === 'object') :
    c.climate ? [{name: 'Climatização', icon: 'mdi:thermostat', entities: [c.climate]}] : [];
}

function nativeClimateSystems(states, paths = {}) {
  const groups = new Map();
  for (const [id, st] of Object.entries(states || {})) {
    if (!id.startsWith('sensor.techathome_climate_')) continue;
    const a = st.attributes || {}, sid = a.system_id;
    if (typeof sid !== 'string' || !sid || a.scope !== 'system:' + sid) continue;
    const metric = ['status','total','active','unavailable','unknown_action'].find(k => id.endsWith('_' + k) || new RegExp('_' + k + '_[0-9]+$').test(id));
    if (!metric) continue;
    if (!groups.has(sid)) groups.set(sid, {});
    const g = groups.get(sid);
    g[metric] = Object.prototype.hasOwnProperty.call(g,metric) ? null : st;
  }
  const systems = [];
  for (const [sid,g] of groups) {
    const st = g.status;
    const a = st?.attributes || g.total?.attributes || g.active?.attributes || {};
    const total = lightingNumber(g.total), active = lightingNumber(g.active);
    const unavailable = lightingNumber(g.unavailable), unknown = lightingNumber(g.unknown_action);
    const fault = a.label_missing === true || (Array.isArray(a.conflicts) && a.conflicts.length > 0);
    const validStatus = st && typeof st.state === 'string' && st.state.trim() && !['unknown','unavailable'].includes(st.state);
    const validCounts = [total,active,unavailable,unknown].every(n=>n!==null) && active+unavailable+unknown<=total;
    if (total===0 && validCounts && validStatus && !fault && st.state==='Sem zonas') continue;
    let text = validStatus ? st.state : 'Indisponível';
    let tone = validStatus && ['neutral','heat','cool','idle','fan','dry','error'].includes(a.tone) ? a.tone : 'error';
    if (a.show_active_count === true && total>0 && active!==null && active<=total)
      text += ' ('+active+'/'+total+(!validCounts || unavailable>0 || unknown>0?' confirmadas':'')+')';
    if (!validCounts && validStatus) {text+=' · dados incompletos';tone='error';}
    if (fault) tone='error';
    systems.push({system_id:sid,name:a.system_name||'Climatização',icon:a.icon||'mdi:thermostat',
      order:Number.isFinite(a.order)?a.order:999,navigation_path:paths?.[sid]||'',nativeView:{text,tone}});
  }
  return systems.sort((a,b)=>a.order-b.order || a.name.localeCompare(b.name) || a.system_id.localeCompare(b.system_id));
}

function displayedClimateSystems(c,states) {
  return c.climate_auto===true ? nativeClimateSystems(states,c.climate_paths) : climateSystems(c);
}

function normalizeClimateConfig(config) {
  const { climate, ...rest } = config;
  if (Array.isArray(config.climates) || climate) {
    return { ...rest, climates: climateSystems(config) };
  }
  return rest;
}

function climatePresentation(system, states) {
  const ids = [...new Set((Array.isArray(system.entities) ? system.entities : [])
    .filter(x => typeof x === 'string' && x.startsWith('climate.')))];
  const modes = new Set(), actions = new Set();
  let active = 0, missing = 0, uncertain = 0, waiting = 0, off = 0;
  const activeActions = {heating: ['A aquecer','heat'], cooling: ['A arrefecer','cool'],
    drying: ['A desumidificar','dry'], fan: ['Ventilação','fan'], defrosting: ['A descongelar','idle'],
    preheating: ['Pré-aquecimento','heat']};
  const modeNames = {heat:'Modo aquecimento',cool:'Modo arrefecimento',heat_cool:'Modo automático calor/frio',
    auto:'Modo automático',dry:'Modo desumidificação',fan_only:'Modo ventilação'};
  for (const id of ids) {
    const st = states?.[id], mode = st?.state, action = st?.attributes?.hvac_action;
    if (!mode || ['unknown','unavailable'].includes(mode)) { missing++; continue; }
    if (mode === 'off') { off++; continue; }
    modes.add(mode);
    if (Object.hasOwn(activeActions, action)) { actions.add(action); active++; }
    else if (action === 'idle' || action === 'off') waiting++;
    else uncertain++;
  }
  let text, tone;
  if (!ids.length || missing === ids.length) { text='Indisponível'; tone='error'; }
  else if (actions.size > 1) { text='Atividade mista (' + [...actions].map(a=>activeActions[a][0]).join(' / ') + ')'; tone='idle'; }
  else if (actions.size === 1) [text,tone] = activeActions[[...actions][0]];
  else if (uncertain) {
    text = modes.size === 1 ? (modeNames[[...modes][0]] || 'Modo desconhecido') : 'Modos mistos';
    tone = 'idle';
    if (waiting) text += ' / em espera';
  } else if (waiting) {
    text = modes.size === 1 && modes.has('heat') ? 'Aquecimento em espera' :
      modes.size === 1 && modes.has('cool') ? 'Arrefecimento em espera' : 'Em espera';
    tone='idle';
  } else { text='Desligado'; tone='neutral'; }
  if (system.show_active_count === true && ids.length)
    text += ' (' + active + '/' + ids.length + (uncertain || missing ? ' confirmadas' : '') + ')';
  if (missing && missing < ids.length) text += ' · ' + missing + ' indisp.';
  if (uncertain && actions.size) text += ' · ' + uncertain + ' sem atividade confirmada';
  return {text,tone,active,total:ids.length,missing,uncertain};
}

function alarmPresentation(state) {
  switch (state) {
    case 'disarmed': return { text: 'Desarmado', tone: 'neutral', icon: 'mdi:shield-off-outline' };
    case 'armed_home': return { text: 'Armado em casa', tone: 'armed', icon: 'mdi:shield-home' };
    case 'armed_away': return { text: 'Armado ausente', tone: 'armed', icon: 'mdi:shield-lock' };
    case 'armed_night': return { text: 'Armado noite', tone: 'armed', icon: 'mdi:shield-moon' };
    case 'armed_vacation': return { text: 'Armado férias', tone: 'armed', icon: 'mdi:shield-lock' };
    case 'armed_custom_bypass': return { text: 'Armado personalizado', tone: 'armed', icon: 'mdi:shield-check' };
    case 'arming': return { text: 'A armar', tone: 'pending', icon: 'mdi:shield-outline' };
    case 'disarming': return { text: 'A desarmar', tone: 'pending', icon: 'mdi:shield-outline' };
    case 'pending': return { text: 'Pendente', tone: 'pending', icon: 'mdi:shield-alert-outline' };
    case 'triggered': return { text: 'Disparado', tone: 'triggered', icon: 'mdi:shield-alert' };
    case 'unavailable': return { text: 'Indisponível', tone: 'error', icon: 'mdi:shield-alert-outline' };
    default: return { text: 'Estado desconhecido', tone: 'pending', icon: 'mdi:shield-question-outline' };
  }
}

function weatherIcon(state) {
  const icons = {
    sunny:'mdi:weather-sunny', 'clear-night':'mdi:weather-night',
    cloudy:'mdi:weather-cloudy', partlycloudy:'mdi:weather-partly-cloudy',
    rainy:'mdi:weather-rainy', pouring:'mdi:weather-pouring',
    fog:'mdi:weather-fog', hail:'mdi:weather-hail',
    lightning:'mdi:weather-lightning', 'lightning-rainy':'mdi:weather-lightning-rainy',
    snowy:'mdi:weather-snowy', 'snowy-rainy':'mdi:weather-snowy-rainy',
    windy:'mdi:weather-windy', 'windy-variant':'mdi:weather-windy-variant',
    exceptional:'mdi:alert-circle-outline'
  };
  return Object.hasOwn(icons,state) ? icons[state] : 'mdi:weather-cloudy-alert';
}

function outdoorTemperature(weather) {
  if (!weather || ['unknown','unavailable'].includes(weather.state)) return '—';
  const n=weather.attributes?.temperature;
  if (typeof n!=='number' || !Number.isFinite(n)) return '—';
  return n.toLocaleString('pt-PT',{minimumFractionDigits:1,maximumFractionDigits:1})+
    (weather.attributes?.temperature_unit || '°');
}

function icon(name) {
  return '<ha-icon icon="' + esc(name) + '"></ha-icon>';
}

function areaPath(a) {
  return a.navigation_path ?? a.path ?? '';
}

const summaryNavigationFields = [
  ['interior_path','Iluminação interior','interior_count'],
  ['exterior_path','Iluminação exterior','exterior_count'],
  ['covers_path','Estores','cover_count']
];

function summaryPath(config,key) {
  const field=summaryNavigationFields.find(f=>f[2]===key);
  const p=field?config[field[0]]:'';
  return pathOK(p)&&!/[\u0000-\u0020\u007f]/.test(p)&&!/^\/(?:%2f|%5c)/i.test(p)?p:'';
}

function pathOK(p) {
  return typeof p === 'string'
    && p.startsWith('/')
    && !p.startsWith('//')
    && !p.includes('\\');
}

class TechAtHomeHomeCard extends HTMLElement {

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._history = [];
    this._generation = 0;
  }

  static getConfigElement() {
    return document.createElement('techathome-home-card-editor');
  }

  static getStubConfig() {
    return {
      title: 'TECH@HOME',
      areas: [],
      accesses: [],
      history_hours: 24
    };
  }

  setConfig(c) {
    this._config = {
      ...this.constructor.getStubConfig(),
      ...c
    };

    this._history = [];
    this._generation++;
    this._historyKey = '';

    this._applyAppearance();
    this._render();
    this._loadHistory();
  }

  _applyAppearance() {

    const appearance = this._config?.appearance || {};

    const properties = {
      background: '--th-home-background',
      surface_background: '--th-surface-background',
      area_background: '--th-area-background',
      area_active_background: '--th-area-active-background',
      access_background: '--th-access-background',
      backdrop_filter: '--th-home-backdrop-filter'
    };

    Object.entries(properties).forEach(([key, variable]) => {

      const value = appearance[key];

      if (value !== undefined && value !== null && value !== '') {
        this.style.setProperty(variable, String(value));
      } else {
        this.style.removeProperty(variable);
      }

    });

  }

  set hass(h) {
    this._hass = h;
    this._render();
    this._loadHistory();
  }

  connectedCallback() {
    this._applyAppearance();
    this._render();

    this._resize = new ResizeObserver(() => this._fit());
    this._resize.observe(this);

    this._loadHistory();
  }

  disconnectedCallback() {
    this._resize?.disconnect();
    this._generation++;
    this._historyKey = '';
  }

  getCardSize() {
    return 8;
  }

  _state(id) {
    return this._hass?.states?.[id];
  }

  _fit() {

    const root = this.shadowRoot.querySelector('.home');

    if (!root) return;

    const rect = this.getBoundingClientRect();

    const bottom =
      window.visualViewport?.height || window.innerHeight;

    root.style.minHeight =
      Math.max(0, bottom - Math.max(0, rect.top) - 12) + 'px';

  }

  async _loadHistory() {

    const id = this._config?.temperature;

    if (!this.isConnected || !id || !this._hass?.callApi) {
      return;
    }

    const hrs = Math.max(
      1,
      Math.min(168, Number(this._config.history_hours) || 24)
    );

    const key =
      id + ':' + hrs + ':' + Math.floor(Date.now() / 300000);

    if (this._historyKey === key) return;

    this._historyKey = key;

    const gen = ++this._generation;

    try {

      const start = new Date(
        Date.now() - hrs * 3600000
      ).toISOString();

      const data = await this._hass.callApi(
        'GET',
        'history/period/' +
        encodeURIComponent(start) +
        '?filter_entity_id=' +
        encodeURIComponent(id) +
        '&minimal_response&no_attributes'
      );

      if (gen !== this._generation || !this.isConnected) {
        return;
      }

      this._history = (data?.[0] || [])
        .map(x => ({
          t: Date.parse(x.last_changed || x.last_updated),
          v: x.state === '' || x.state == null
            ? NaN
            : Number(x.state)
        }))
        .filter(x => Number.isFinite(x.t));

      this._render();

    } catch (e) {

      if (gen === this._generation) {
        this._history = [];
        this._render();
      }

    }

  }

  _graph() {

    const data = this._history
      .filter(x => Number.isFinite(x.t))
      .slice()
      .sort((a, b) => a.t - b.t);
    const valid = data.filter(x => Number.isFinite(x.v));

    if (valid.length < 2) {
      return '<span class="muted">Histórico indisponível</span>';
    }

    // Display trend only: aggregate samples in time buckets.
    // Keep unavailable intervals separate; never interpolate across them.
    const first = valid[0].t;
    const last = valid.at(-1).t;
    const hours = Math.max(1, Math.min(168, Number(this._config?.history_hours) || 24));
    const bucketMs = hours * 3600000 / 48;
    const segments = [];
    let points = [], bucket = null;
    const flush = () => {
      if (bucket) {
        points.push({ t: bucket.t / bucket.n, v: bucket.v / bucket.n });
        bucket = null;
      }
    };
    const close = () => {
      flush();
      if (points.length) segments.push(points);
      points = [];
    };

    for (const x of data) {
      if (!Number.isFinite(x.v)) {
        close();
        continue;
      }
      const k = Math.floor((x.t - first) / bucketMs);
      if (bucket && bucket.k !== k) flush();
      if (!bucket) bucket = { k, t: 0, v: 0, n: 0 };
      bucket.t += x.t;
      bucket.v += x.v;
      bucket.n++;
    }
    close();

    // A minimum vertical range avoids magnifying tenths of a degree.
    const unit = this._state(this._config?.temperature)?.attributes?.unit_of_measurement;
    const minRange = unit === '°F' ? 3.6 : 2;
    const values = segments.flat().map(p => p.v);
    const low = Math.min(...values);
    const high = Math.max(...values);
    const range = Math.max(minRange, high - low);
    const lo = (low + high - range) / 2;
    const xPos = t => 3 + 154 * (t - first) / Math.max(1, last - first);
    const yPos = v => 51 - 46 * (v - lo) / range;
    const fmt = n => n.toFixed(2);
    let d = '';
    let dots = '';

    for (const segment of segments) {
      const coords = segment.map(p => ({ x: xPos(p.t), y: yPos(p.v) }));
      const p = coords[0];
      if (coords.length === 1) {
        dots += '<circle cx="' + fmt(p.x) + '" cy="' + fmt(p.y) + '" r="1" fill="#c5b398"/>';
        continue;
      }
      d += 'M' + fmt(p.x) + ' ' + fmt(p.y) + ' ';
      for (let i = 1; i < coords.length; i++) {
        const a = coords[i - 1], b = coords[i];
        const mid = (a.x + b.x) / 2;
        // Horizontal control points: smooth joins without overshoot.
        d += 'C' + fmt(mid) + ' ' + fmt(a.y) + ' ' +
          fmt(mid) + ' ' + fmt(b.y) + ' ' +
          fmt(b.x) + ' ' + fmt(b.y) + ' ';
      }
    }

    return `
      <svg viewBox="0 0 160 56"
           role="img"
           aria-label="Tendência de temperatura: médias das leituras por intervalo">
        <path d="${d}"
              stroke="#c5b398"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              fill="none"/>
        ${dots}
      </svg>
    `;

  }

  _nav(p) {

    if (!pathOK(p)) return;

    history.pushState(null, '', p);

    window.dispatchEvent(new Event('location-changed'));

  }

  _render() {

    if (!this._config) return;

    const c = this._config;
    const s = id => this._state(id);
    const v = id => s(id)?.state ?? '—';

    const old =
      this.shadowRoot.activeElement?.dataset?.key;

    const weather = s(c.weather);
    const temp = s(c.temperature);
    const climates = displayedClimateSystems(c, this._hass?.states);
    const alarm = s(c.alarm);
    const alarmView = alarmPresentation(alarm?.state ?? 'unavailable');

    const lightingStates = this._hass?.states || {};
    const readings = {};
    if (c.lighting_auto === true) readings.interior_count = lightingReading(lightingStates, 'interior');
    if (c.lighting_auto === true) readings.exterior_count = lightingReading(lightingStates, 'exterior');
    if (c.covers_auto === true) readings.cover_count = aggregateCovers(lightingStates, ['global']);
    const summaries = [
      ['interior_count', 'Luzes interior', 'mdi:lightbulb-group-outline'],
      ['exterior_count', 'Luzes exterior', 'mdi:outdoor-lamp'],
      ['cover_count', 'Estores abertos', 'mdi:blinds']
    ].filter(([k]) => readings[k]
      ? (!['exterior_count','cover_count'].includes(k) || readings[k].total !== 0)
      : Boolean(c[k]));

    const areas = Array.isArray(c.areas)
      ? c.areas
      : [];

    const access = Array.isArray(c.accesses)
      ? c.accesses
      : [];


    const labels = {
      off: 'Desligado',
      heat: 'Aquecimento',
      cool: 'Arrefecimento',
      heating: 'A aquecer',
      cooling: 'A arrefecer',
      idle: 'Em espera',
      disarmed: 'Desarmado',
      armed_home: 'Armado em casa',
      armed_away: 'Armado ausente',
      triggered: 'Alarme disparado',
      unavailable: 'Indisponível',
      unknown: 'Desconhecido'
    };

    const label = x => labels[x] || x || '—';

    this.shadowRoot.innerHTML = `

      <style>

        :host {
          display: block;
          --gold: #c5b398;
          color: #f0eeea;
        }

        .home {
          box-sizing: border-box;

          background:
            var(--th-home-background, #141517);

          backdrop-filter:
            var(--th-home-backdrop-filter, none);

          -webkit-backdrop-filter:
            var(--th-home-backdrop-filter, none);

          border-radius: 20px;
          padding: clamp(12px, 3vw, 26px);
          display: flex;
          flex-direction: column;
          gap: clamp(10px, 2vw, 18px);
          max-width: 1100px;
          margin: auto;
          font-family: inherit;
        }

        .brand {
          text-align: center;
          letter-spacing: 4px;
          color: var(--gold);
          font-size: 12px;
        }

        .row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .muted {
          color: #aaa;
          font-size: 12px;
        }

        .alarm-state {
          display: flex;
          align-items: center;
          gap: 5px;
          line-height: 1.35;
        }

        .alarm-state ha-icon {
          --mdc-icon-size: 15px;
          flex-shrink: 0;
          color: inherit;
        }

        .alarm-neutral { color: var(--th-alarm-disarmed, #aaa); }
        .alarm-armed { color: var(--th-alarm-armed, #79b99e); }
        .alarm-pending { color: var(--th-alarm-pending, #e9b65a); }
        .alarm-triggered, .alarm-error { color: var(--th-alarm-alert, #ee7777); }

        @media (prefers-reduced-motion: no-preference) {
          .alarm-triggered ha-icon { animation: th-alarm-pulse 1.6s ease-in-out infinite; }
          @keyframes th-alarm-pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: .5; }
          }
        }

        .climate-systems { display: grid; gap: 5px; margin-top: 6px; }
        .climate-state {
          display: flex; align-items: center; gap: 6px; min-width: 0;
          font: inherit; font-size: 12px; line-height: 1.4; text-align: left;
        }
        .climate-state span { overflow-wrap: anywhere; }
        .climate-state ha-icon { --mdc-icon-size: 16px; flex-shrink: 0; color: inherit; }
        button.climate-state { background: none; border: 0; padding: 4px 0; cursor: pointer; min-height: 28px; }
        button.climate-state:focus-visible { outline: 1px solid currentColor; outline-offset: 2px; }
        .climate-neutral { color: var(--th-climate-off, #aaa); }
        .climate-heat { color: var(--th-climate-heat, #e9b65a); }
        .climate-cool { color: var(--th-climate-cool, #6ea6d4); }
        .climate-idle { color: var(--th-climate-idle, #c5b398); }
        .climate-fan { color: var(--th-climate-fan, #79b99e); }
        .climate-dry { color: var(--th-climate-dry, #81c8d4); }
        .climate-error { color: var(--th-climate-error, #ee7777); }

        .greeting {
          font-size: clamp(22px, 5vw, 32px);
        }

        .surface,
        .area {
          border: 1px solid #393a3b;
          border-radius: 14px;
          padding: 14px;
        }

        .surface {
          background:
            var(--th-surface-background, #202123);
        }

        .area {
          background:
            var(--th-area-background, #202123);

          color: inherit;
          text-align: left;
          min-height: 84px;
          font: inherit;
          cursor: pointer;
        }

        .area.active {
          background:
            var(--th-area-active-background, #29271f);

          border-color: #85704e;
        }

        .title {
          color: var(--gold);
          font-size: 11px;
          letter-spacing: 2px;
          margin: 0 0 12px;
        }

        .temp {
          font-size: 30px;
        }

        .weather-block { text-align: right; min-width: 0; flex-shrink: 0; max-width: 48%; }
        .weather-reading { display: flex; align-items: center; justify-content: flex-end; gap: 7px; }
        .weather-icon { display: inline-flex; color: var(--th-weather-neutral, #c5b398); flex-shrink: 0; }
        .weather-icon ha-icon { --mdc-icon-size: clamp(26px, 7vw, 38px); }
        .weather-sunny, .weather-partlycloudy { color: var(--th-weather-sun, #e9b65a); }
        .weather-clear-night { color: var(--th-weather-night, #a5b6d7); }
        .weather-rainy, .weather-pouring, .weather-lightning-rainy, .weather-snowy-rainy { color: var(--th-weather-rain, #80acd0); }
        .weather-unknown, .weather-unavailable { color: #aaa; }
        .weather-temp { font-size: clamp(20px, 6vw, 30px); line-height: 1.2; white-space: nowrap; font-variant-numeric: tabular-nums; }
        .weather-caption { overflow-wrap: anywhere; line-height: 1.35; }

        .chart {
          width: 45%;
          max-width: 220px;
        }

        .chart svg {
          width: 100%;
          display: block;
        }

        .summary {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: space-around;
          text-align: center;
        }

        .summary.divided {
          border-top: 1px solid var(--th-summary-divider, rgba(240, 238, 234, .14));
          margin-top: 10px;
          padding-top: 10px;
        }

        .summary > .summary-item {
          flex: 1;
          min-width: 76px;
        }
        .summary-link {
          appearance: none;
          background: transparent;
          border: 0;
          padding: 0;
          margin: 0;
          font: inherit;
          text-align: center;
          color: inherit;
          min-height: 44px;
          border-radius: 8px;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
        }
        .summary-link.cover-neutral { color: #aaa; }
        .summary-link.cover-open, .summary-link.cover-moving { color: var(--th-cover-open, #6ea6d4); }
        .summary-link.cover-error { color: var(--th-cover-error, #e9a15a); }
        .summary-link:hover { background: rgba(160,160,160,.06); }
        .summary-link:focus-visible { outline: 2px solid #c5b398; outline-offset: 3px; }

        .summary strong {
          font-size: 22px;
          font-weight: 400;
          color: #e9b65a;
          display: block;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 13px;
        }

        .grid:has(> .area:only-child) {
          grid-template-columns: 1fr;
        }

        .area ha-icon {
          color: var(--gold);
        }

        .area strong {
          display: block;
          margin: 6px 0;
          font-size: 13px;
          overflow-wrap: anywhere;
        }

        .indicator {
          font-size: 12px;
          color: #aaa;
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .active .indicator .light {
          color: #e9b65a;
        }

        .cover-neutral { color: #aaa; }
        .cover-open, .cover-moving { color: var(--th-cover-open, #6ea6d4); }
        .cover-error { color: var(--th-cover-error, #e9a15a); }
        .summary > .summary-item[class*="cover-"] strong,
        .indicator span[class^="cover-"] ha-icon { color: inherit; }
        @media (prefers-reduced-motion: no-preference) {
          .cover-moving ha-icon { animation: th-cover-pulse 1.6s ease-in-out infinite; }
          @keyframes th-cover-pulse { 50% { opacity: .45; } }
        }

        .access {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-around;
          gap: 10px;
        }

        .access button {
          border: 0;
          background: none;
          color: inherit;
          font: inherit;
          min-width: 48px;
          cursor: pointer;
        }

        .circle {
          display: grid;
          place-items: center;
          border: 1px solid #555;

          background:
            var(--th-access-background, #27282a);

          border-radius: 50%;
          width: 48px;
          height: 48px;
          margin: 0 auto 5px;
        }

        button:disabled {
          opacity: .55;
          cursor: default;
        }

        button:focus-visible {
          outline: 2px solid #c5b398;
          outline-offset: 2px;
        }

        .alert {
          color: #ee7777;
        }

        .main {
          display: grid;
          margin-top: 12px;
          gap: 28px;
        }

        .access-section { margin-top: 30px; }

        @media (min-width: 740px) and (orientation: landscape) {

          .main {
            grid-template-columns: 1fr 1fr;
            align-items: start;
          }

          .grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

        }

        @media (max-height: 700px) {

          .home {
            gap: 9px;
            padding: 12px;
          }

          .main { margin-top: 4px; gap: 16px; }
          .title { margin-bottom: 8px; }
          .grid { gap: 9px; }
          .access-section { margin-top: 18px; }

          .surface,
          .area {
            padding: 10px;
          }

          .area {
            min-height: 66px;
          }

        }

      </style>

      <div class="home">

        <div class="brand">
          ${esc(c.title)}
        </div>

        <div class="row">

          <div>

            <div class="greeting">
              Olá, ${esc(this._hass?.user?.name || '')}
            </div>

            ${c.alarm
              ? `<div class="muted alarm-state alarm-${alarmView.tone}">
                  ${icon(alarmView.icon)}
                  <span>Alarme · ${esc(alarmView.text)}</span>
                </div>`
              : ''
            }

          </div>

          ${c.weather
            ? `
              <div class="weather-block">
                <div class="weather-reading">
                  <span class="weather-icon weather-${esc(weather?.state || 'unknown')}">${icon(weatherIcon(weather?.state))}</span>
                  <span class="weather-temp">${esc(outdoorTemperature(weather))}</span>
                </div>
                <div class="muted weather-caption">
                  Exterior
                </div>
              </div>
            `
            : ''
          }

        </div>

        <div class="main">

          <div>

            ${c.temperature || climates.length || summaries.length
              ? `
                <div class="title">CONFORTO</div>

                <div class="surface">

                  ${c.temperature
                    ? `
                      <div class="row">

                        <div>

                          ${c.temperature
                            ? `
                              <div class="muted">
                                Temperatura interior
                              </div>

                              <div class="temp">
                                ${esc(temp?.state ?? '—')}
                                ${esc(temp?.attributes?.unit_of_measurement ?? '')}
                              </div>
                            `
                            : ''
                          }



                        </div>

                        ${c.temperature
                          ? `<div class="chart">${this._graph()}</div>`
                          : ''
                        }

                      </div>
                    `
                    : ''
                  }

                  ${climates.length ? `
                    <div class="climate-systems">
                      ${climates.map((system,i) => {
                        const view = system.nativeView || climatePresentation(system, this._hass?.states);
                        const body = `${icon(system.icon || 'mdi:thermostat')}<span>${esc(system.name || 'Climatização')} · ${esc(view.text)}</span>`;
                        return pathOK(areaPath(system))
                          ? `<button type="button" class="climate-state climate-${view.tone}" data-key="climate${i}" data-climate="${i}">${body}</button>`
                          : `<div class="climate-state climate-${view.tone}">${body}</div>`;
                      }).join('')}
                    </div>
                  ` : ''}

                  ${summaries.length
                    ? `
                      <div class="summary ${c.temperature || climates.length ? 'divided' : ''}">

                        ${summaries.map(([k,n,i])=>{
                          const target=summaryPath(c,k);
                          const tone=k==='cover_count'&&readings[k]?'cover-'+readings[k].tone:'';
                          const body=icon(i)+'<strong>'+esc(readings[k]?.text??count(s(c[k]),k==='cover_count'?'cover':'lighting'))+'</strong><span class="muted">'+esc(n)+'</span>';
                          return target
                            ? '<button type="button" class="summary-item summary-link '+tone+'" data-key="summary-'+k+'" data-summary="'+k+'">'+body+'</button>'
                            : '<div class="summary-item '+tone+'">'+body+'</div>';
                        }).join('')}

                      </div>
                    `
                    : ''
                  }

                </div>
              `
              : ''
            }

            ${access.length
              ? `
                <section class="access-section">

                  <div class="title">ACESSOS</div>

                  <div class="access">

                    ${access.map((a, i) => {
                      const presentation = accessPresentation(a, s(a.state_entity));
                      return `
                      <button
                        data-key="access${i}"
                        data-access="${i}"
                        ${!s(a.entity) ||
                          ['unknown', 'unavailable'].includes(v(a.entity))
                          ? 'disabled'
                          : ''
                        }
                      >

                        <span class="circle">
                          ${icon(presentation.icon)}
                        </span>

                        ${esc(a.name)}

                        ${a.state_entity
                          ? `
                            <div class="muted">
                              ${esc(presentation.text)}
                            </div>
                          `
                          : ''
                        }

                      </button>
                    `; }).join('')}

                  </div>

                </section>
              `
              : ''
            }

          </div>

          <div>

            ${areas.length
              ? `
                <div class="title">A SUA CASA</div>

                <div class="grid">

                  ${areas.map((a, i) => {

                    const scopes = selectedLightingScopes(a);
                    const reading = scopes.length ? aggregateLighting(lightingStates, scopes) : null;
                    const coverScopesForArea = selectedCoverScopes(a);
                    const coverReading = coverScopesForArea.length ? aggregateCovers(lightingStates, coverScopesForArea) : null;
                    const active = reading ? reading.active :
                      v(a.lighting) === 'on' ||
                      (!a.lighting && Number(v(a.light_count)) > 0);

                    return `
                      <button
                        class="area ${active ? 'active' : ''}"
                        data-key="area${i}"
                        data-area="${i}"
                        ${!pathOK(areaPath(a)) ? 'disabled' : ''}
                      >

                        ${icon(a.icon || 'mdi:floor-plan')}

                        <strong>${esc(a.name)}</strong>

                        <div class="indicator">

                          ${(reading || a.light_count)
                            ? `
                              <span class="light">
                                ${icon('mdi:lightbulb-outline')}
                                ${esc(reading?.text ?? count(s(a.light_count), 'lighting'))}
                              </span>
                            `
                            : ''
                          }

                          ${(coverReading ? coverReading.total !== 0 : Boolean(a.cover_count))
                            ? `
                              <span class="${coverReading ? 'cover-' + coverReading.tone : ''}">
                                ${icon('mdi:blinds')}
                                ${esc(coverReading?.text ?? count(s(a.cover_count)))}
                              </span>
                            `
                            : ''
                          }

                        </div>

                      </button>
                    `;

                  }).join('')}

                </div>
              `
              : `
                <div class="muted">
                  Configure as áreas no editor do cartão.
                </div>
              `
            }

          </div>

        </div>


      </div>

    `;

    this.shadowRoot.querySelectorAll('[data-climate]').forEach(b => {
      b.onclick = () => this._nav(areaPath(climates[Number(b.dataset.climate)]));
    });

    this.shadowRoot.querySelectorAll('[data-summary]').forEach(b=>{
      b.onclick=()=>this._nav(summaryPath(this._config,b.dataset.summary));
    });

    this.shadowRoot
      .querySelectorAll('[data-area]')
      .forEach(b => {

        b.onclick = () => {
          this._nav(areaPath(areas[Number(b.dataset.area)]));
        };

      });


    this.shadowRoot
      .querySelectorAll('[data-access]')
      .forEach(b => {

        b.onclick = async () => {

          const a = access[Number(b.dataset.access)];
          const id = a.entity;
          const domain = id?.split('.')[0];

          const svc = {
            switch: 'turn_on',
            button: 'press',
            input_button: 'press',
            lock: 'unlock',
            cover: 'open_cover'
          }[domain];

          if (!svc || !confirm('Executar comando: ' + a.name + '?')) {
            return;
          }

          try {

            await this._hass.callService(
              domain,
              svc,
              { entity_id: id }
            );

          } catch (e) {

            alert('Não foi possível executar o comando.');

          }

        };

      });

    if (old) {

      this.shadowRoot
        .querySelector('[data-key="' + old + '"]')
        ?.focus();

    }

    this._fit();

  }

}


class TechAtHomeHomeCardEditor extends HTMLElement {

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  setConfig(c) {
    const normalized = normalizeClimateConfig(c);
    const same = JSON.stringify(normalized) === JSON.stringify(this._config);
    this._config = normalized;
    if (!same) this._render();
  }

  set hass(h) {

    this._hass = h;
    const climateSignature = JSON.stringify(Object.entries(h?.states || {}).filter(([id])=>id.startsWith('climate.')).map(([id,st])=>[id,st.attributes?.friendly_name]));
    if (climateSignature !== this._climateSignature) {
      this._climateSignature = climateSignature;
      this.shadowRoot.querySelectorAll('[data-climate-entities]').forEach(p=>p.refreshEntities?.());
    }
    const nativeSignature = JSON.stringify(Object.entries(h?.states || {}).filter(([id,st])=>id.startsWith('sensor.techathome_climate_') && st.attributes?.system_id).map(([id,st])=>[id,st.attributes.system_id,st.attributes.system_name,st.attributes.order]));
    if (nativeSignature !== this._nativeClimateSignature) {
      this._nativeClimateSignature = nativeSignature;
      this.shadowRoot.querySelector('[data-native-climate-paths]')?.refreshSystems?.();
    }
    const coverSignature = JSON.stringify([...coverScopes(h?.states)]);
    if (coverSignature !== this._coverScopeSignature) {
      this._coverScopeSignature = coverSignature;
      this.shadowRoot.querySelectorAll('[data-cover-scopes]').forEach(p => p.refreshScopes?.());
    }
    const signature = JSON.stringify([...lightingScopes(h?.states)]);
    if (signature !== this._lightingScopeSignature) {
      this._lightingScopeSignature = signature;
      this.shadowRoot.querySelectorAll('[data-lighting-scopes]').forEach(p => p.refreshScopes?.());
    }

    this.shadowRoot
      .querySelectorAll('ha-entity-picker, ha-selector, ha-icon-picker')
      .forEach(p => p.hass = h);

  }

  _emit() {

    this.dispatchEvent(new CustomEvent(
      'config-changed',
      {
        detail: { config: this._config },
        bubbles: true,
        composed: true
      }
    ));

  }

  _render() {

    if (!this._config) return;

    const root = this.shadowRoot;

    root.innerHTML = `

      <style>

        :host {
          display: block;
        }

        .field {
          display: grid;
          gap: 4px;
          margin: 10px 0;
        }

        .field[hidden] { display: none; }
        .lighting-scopes { display: grid; gap: 7px; }
        .lighting-scopes label { display: flex; align-items: center; gap: 8px; }
        .lighting-scopes input { width: auto; margin: 0; }
        .lighting-scopes small { color: var(--secondary-text-color); }

        input, select {
          box-sizing: border-box;
          width: 100%;
          padding: 10px;
          border: 1px solid var(--divider-color, #999);
          border-radius: 6px;
          background: var(--card-background-color, #fff);
          color: var(--primary-text-color, #222);
          font: inherit;
        }

        fieldset {
          border: 1px solid var(--divider-color, #999);
          border-radius: 8px;
          margin: 12px 0;
          padding: 12px;
        }

        button {
          padding: 9px;
          margin: 4px;
          cursor: pointer;
        }

      </style>

      <div id="form"></div>

    `;

    const form = root.querySelector('#form');

    const addField = (parent, f, obj, change) => {

      const [key, label, type] = f;

      const wrap = document.createElement('div');
      wrap.className = 'field';
      wrap.dataset.fieldKey = key;

      const title = document.createElement('div');
      title.textContent = label;
      wrap.append(title);

      let input;
      const value = type === 'navigation' ? areaPath(obj) : obj[key] ?? '';

      if (type === 'boolean') {
        input = document.createElement('input');
        input.type = 'checkbox';
        input.style.width = 'auto';
        input.checked = value === true;
        input.setAttribute('aria-label', label);
        input.addEventListener('change', () => change(key, input.checked));
      } else if (type === 'climate_entities') {
        input = document.createElement('div');
        input.className = 'lighting-scopes';
        let selected = Array.isArray(value) ? [...new Set(value)] : [];
        const draw = () => {
          input.replaceChildren();
          const ids = new Set([...Object.keys(this._hass?.states || {}).filter(id=>id.startsWith('climate.')), ...selected]);
          for (const id of [...ids].sort()) {
            const row = document.createElement('label');
            const check = document.createElement('input');
            check.type = 'checkbox';
            check.checked = selected.includes(id);
            check.addEventListener('change', () => {
              selected = check.checked ? [...new Set([...selected,id])] : selected.filter(x=>x!==id);
              change(key, [...selected]);
            });
            row.append(check, document.createTextNode((this._hass?.states?.[id]?.attributes?.friendly_name || id) + ' (' + id + ')'));
            input.append(row);
          }
        };
        input.dataset.climateEntities = 'true';
        input.refreshEntities = draw;
        draw();
      } else if (type === 'lighting_scopes' || type === 'cover_scopes') {
        input = document.createElement('div');
        input.className = 'lighting-scopes';
        const isCover = type === 'cover_scopes';
        if (isCover) input.dataset.coverScopes = 'true';
        else input.dataset.lightingScopes = 'true';
        input.setAttribute('role', 'group');
        input.setAttribute('aria-label', label);
        let selected = isCover ? selectedCoverScopes(obj) : selectedLightingScopes(obj);
        const draw = () => {
          input.replaceChildren();
          const scopes = isCover ? coverScopes(this._hass?.states) : lightingScopes(this._hass?.states);
          for (const id of selected) {
            if (!scopes.has(id)) scopes.set(id, id + ' (indisponível)');
          }
          const hint = document.createElement('small');
          hint.textContent = 'Escolhe um piso nativo, um âmbito global ou várias áreas HA. Sem seleção: configuração manual.';
          input.append(hint);
          for (const [id, name] of scopes) {
            const row = document.createElement('label');
            const check = document.createElement('input');
            check.type = 'checkbox';
            check.checked = selected.includes(id);
            check.addEventListener('change', () => {
              if (check.checked) {
                selected = id.startsWith('area:')
                  ? [...new Set([...selected.filter(x => x.startsWith('area:')), id])]
                  : [id];
              } else selected = selected.filter(x => x !== id);
              change(key, [...selected]);
              draw();
            });
            row.append(check, document.createTextNode(name));
            input.append(row);
          }
          if (!(isCover ? validCoverScopes(selected) : validLightingScopes(selected))) {
            const warning = document.createElement('small');
            warning.textContent = 'Seleção incompatível: escolhe um piso, um âmbito global ou apenas áreas distintas.';
            input.append(warning);
          }
        };
        input.refreshScopes = draw;
        draw();
      } else if ((type === 'icon' || type === 'navigation') && customElements.get('ha-selector')) {
        input = document.createElement('ha-selector');
        input.hass = this._hass;
        input.selector = type === 'icon' ? { icon: {} } : { navigation: {} };
        input.value = value;
        input.label = label;
        if (key === 'icon_open') input.required = false;
        input.addEventListener('value-changed', e => change(key, e.detail.value ?? ''));
      } else if (type === 'icon' && customElements.get('ha-icon-picker')) {
        input = document.createElement('ha-icon-picker');
        input.hass = this._hass;
        input.value = value;
        input.label = label;
        input.addEventListener('value-changed', e => change(key, e.detail.value ?? ''));
      } else if (
        type === 'entity' &&
        customElements.get('ha-entity-picker')
      ) {

        input = document.createElement('ha-entity-picker');
        input.hass = this._hass;
        input.value = obj[key] || '';
        input.allowCustomEntity = true;

        input.addEventListener(
          'value-changed',
          e => change(key, e.detail.value || '')
        );

      } else {

        input = document.createElement('input');

        input.type =
          type === 'number' ? 'number' : 'text';

        input.value = value;
        if (type === 'navigation') input.placeholder = '/dashboard/caminho';
        if (type === 'icon') {
          const preview = document.createElement('ha-icon');
          preview.icon = value || 'mdi:help-circle-outline';
          wrap.append(preview);
          input.addEventListener('input', () => { preview.icon = input.value || 'mdi:help-circle-outline'; });
        }

        input.setAttribute('aria-label', label);

        input.addEventListener('change', () => {

          change(
            key,
            type === 'number'
              ? Number(input.value)
              : input.value
          );

        });

      }

      wrap.append(input);
      parent.append(wrap);
      return wrap;

    };

    const generalFields = new Map();
    const refreshGeneralVisibility = () => {
      for (const [key, wrap] of generalFields) wrap.hidden = manualFieldHidden(key, this._config);
    };
    fields.forEach(f => {

      const wrap = addField(form, f, this._config, (k, v) => {
        if (JSON.stringify(this._config[k]) === JSON.stringify(v)) return;

        this._config = {
          ...this._config,
          [k]: v
        };

        refreshGeneralVisibility();
        this._emit();
        if (k === 'climate_auto') this._render();

      });
      generalFields.set(f[0], wrap);

    });
    refreshGeneralVisibility();

    const summarySection=document.createElement('fieldset');
    const summaryLegend=document.createElement('legend');
    summaryLegend.textContent='Navegação — indicadores de conforto';
    summarySection.append(summaryLegend);
    const summaryHint=document.createElement('small');
    summaryHint.textContent='Opcional: seleciona a subvista de cada indicador. Sem caminho válido, mantém-se apenas informativo.';
    summarySection.append(summaryHint);
    for(const [key,label] of summaryNavigationFields){
      addField(summarySection,['navigation_path',label,'navigation'],{navigation_path:this._config[key]||''},(_,value)=>{
        if((this._config[key]||'')===value)return;
        const next={...this._config};
        if(value)next[key]=value;else delete next[key];
        this._config=next;this._emit();
      });
    }
    form.append(summarySection);

    if (this._config.climate_auto === true) {
      const section = document.createElement('fieldset');
      const legend = document.createElement('legend');
      legend.textContent = 'Tech@Home Climate — navegação por sistema';
      section.append(legend);
      const panel = document.createElement('div');
      panel.dataset.nativeClimatePaths = 'true';
      section.append(panel);
      panel.refreshSystems = () => {
        panel.replaceChildren();
        const known = new Map();
        for (const [id,st] of Object.entries(this._hass?.states || {})) {
          const a=st.attributes || {};
          if (id.startsWith('sensor.techathome_climate_') && typeof a.system_id === 'string' &&
              a.scope === 'system:' + a.system_id) known.set(a.system_id,a.system_name || a.system_id);
        }
        const paths = this._config.climate_paths || {};
        for (const sid of Object.keys(paths)) if (!known.has(sid)) known.set(sid,sid+' (indisponível)');
        const hint = document.createElement('small');
        hint.textContent = 'Opcional: define a página de cada sistema. Nome, ícone, ordem e contagem são geridos na integração.';
        panel.append(hint);
        if (!known.size) {
          const msg = document.createElement('div'); msg.textContent = 'Nenhum sistema descoberto.'; panel.append(msg);
        }
        for (const [sid,name] of known) {
          addField(panel,['navigation_path',name,'navigation'],{navigation_path:paths[sid] || ''},(_,value)=>{
            const next = {...(this._config.climate_paths || {})};
            if (value) next[sid]=value; else delete next[sid];
            this._config={...this._config,climate_paths:next}; this._emit();
          });
        }
      };
      panel.refreshSystems();
      form.append(section);
    }

    for (const [key, title, defs] of [

      ['areas', 'Áreas de navegação', areaFields],
      ['accesses', 'Acessos', accessFields],
      ['climates', 'Sistemas de climatização', climateFields]

    ]) {

      if (key === 'climates' && this._config.climate_auto === true) continue;
      const section = document.createElement('fieldset');

      const legend = document.createElement('legend');
      legend.textContent = title;

      section.append(legend);

      const list = key === 'climates' ? climateSystems(this._config) : Array.isArray(this._config[key])
        ? this._config[key]
        : [];

      list.forEach((obj, i) => {

        const block = document.createElement('fieldset');

        const blockFields = new Map();
        const refreshAreaVisibility = () => {
          if (key !== 'areas') return;
          const current = this._config.areas[i];
          for (const [fieldKey, wrap] of blockFields) wrap.hidden = manualFieldHidden(fieldKey, current, true);
        };
        defs.forEach(f => {

          const wrap = addField(block, f, obj, (k, v) => {

            const next = [...(key === 'climates' ? climateSystems(this._config) : this._config[key])];

            if (JSON.stringify(next[i][k]) === JSON.stringify(v)) return;
            next[i] = {
              ...next[i],
              [k]: v
            };

            this._config = {
              ...this._config,
              [key]: next
            };

            refreshAreaVisibility();
            this._emit();

          });
          blockFields.set(f[0], wrap);

        });
        refreshAreaVisibility();

        const del = document.createElement('button');

        del.type = 'button';
        del.textContent = 'Remover';

        del.onclick = () => {

          this._config = {
            ...this._config,
            [key]: (key === 'climates' ? climateSystems(this._config) : this._config[key]).filter(
              (_, j) => j !== i
            )
          };

          this._emit();
          this._render();

        };

        block.append(del);
        section.append(block);

      });

      const add = document.createElement('button');

      add.type = 'button';
      add.textContent = 'Adicionar';

      add.onclick = () => {

        this._config = {
          ...this._config,
          [key]: [...(key === 'climates' ? climateSystems(this._config) : (this._config[key] || [])), { name: '' }]
        };

        this._emit();
        this._render();

      };

      section.append(add);
      form.append(section);

    }

  }

}


if (!customElements.get('techathome-home-card')) {

  customElements.define(
    'techathome-home-card',
    TechAtHomeHomeCard
  );

}


if (!customElements.get('techathome-home-card-editor')) {

  customElements.define(
    'techathome-home-card-editor',
    TechAtHomeHomeCardEditor
  );

}


window.customCards = window.customCards || [];

if (!window.customCards.some(
  c => c.type === 'techathome-home-card'
)) {

  window.customCards.push({
    type: 'techathome-home-card',
    name: 'Tech@Home Home Card',
    description: 'Quiet Luxury home overview · ' + VERSION,
    preview: false
  });

}


console.info(
  '%c TECH@HOME HOME CARD %c V' + VERSION,
  'color:#c5b398;background:#141517;font-weight:bold;padding:5px;',
  'color:#ffffff;background:#393a3b;padding:5px;'
);
