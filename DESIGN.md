# Design Brief

## Direction

**Neelikeshadhi Botanical Luxury** — Premium dark-mode haircare brand identity emphasizing natural ingredients through sophisticated forest greens and warm gold accents.

## Tone

Deep, editorial, organic luxury. Dark forest foundation with warm gold highlights evoke botanical richness and premium positioning.

## Differentiation

Botanical color hierarchy (forest green primary + warm gold accent) applied consistently across all structural zones creates a cohesive, memorable identity distinct from generic beauty e-commerce.

## Color Palette

| Token      | OKLCH           | Role                              |
|------------|-----------------|-----------------------------------|
| background | 0.13 0.02 155   | Deep forest black base             |
| foreground | 0.92 0.01 150   | Off-white text (luxury cream tone) |
| card       | 0.17 0.022 155  | Elevated card surfaces             |
| primary    | 0.65 0.18 155   | Botanical green (CTAs, accents)   |
| accent     | 0.7 0.12 85     | Warm gold highlights              |
| muted      | 0.21 0.025 155  | Secondary surfaces                |
| border     | 0.26 0.022 155  | Subtle green dividers             |

## Typography

- Display: **Lora** — Elegant serif for headings; evokes editorial sophistication and premium positioning
- Body: **Satoshi** — Clean, modern sans-serif for readability and UX labels
- Scale: Hero `text-6xl md:text-7xl font-bold tracking-tight`, h2 `text-4xl md:text-5xl font-bold`, label `text-sm font-semibold tracking-widest uppercase`, body `text-base md:text-lg`

## Elevation & Depth

Subtle surface hierarchy via card backgrounds (0.17 lightness) elevated above base (0.13), with minimal shadows (subtle 2px, elevated 10px) for refined luxury rather than dramatic depth.

## Structural Zones

| Zone    | Background           | Border                    | Notes                                   |
|---------|----------------------|---------------------------|------------------------------------------|
| Header  | card (0.17 0.022)    | border (0.26 0.022 155)  | Elevated, subtle green tint              |
| Content | background (0.13)    | —                         | Hero rich, sections use card alternation |
| Footer  | card (0.17 0.022)    | border-t (0.26 0.022)    | Mirror header styling                    |

## Spacing & Rhythm

Generous, spacious density with 6px border-radius. Section gaps 4rem–6rem vertically, content padding 2rem–4rem horizontally, micro-spacing (gap) 1rem–1.5rem within component groups.

## Component Patterns

- **Buttons**: Botanical green primary (`bg-primary`), warm gold accent variant (`bg-accent`), subtle hover lift via `shadow-elevated`
- **Cards**: Rounded `rounded-md` (6px), `bg-card`, minimal `shadow-subtle` for non-intrusive elevation
- **Labels**: `uppercase tracking-widest text-sm font-semibold` in muted foreground; gold accents on CTAs

## Motion

- **Entrance**: Fade-in 0.6s ease-out on page load and scroll-triggered elements
- **Hover**: Color shift + `shadow-elevated` on interactive elements with `transition-smooth` (0.3s)
- **Decorative**: Subtle, purposeful; no bouncing; smooth scroll behavior

## Constraints

- No gradients beyond accent (botanical-to-gold gradient reserved for hero/CTAs only)
- No oversized shadows; luxury = restraint
- Gold accent used sparingly (CTAs, key highlights, never dominant text)

## Signature Detail

Botanical color hierarchy (forest green primary + warm gold accent) applied across all surfaces creates a unified, memorable brand aesthetic rooted in the natural ingredient story.

