# Design system — Quiet Luxury V8 — Universal Layout

## Paleta de referência
| Token | Hex |
|---|---|
| Obsidian (fundo) | #141517 |
| Graphite (superfícies) | #202123 |
| Champagne (marca e destaque neutro) | #C5B398 |
| Pearl (texto principal) | #F0EEEA |
| Amber (iluminação/aquecimento ativo) | #E9B65A |
| Blue (estores abertos/arrefecimento) | #6EA6D4 |
| Green (alarme armado) | #79B99E |
| Red (alerta) | #EE7777 |

## Linguagem visual
Superfícies sóbrias, contornos finos, cantos arredondados, tipografia clara, espaçamento consistente. Comandos circulares inspirados no Tech@Home Room Card; reservar fotografias para as divisões. Evitar gradientes intensos, sombras excessivas e decoração redundante. Não depender apenas da cor para comunicar estados.

## Composição
Cabeçalho compacto; cartão térmico e contadores globais; acessos; grelha de áreas agregadas; navegação superior nativa HA (fora do cartão). Em tablet horizontal, distribuir informação e áreas em colunas. Em formatos estreitos, compactar espaçamentos mantendo alvos de toque adequados (meta 48 CSS px). Contadores de área ativos em âmbar e estores abertos em azul; destaque do cartão determinado pela iluminação. Indisponível/desconhecido com indicação explícita.

Gráfico térmico minimalista: linha champagne e preenchimento subtil, sem eixos na Home; acesso a histórico detalhado. A série deve refletir dados reais, sem inventar pontos nem extrapolar lacunas. Contraste e legibilidade a validar no LAB. A paleta é uma referência, não um teste de acessibilidade concluído.

## Grelha universal
Distribuição automática conforme número de áreas agregadas, largura e altura útil. Uma só área ocupa a largura disponível sem altura excessiva. Referências iniciais (colunas × linhas): 2 áreas: 2×1; 4: 2×2 no smartphone / 4×1 em tablet horizontal; 6: 2×3 / 3×2; 8: 2×4 / 4×2; 9: 3×3; 12: 3×4 / 4×3. Não são breakpoints fixos nem garantias de ausência de scroll. Nomes longos, legibilidade, alvos de toque e fallback acessível têm prioridade.

A aparência aceita variáveis CSS para fundo, superfícies, áreas, áreas ativas, acessos e backdrop-filter. Preservar compatibilidade nas evoluções. Não criar espaços vazios reservados a secções opcionais.

## English

# Design system — Quiet Luxury V8 — Universal Layout

### Reference palette

| Token | Hex |
|---|---|
| Obsidian background | `#141517` |
| Graphite surfaces | `#202123` |
| Champagne brand/neutral highlight | `#C5B398` |
| Pearl primary text | `#F0EEEA` |
| Amber lighting/heating | `#E9B65A` |
| Blue open covers/cooling | `#6EA6D4` |
| Green armed alarm | `#79B99E` |
| Red alert | `#EE7777` |

### Visual language and composition

Use restrained surfaces, fine borders, rounded corners, clear typography, consistent spacing, transparency, and a glass effect through `backdrop-filter`. Avoid strong gradients, excessive shadows, redundant decoration, and color-only communication. The compact header, thermal card, global counters, optional access controls, responsive area grid, and native HA top navigation form the layout. There is no custom bottom bar.

On landscape tablets, distribute information and areas across columns. On narrow screens, reduce spacing while retaining safe touch targets, with 48 CSS px as the target. Lighting activity and area highlights use amber; open covers use blue; thermal states use dynamic colors; alarms and unavailable/unknown states remain explicit. Respect reduced-motion preference.

The area grid adapts to item count and usable width/height. Initial references are 2×1 for two areas; 2×2 or 4×1 for four; 2×3 or 3×2 for six; 2×4 or 4×2 for eight; 3×3 for nine; and 3×4 or 4×3 for twelve. These are not fixed guarantees. Long names, legibility, touch targets, and accessible scroll fallback take priority. CSS variables for backgrounds, surfaces, active areas, access controls, transparency, and `backdrop-filter` must remain backward compatible.
