# Home Page Design System — ট্রাইব ও এডভেঞ্চার (TOA)

> Overrides `MASTER.md` with brand-matched Earth-Umber & Archival Parchment Editorial Film direction derived directly from the official TOA YouTube channel emblem (`assets/logo.jpg`).

## Visual Direction (Anti-AI-Slop Manifesto)
- **Aesthetic**: Editorial Documentary Cinema & Archival Print Magazine (A24 Films × Criterion Collection × National Geographic Documentary Films).
- **Zero Top Lines**: Strictly NO top scroll-progress bar, NO bottom border line under the navigation header, NO decorative top hairlines.
- **Zero Emojis as Icons**: All UI icons are crisp, thin-stroke (1.5px) inline SVGs.
- **Zero SaaS Clichés**: No neon glows, no pulsing status dots, no fake "4K/HD" badges, no orbiting dashed logo rings, no fake stats, no rounded bubbly card grids, no cheesy preloader curtain.
- **Official Brand Emblem Integrity**: Display `assets/logo.jpg` in a clean square frame (`border-radius: 4px`) so the full `TOA` woodblock artwork (arrow `T`, tribal mask `O`, mountain `A`) is never cropped.

## Brand-Matched Color Tokens
| Token | Hex | Role |
|-------|-----|------|
| `--bg-void` | `#0F0C09` | Deep Espresso Obsidian (cinema dark) |
| `--bg-surface` | `#18130E` | Roasted Umber (secondary dark surface) |
| `--bg-parchment` | `#ECE3D2` | Warm Archival Paper (editorial light chapter contrast) |
| `--ink-cream` | `#F2E7D3` | Official TOA logo cream (primary light text) |
| `--ink-sand` | `#A99A84` | Muted warm sand (secondary text on dark) |
| `--ink-dark` | `#1A140F` | Deep umber ink (primary text on parchment) |
| `--ink-dark-muted` | `#5C4E3E` | Warm earth grey (secondary text on parchment) |
| `--accent-brass` | `#C78B3B` | Burnished Heritage Brass (restrained editorial accent) |
| `--accent-terracotta` | `#B84A2C` | Deep Terracotta (film play accent) |

## Typography
- **Display / Editorial Titles**: `Tiro Bangla` (graceful Bengali serif for cinema titles & chapter numbers)
- **UI & Reading Body**: `Hind Siliguri` (crisp, highly legible Bengali sans-serif)
- **Bengali Matra Safety**: `.mask-line` uses `padding: 0.08em 0 0.16em` so upper/lower Bengali vowel signs never clip during reveal animations.

## Motion Choreography (GSAP + ScrollTrigger + Lenis)
- Smooth Lenis scrolling synced to GSAP ticker (`lerp: 0.08`, respects `prefers-reduced-motion`).
- Subtle hero parallax (`yPercent: 12` scrub on hero film still only — never on text).
- Masked editorial line reveals (`yPercent: 105 -> 0`, `power4.out`, `0.95s`).
- Archival clip-path image curtain reveals (`inset(0 0 100% 0) -> inset(0 0 0% 0)`).
- Interactive Expedition Index: smooth crossfade + subtle scale zoom (`1.06 -> 1`) on hover/select.
- Subtle magnetic pull on primary play CTA only; calm, restrained cinema transitions (no bounce, no jitter).
