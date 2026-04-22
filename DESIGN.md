# Design Brief: Hue9

## Tone & Aesthetic
Premium dark-mode gaming interface with vivid color palette as core design language. Polished, minimalist, focused on gameplay clarity and visual delight. Deep navy (#0A0A1A) background with saturated, distinct game colors.

## Color Palette — OKLCH Values (Dark Mode)
| Semantic | L | C | H | Purpose |
|----------|---|---|---|---------|
| Background | 0.07 | 0 | 0 | Deep navy base |
| Foreground | 0.95 | 0 | 0 | White text/elements |
| Card | 0.12 | 0 | 0 | Cell background |
| Border | 0.20 | 0 | 0 | Grid lines, subtle dividers |
| Ring/Accent | 0.85 | 0.15 | 40 | Interactive highlight, glow |
| Game Red | 0.60 | 0.24 | 25 | Sudoku game piece |
| Game Orange | 0.68 | 0.22 | 50 | Sudoku game piece |
| Game Yellow | 0.82 | 0.18 | 98 | Sudoku game piece |
| Game Green | 0.70 | 0.20 | 142 | Sudoku game piece |
| Game Teal | 0.72 | 0.16 | 176 | Sudoku game piece |
| Game Blue | 0.65 | 0.20 | 265 | Sudoku game piece |
| Game Purple | 0.68 | 0.18 | 310 | Sudoku game piece |
| Game Pink | 0.75 | 0.19 | 347 | Sudoku game piece |
| Game White | 0.95 | 0.02 | 280 | Sudoku game piece |

## Typography
| Type | Font | Weight | Usage |
|------|------|--------|-------|
| Display | Plus Jakarta Sans | 700 | Headers, titles, score |
| Body | Satoshi | 400–700 | UI text, labels, descriptions |
| Mono | JetBrains Mono | 400 | Technical, times, stats |

## Structural Zones
| Zone | Background | Border | Elevation | Purpose |
|------|------------|--------|-----------|---------|
| Status Bar (Top) | 0.12 0 0 | 0.20 0 0 | Card | Score, moves, timer |
| Game Grid Area | 0.07 0 0 | N/A | Flat | 9x9 Sudoku grid (content focus) |
| Color Palette (Bottom) | 0.12 0 0 | 0.20 0 0 | Card | 9 circular color buttons, selector ring |
| Button Zone | 0.12 0 0 | 0.20 0 0 | Card | Secondary controls (settings, hints, etc.) |

## Shape Language
- **Grid cells:** Minimal rounding (0–4px) to preserve geometric precision.
- **Color buttons:** Circular (full border-radius) for palette selector.
- **Cards/modals:** 8px subtle rounding for overlay elements.
- **Interactive elements:** 4px rounding for buttons, inputs.

## Component Patterns
- **Selected Cell:** Bright white glowing border with continuous pulse animation (glow-pulse: 2s infinite).
- **Color Button (Selected):** Ring indicator glow effect, 3px ring with halo.
- **Locked Cells:** Slightly darker background (0.15 0 0), no interactivity indicator.
- **Box Separators:** Thicker borders (2–3px) at 3x3 box edges; regular 1px grid lines between cells.
- **Error State:** Red/destructive glow + shake animation (0.2s).
- **Box Complete:** Glow cascade effect (consecutive box highlight animation).
- **Victory Animation:** Confetti fall + celebratory pulse on all cells.

## Motion & Choreography
- **Cell Fill:** 0.3s ease-out scale + opacity (0.8 → 1.0, scale 0.8 → 1.0).
- **Selection Pulse:** 2s infinite glow-pulse (box-shadow amplitude oscillation).
- **Box Completion:** Staggered glow effect across 3x3 boxes (~0.4s cascade).
- **Victory Celebration:** Confetti animation 3s + pulse on entire grid + sound effect.
- **Error Shake:** 0.2s shake animation + red glow flash.
- **Hint Reveal:** Subtle glow + gentle bounce animation on hint cells.
- **Transition:** All 0.3s cubic-bezier(0.4, 0, 0.2, 1) for UI elements.

## Spacing & Rhythm
- **Grid Gap:** 2px between cells; 4px between 3x3 boxes.
- **Color Palette Spacing:** 16px between circular buttons, 8px padding inside container.
- **Status Bar Padding:** 16px top/bottom, 20px left/right.
- **Button Group:** 12px between buttons, 16px margins.
- **Safe Areas:** 16px minimum padding on mobile (viewport edge to interactive elements).

## Differentiation
The nine vivid, saturated game colors are the design identity — each highly distinct for instant recognition and colorblind accessibility. No generic UI; every interface element supports gameplay clarity. The deep navy background ensures game colors pop without visual competition. Glowing effects are game-semantic (selection glow = intent, error glow = mistake, completion glow = success) — not decorative.

## Signature Detail
Glow-pulse effect on selected cells creates a breathing, alive quality while maintaining premium polish. The effect is achieved via OKLCH-based CSS variables and box-shadow cascade animation — no image assets needed. Pairs with subtle sound feedback to create a cohesive interactive experience.

## Constraints
- All colors use OKLCH CSS variables (no hex, no RGB literals).
- Animations locked to 60fps choreography (cubic-bezier easing, no bouncy defaults).
- Mobile-first: full viewport gameplay on 320px+ screens.
- Accessibility: Game colors meet WCAG contrast requirements; sound is optional (visual feedback always present).
- No placeholders: every control is functional and connected to game state.
