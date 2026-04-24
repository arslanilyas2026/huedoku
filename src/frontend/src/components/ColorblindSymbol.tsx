import type { GameColor } from "@/types/game";

/**
 * Symbols assigned to each game color for colorblind accessibility.
 * Chosen to be visually distinct at small sizes.
 */
const COLOR_SYMBOLS: Record<GameColor, string> = {
  red: "●", // filled circle
  orange: "■", // filled square
  yellow: "▲", // filled triangle
  green: "★", // filled star
  teal: "♦", // filled diamond
  blue: "✚", // filled plus/cross
  purple: "⬟", // filled pentagon (or fallback: ⬡)
  pink: "♥", // filled heart
  white: "✦", // 4-point star
};

/**
 * For light-colored cells (white), use a dark symbol so it's visible.
 * All other cells use white symbols on their vivid backgrounds.
 */
const DARK_SYMBOL_COLORS: Partial<Record<GameColor, true>> = {
  white: true,
  yellow: true,
};

interface ColorblindSymbolProps {
  color: GameColor;
  /** Font size in pixels. Defaults to undefined (uses CSS percentage via fontSize). */
  size?: number;
  className?: string;
}

/**
 * Renders a centered, absolutely-positioned symbol overlay for colorblind mode.
 * Must be placed inside a `position: relative` container.
 */
export function ColorblindSymbol({
  color,
  size,
  className = "",
}: ColorblindSymbolProps) {
  const symbol = COLOR_SYMBOLS[color];
  const isDark = !!DARK_SYMBOL_COLORS[color];
  const symbolColor = isDark ? "#111111" : "#ffffff";

  return (
    <span
      className={`absolute inset-0 flex items-center justify-center pointer-events-none select-none ${className}`}
      style={{
        zIndex: 10,
        fontSize: size !== undefined ? `${size}px` : "40%",
        color: symbolColor,
        lineHeight: 1,
        fontFamily:
          "system-ui, -apple-system, 'Segoe UI Symbol', 'Apple Color Emoji', sans-serif",
        // Subtle text shadow so symbol is visible even on mid-tones
        textShadow: isDark
          ? "0 1px 2px rgba(255,255,255,0.3)"
          : "0 1px 3px rgba(0,0,0,0.6)",
      }}
      aria-hidden="true"
    >
      {symbol}
    </span>
  );
}
