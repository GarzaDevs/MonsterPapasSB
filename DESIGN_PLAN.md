# Monster Papas SB — Design Plan

## Subject & Audience
**Producto**: Boneless/alitas en cono — comida callejera indulgente, nocturna, para compartir.
**Audiencia**: Jóvenes (18-30), estudiantes, antojos nocturnos, pedidos en grupo.
**Job principal**: Pedido rápido por WhatsApp sin fricción, con confianza visual.

---

## Color Tokens (4 core + neutros)

| Token | Hex | Uso |
|-------|-----|-----|
| `--ink` | `#0A0A0F` | Fondo principal (nocturno, casi negro) |
| `--neon` | `#FF006E` | Acento principal: botones, badges, focus, "llamarada" |
| `--neon-dim` | `#FF4D94` | Hover/active del acento |
| `--amber` | `#FFB700` | Precios, totales, chips de cantidad, "cheddar" |
| `--paper` | `#FAFAFA` | Texto principal en fondo oscuro |
| `--muted` | `#8B8B9A` | Texto secundario, placeholders |
| `--card` | `#14141E` | Superficie de tarjetas/sheets (ligeramente arriba del ink) |
| `--border` | `#2A2A3A` | Bordes sutiles, divisores |

**Principio**: Fondo negro profundo + neón rosa eléctrico + ámbar queso. Nada de gradientes suaves ni "warm cream". Es noche, neón, apetito.

---

## Tipografía

| Rol | Fuente | Pesos | Uso |
|-----|--------|-------|-----|
| **Display** | **Bebas Neue** (Google Fonts) | 400 | Hero, títulos grandes, precios totales — *condensada, grita "street food"* |
| **UI / Body** | **Space Grotesk** (Google Fonts) | 400, 500, 600, 700 | Botones, labels, descripciones, formularios — *técnica, legible, geometría怪诞* |

**Scale** (clamp mobile→desktop):
- `--fs-hero`: `clamp(2.5rem, 10vw, 5rem)` — Bebas, tracking `0.02em`
- `--fs-h2`: `clamp(1.5rem, 4vw, 2.25rem)` — Bebas
- `--fs-body`: `1rem` — Space Grotesk 400, lh 1.5
- `--fs-sm`: `0.875rem` — Space Grotesk 400
- `--fs-xs`: `0.75rem` — Space Grotesk 500 (labels, badges)

**No**: Poppins, all-caps labels, tracked-out eyebrows, middle-dot meta strings.

---

## Layout Concept

### Mobile-first wireframe (ASCII)

```
┌─────────────────────────────────────┐
│  LOGO          🛒 0        ← header │
├─────────────────────────────────────┤
│                                     │
│     MONSTER          [logo cono]    │  ← HERO: tipografía heroica
│     PAPAS SB                        │     Bebas Neue, neon outline
│                                     │
│     Cono en mano,                   │
│     salsa en dedos.                 │
│     [ Ver menú ↓ ]                  │
├─────────────────────────────────────┤
│  ALITAS x5        ALITAS x10        │  ← GRID 2-col (mobile)
│  $95              $165              │     cards: borde neon 1px,
│  [+]              [+]               │     NO shadow, NO border-radius global
├─────────────────────────────────────┤
│  COMBO MONSTER                      │
│  $195                               │
│  [+]                                │
├─────────────────────────────────────┤
│  📘 FB  🎵 TT  📍 Maps  🔒 Priv     │  ← FOOTER compacto
│  © 2025 MONSTER PAPAS SB            │
└─────────────────────────────────────┘
```

### Desktop (≥1000px)
- Grid 4-col
- Hero centrado, logo cono grande a la derecha
- Header fijo con backdrop-blur

### Alignment
- **Hero**: Centrado (tipografía como imagen)
- **Grid**: Left-aligned en tarjetas, precios right-aligned
- **Forms**: Left-aligned labels + inputs full-width
- **Sheets**: Centered en desktop, bottom-sheet en mobile

---

## Component Principles

| Componente | Regla distintiva |
|------------|------------------|
| **Card producto** | Borde 1px `--neon` (no shadow), `border-radius: 0` esquinas sup, `8px` inf — *forma de cono sutil*. Imagen fill, precio ámbar grande, botón `+` neón full-width en hover. |
| **Botón primario** | Fondo `--neon`, texto `--ink`, peso 700, `border-radius: 6px`, **sin shadow**. Active: `scale(0.97)` + `--neon-dim`. |
| **Botón ghost** | Borde 1px `--border`, texto `--paper`, hover: borde `--neon`, texto `--neon`. |
| **Sheet (detalle/carrito/checkout)** | Fondo `--card`, borde superior `3px solid --neon`, grabber ámbar. **No border-radius global** — solo `16px` sup. |
| **Input** | Fondo `--ink`, borde `1px --border`, focus: borde `--neon` + `box-shadow: 0 0 0 3px rgba(255,0,110,.15)`. Label arriba, sin placeholder-only. |
| **Badge cantidad** | Pill `--amber` / `--ink`, tipografía Space Grotesk 700. |
| **Toast** | Fondo `--neon`, texto `--ink`, slide-up from bottom. |

---

## Motion (Restringido, intencional)

1. **Page load**: Hero text `translateY(20px) → 0` + fade, 400ms cubic-bezier(.2,.9,.3,1). Logo cono `rotate(-5deg) → 0` + scale.
2. **Card entrance**: Stagger 40ms, `translateY(16px) → 0` + fade. **No hover lift** en tarjetas (touch devices).
3. **Sheet open**: `translateY(100%) → 0` (mobile) / `scale(0.96) → 1` + fade (desktop), 300ms.
4. **Botón + press**: `scale(0.9)` instant, sin transición.
5. **Reduced motion**: Todo desactivado salvo sheet open/close.

---

## Copy Voice (Español MX, street)

- **Hero kicker**: `"Cono en mano, salsa en dedos."`
- **CTA hero**: `"Armar mi cono →"`
- **Empty cart**: `"Tu cono te espera."`
- **Checkout submit**: `"Pedir por WhatsApp 📲"`
- **Toast add**: `"✅ Agregado: 2x Alitas x10"`
- **Error**: `"Falta tu dirección para llevar el cono."` (sin "por favor", sin disculpas)

---

## What I'm NOT Doing (Anti-patterns)

- ❌ Gradientes suaves "warm cream" + terracota
- ❌ Tarjetas idénticas con `border-radius: 20px` + `rgba(0,0,0,.1)` shadow
- ❌ Labels ALL-CAPS con tracking + "eyebrow" encima
- ❌ Meta strings con middle dots (`A · B · C`)
- ❌ `→` appended a botones/links
- ❌ Monospace para data labels
- ❌ Poppins / Inter / sistema por defecto
- ❌ Fade-and-slide-up en **cada** sección

---

## Checklist de Distinción

- [ ] Bebas Neue + Space Grotesk (no Poppins)
- [ ] Fondo `--ink` (#0A0A0F) no `--bg` crema
- [ ] Acento `--neon` (#FF006E) rosa eléctrico, no magenta pastel
- [ ] Bordes duros 1px neón en cards, no sombras suaves
- [ ] Border-radius asimétrico (0 sup / 8 inf) evocando cono
- [ ] Copy voice callejera, no corporativa
- [ ] Una sola animación hero al load, nada más
- [ ] Focus visible neón + ring, no outline por defecto