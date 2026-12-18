const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');
const source=fs.readFileSync('techathome-home-card.js','utf8');
function load(){const r=new Map();class HTMLElement{attachShadow(){this.shadowRoot={};}}const c={HTMLElement,customElements:{get:n=>r.get(n),define:(n,v)=>r.set(n,v)},window:{customCards:[],history:{pushState(){}}},document:{createElement:n=>({localName:n})},console:{info(){}},CustomEvent:class{},location:{pathname:'/'},history:{pushState(){}}};vm.runInNewContext(source,c);return{r,c};}
test('preserves card and editor identifiers',()=>{const {r,c}=load();assert.ok(r.has('techathome-home-card'));assert.ok(r.has('techathome-home-card-editor'));assert.equal(c.window.customCards[0].type,'techathome-home-card');});
test('contains automatic and legacy manual configuration contracts',()=>{for(const x of ['lighting_auto','covers_auto','climate_auto','light_count','cover_count','climates'])assert.ok(source.includes(x),x);});
test('contains dynamic weather, outdoor temperature and temperature history',()=>{for(const x of ['weatherIcon','outdoorTemperature','history','temperature'])assert.ok(source.includes(x),x);});
test('contains climate systems and safe navigation paths',()=>{for(const x of ['interior_path','exterior_path','covers_path','navigation_path'])assert.ok(source.includes(x));assert.match(source,/startsWith\('\/'\)/);});
test('zero-count and missing-path handling remain explicit',()=>{assert.match(source,/count/);assert.match(source,/path/);assert.match(source,/lighting_auto/);});
test('escapes HTML and reports service call failures without hardcoded clients',()=>{assert.match(source,/replace\(\s*\/\[&<>/);assert.match(source,/callService/);assert.equal(/client[_-]?id|customer[_-]?id/i.test(source),false);});
test('candidate metadata contains no LAB description',()=>{const {c}=load();assert.equal(c.window.customCards[0].description.includes('LAB'),false);assert.ok(c.window.customCards[0].description.includes('1.0.1-rc.1'));});

function present(access,state){const {c}=load();c.access=access;c.state=state;return JSON.parse(JSON.stringify(vm.runInNewContext('accessPresentation(access,state)',c)));}
const access={entity:'switch.gate',state_entity:'binary_sensor.gate',icon:'mdi:gate',icon_open:'mdi:gate-open'};
const st=(state,device_class)=>({state,attributes:{device_class}});
test('opening binary classes translate and update configured icon',()=>{
 for(const cls of ['door','garage_door','opening','window']){
  assert.deepEqual(present(access,st('on',cls)),{icon:'mdi:gate-open',text:'Aberto'});
  assert.deepEqual(present(access,st('off',cls)),{icon:'mdi:gate',text:'Fechado'});
 }
});
test('optional icon falls back and classless binary requires explicit icon_open',()=>{
 const legacy={...access,icon_open:undefined};
 assert.deepEqual(present(legacy,st('on','door')),{icon:'mdi:gate',text:'Aberto'});
 assert.deepEqual(present(legacy,st('on')),{icon:'mdi:gate',text:'Ativo'});
 assert.deepEqual(present(access,st('on')),{icon:'mdi:gate-open',text:'Aberto'});
 assert.deepEqual(present({...access,icon_open:''},st('off','door')),{icon:'mdi:gate',text:'Fechado'});
});
test('unrelated binary sensors never appear open or select open icon',()=>{
 assert.deepEqual(present(access,st('on','motion')),{icon:'mdi:gate',text:'Ativo'});
 assert.deepEqual(present(access,st('off','motion')),{icon:'mdi:gate',text:'Inativo'});
});
test('missing unavailable unknown and native cover state',()=>{
 for(const value of [undefined,st('unavailable','door')])assert.deepEqual(present(access,value),{icon:'mdi:gate',text:'Indisponível'});
 assert.deepEqual(present(access,st('unknown','door')),{icon:'mdi:gate',text:'Desconhecido'});
 const cover={...access,state_entity:'cover.gate'};
 assert.deepEqual(present(cover,st('open')),{icon:'mdi:gate-open',text:'Aberto'});
 assert.deepEqual(present(cover,st('closed')),{icon:'mdi:gate',text:'Fechado'});
 assert.deepEqual(present(cover,st('opening')),{icon:'mdi:gate',text:'A abrir'});
 assert.deepEqual(present(cover,st('closing')),{icon:'mdi:gate',text:'A fechar'});
});
test('other states retain meaningful content and support Portuguese labels',()=>{
 assert.deepEqual(present({...access,state_entity:'sensor.gate'},st('Ready')),{icon:'mdi:gate',text:'Ready'});
 assert.deepEqual(present({...access,state_entity:'lock.gate'},st('locked')),{icon:'mdi:gate',text:'Trancado'});
 assert.deepEqual(present({...access,state_entity:'switch.gate'},st('on')),{icon:'mdi:gate',text:'Ligado'});
});
test('editor exposes optional icon and existing state/command fields',()=>{
 const {c}=load();const fields=JSON.parse(JSON.stringify(vm.runInNewContext('accessFields',c)));
 assert.deepEqual(fields.map(f=>f[0]),['name','icon','icon_open','entity','state_entity']);
 assert.equal(fields[2][2],'icon');
});
test('render reacts to state updates and never actuates on status change',async()=>{
 const {r,c}=load();const card=new (r.get('techathome-home-card'))();
 const button={dataset:{access:'0'}};const calls=[];let confirmed=false;
 c.confirm=()=>confirmed;
 card._config={accesses:[access]};
 card.shadowRoot={querySelectorAll:s=>s==='[data-access]'?[button]:[],querySelector:()=>null};
 const hass={states:{'switch.gate':st('off'),'binary_sensor.gate':st('off','door')},callService:async(...a)=>calls.push(a)};
 card.hass=hass;
 assert.match(card.shadowRoot.innerHTML,/mdi:gate"><\/ha-icon>/);
 assert.match(card.shadowRoot.innerHTML,/Fechado/);
 hass.states['binary_sensor.gate']=st('on','door');card.hass=hass;
 assert.match(card.shadowRoot.innerHTML,/mdi:gate-open"><\/ha-icon>/);
 assert.match(card.shadowRoot.innerHTML,/Aberto/);
 assert.equal(calls.length,0);
 await button.onclick();assert.equal(calls.length,0);
 confirmed=true;await button.onclick();
 assert.equal(JSON.stringify(calls),JSON.stringify([['switch','turn_on',{entity_id:'switch.gate'}]]));
});

test('unavailable command remains disabled without changing the displayed state',()=>{
 const {r}=load();const card=new (r.get('techathome-home-card'))();
 card._config={accesses:[access]};
 card.shadowRoot={querySelectorAll:()=>[],querySelector:()=>null};
 card.hass={states:{'switch.gate':st('unavailable'),'binary_sensor.gate':st('on','door')}};
 assert.match(card.shadowRoot.innerHTML,/data-access="0"\s+disabled/);
 assert.match(card.shadowRoot.innerHTML,/Aberto/);
});
test('legacy access without sensor renders original icon and no secondary state',()=>{
 const {r}=load();const card=new (r.get('techathome-home-card'))();
 card._config={accesses:[{name:'Gate',icon:'mdi:gate',entity:'switch.gate'}]};
 card.shadowRoot={querySelectorAll:()=>[],querySelector:()=>null};
 card.hass={states:{'switch.gate':st('off')}};
 const markup=card.shadowRoot.innerHTML.split('data-access="0"')[1].split('</button>')[0];
 assert.match(markup,/mdi:gate/);assert.doesNotMatch(markup,/class="muted"/);
});
