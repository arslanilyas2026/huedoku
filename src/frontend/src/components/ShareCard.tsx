import { COLOR_VALUES, GAME_COLORS, MODES, MODE_COLORS } from "@/types/game";
import type { ColorIndex, Difficulty, GameMode } from "@/types/game";
import { Check, Copy, Download, Share2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

// ─── Types ────────────────────────────────────────────────────
interface ShareCardProps {
  mode: GameMode;
  difficulty: Difficulty;
  level: number;
  isDaily: boolean;
  dailyNumber?: number;
  elapsed: number;
  mistakes: number;
  hintsUsed: number;
  stars: number;
  grid: (ColorIndex | null)[];
  onClose: () => void;
}

// ─── Helpers ──────────────────────────────────────────────────
function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function colorIndexToHex(idx: ColorIndex | null, mode: GameMode): string {
  if (idx === null) return "#1a1a2e";
  const modeColors = MODE_COLORS[mode];
  const color = modeColors[idx - 1];
  if (!color) return "#1a1a2e";
  return COLOR_VALUES[color];
}

// Removed isLightColor — reserved for future colorblind symbol overlay

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  filled: boolean,
) {
  const outerR = size;
  const innerR = size * 0.38;
  const spikes = 5;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const angle = (i * Math.PI) / spikes - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.closePath();
  if (filled) {
    ctx.fillStyle = "#FFD700";
    ctx.fill();
  } else {
    ctx.fillStyle = "#333";
    ctx.fill();
    ctx.strokeStyle = "#555";
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

// Draw the colorful ring "O" logo on canvas
function drawRingO(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
) {
  const total = 9;
  const sweep = (2 * Math.PI) / total;
  const gapRad = (3 * Math.PI) / 180;
  const colors = GAME_COLORS.map((c) => COLOR_VALUES[c]);

  for (let i = 0; i < total; i++) {
    const startAngle = i * sweep - Math.PI / 2 + gapRad / 2;
    const endAngle = (i + 1) * sweep - Math.PI / 2 - gapRad / 2;
    ctx.beginPath();
    ctx.arc(cx, cy, outerR, startAngle, endAngle);
    ctx.arc(cx, cy, innerR, endAngle, startAngle, true);
    ctx.closePath();
    ctx.fillStyle = colors[i];
    ctx.fill();
  }
}

// Draw a colored grid visualization
function drawColorGrid(
  ctx: CanvasRenderingContext2D,
  grid: (ColorIndex | null)[],
  mode: GameMode,
  startX: number,
  startY: number,
  gridPx: number,
) {
  const { gridSize, boxRows, boxCols } = MODES[mode];
  const cellSize = gridPx / gridSize;

  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      const idx = r * gridSize + c;
      const colorIdx = grid[idx] ?? null;
      const hex = colorIndexToHex(colorIdx, mode);
      const x = startX + c * cellSize;
      const y = startY + r * cellSize;

      // Cell background
      ctx.fillStyle = hex;
      ctx.fillRect(x, y, cellSize, cellSize);

      // Cell border
      ctx.strokeStyle = "rgba(255,255,255,0.18)";
      ctx.lineWidth = 0.5;
      ctx.strokeRect(x, y, cellSize, cellSize);
    }
  }

  // Box dividers for modes with boxes
  if (boxRows > 0 && boxCols > 0) {
    ctx.strokeStyle = "rgba(255,255,255,0.5)";
    ctx.lineWidth = 2;
    for (let r = 0; r <= gridSize; r += boxRows) {
      ctx.beginPath();
      ctx.moveTo(startX, startY + r * cellSize);
      ctx.lineTo(startX + gridPx, startY + r * cellSize);
      ctx.stroke();
    }
    for (let c = 0; c <= gridSize; c += boxCols) {
      ctx.beginPath();
      ctx.moveTo(startX + c * cellSize, startY);
      ctx.lineTo(startX + c * cellSize, startY + gridPx);
      ctx.stroke();
    }
  }

  // Outer border
  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  ctx.lineWidth = 2;
  ctx.strokeRect(startX, startY, gridPx, gridPx);
}

// ─── Main Canvas Draw ─────────────────────────────────────────
function drawCard(canvas: HTMLCanvasElement, props: ShareCardProps) {
  const {
    mode,
    difficulty,
    level,
    isDaily,
    dailyNumber,
    elapsed,
    mistakes,
    hintsUsed,
    stars,
    grid,
  } = props;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const W = 1080;
  const H = 1080;
  canvas.width = W;
  canvas.height = H;

  // ── Background ──
  ctx.save();
  roundRect(ctx, 0, 0, W, H, 40);
  ctx.clip();

  // Base fill
  ctx.fillStyle = "#0A0A1A";
  ctx.fillRect(0, 0, W, H);

  // Subtle radial gradient overlay
  const grad = ctx.createRadialGradient(540, 440, 60, 540, 440, 580);
  grad.addColorStop(0, "#1a1a3e");
  grad.addColorStop(1, "#0A0A1A");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // ── TOP SECTION ──
  // "HueDoku" text — draw "HueD" + ring "O" + "ku"
  const logoY = 110;
  const fontSize = 80;
  ctx.font = `bold ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  ctx.textAlign = "center";

  // Measure full text to position the ring
  const fullText = "HueDOku";
  const totalWidth = ctx.measureText(fullText).width;
  const charWidth_O = ctx.measureText("O").width;
  const leftTextWidth = ctx.measureText("HueD").width;
  const startX = W / 2 - totalWidth / 2;

  // Draw "HueD"
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "left";
  ctx.fillText("HueD", startX, logoY);

  // Draw ring O at position after "HueD"
  const ringX = startX + leftTextWidth + charWidth_O / 2;
  const ringY = logoY - fontSize * 0.35;
  const ringOuter = fontSize * 0.36;
  const ringInner = fontSize * 0.2;
  drawRingO(ctx, ringX, ringY, ringOuter, ringInner);

  // Draw "ku"
  ctx.fillStyle = "#ffffff";
  ctx.fillText("ku", startX + leftTextWidth + charWidth_O, logoY);

  ctx.textAlign = "center";

  // Subtitle
  ctx.font = `500 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.letterSpacing = "4px";
  ctx.fillText("COLOR  SUDOKU  PUZZLE", W / 2, logoY + 52);
  ctx.letterSpacing = "0px";

  // ── DIVIDER ──
  ctx.strokeStyle = "rgba(255,255,255,0.1)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(140, 208);
  ctx.lineTo(W - 140, 208);
  ctx.stroke();

  // ── MIDDLE SECTION ──
  // Mode label
  const modeLabels: Record<GameMode, string> = {
    mini: "Mini 3×3",
    mid: "Mid 6×6",
    classic: "Classic 9×9",
  };
  ctx.font = `bold 42px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  ctx.fillStyle = "#ffffff";
  ctx.fillText(modeLabels[mode], W / 2, 268);

  // Puzzle info
  const diffLabel = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
  const puzzleInfo = isDaily
    ? `Daily #${dailyNumber ?? level} — ${diffLabel}`
    : `${diffLabel} — Level ${level}`;
  ctx.font = `500 30px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  ctx.fillStyle = "rgba(255,255,255,0.65)";
  ctx.fillText(puzzleInfo, W / 2, 318);

  // Stars
  const starSize = 34;
  const starSpacing = 90;
  const starsStartX = W / 2 - starSpacing;
  for (let i = 1; i <= 3; i++) {
    drawStar(
      ctx,
      starsStartX + (i - 1) * starSpacing,
      390,
      starSize,
      i <= stars,
    );
  }

  // ── STATS GRID ──
  const boxW = 230;
  const boxH = 110;
  const boxGap = 20;
  const gridW = boxW * 2 + boxGap;
  const statsStartX = (W - gridW) / 2;
  const statsStartY = 455;

  // Accuracy
  const { gridSize } = MODES[mode];
  const totalCells = gridSize * gridSize;
  const accuracy = Math.max(0, Math.round((1 - mistakes / totalCells) * 100));

  const statsData = [
    {
      label: "Time",
      value: formatTime(elapsed),
      x: statsStartX,
      y: statsStartY,
    },
    {
      label: "Mistakes",
      value: String(mistakes),
      x: statsStartX + boxW + boxGap,
      y: statsStartY,
    },
    {
      label: "Hints",
      value: String(hintsUsed),
      x: statsStartX,
      y: statsStartY + boxH + boxGap,
    },
    {
      label: "Accuracy",
      value: `${accuracy}%`,
      x: statsStartX + boxW + boxGap,
      y: statsStartY + boxH + boxGap,
    },
  ];

  for (const stat of statsData) {
    // Box background
    roundRect(ctx, stat.x, stat.y, boxW, boxH, 16);
    ctx.fillStyle = "rgba(255,255,255,0.05)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Label
    ctx.font = `500 20px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.textAlign = "center";
    ctx.fillText(stat.label, stat.x + boxW / 2, stat.y + 36);

    // Value
    ctx.font = `bold 44px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
    ctx.fillStyle = "#ffffff";
    ctx.fillText(stat.value, stat.x + boxW / 2, stat.y + 86);
  }

  // ── DIVIDER ──
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(140, 700);
  ctx.lineTo(W - 140, 700);
  ctx.stroke();

  // ── COLOR GRID ──
  const maxGridPx = 340;
  const gridPx = Math.min(maxGridPx, maxGridPx);
  const gridStartX = (W - gridPx) / 2;
  const gridStartY = 718;
  drawColorGrid(ctx, grid, mode, gridStartX, gridStartY, gridPx);

  // ── DIVIDER ──
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(140, 1078 - 180);
  ctx.lineTo(W - 140, 1078 - 180);
  ctx.stroke();

  // ── BOTTOM SECTION ──
  ctx.font = `italic 28px Georgia, "Times New Roman", serif`;
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.textAlign = "center";
  ctx.fillText("Think in Color", W / 2, 930);

  ctx.font = `bold 50px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  ctx.fillStyle = "#ffffff";
  ctx.fillText("HueDoku", W / 2, 990);

  ctx.font = `400 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.fillText("Play free at huedoku.app", W / 2, 1030);

  ctx.restore();
}

// ─── Share Card Component ─────────────────────────────────────
export function ShareCard(props: ShareCardProps) {
  const {
    mode,
    difficulty,
    level,
    isDaily,
    dailyNumber,
    elapsed,
    mistakes,
    stars,
    onClose,
  } = props;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const propsRef = useRef(props);
  propsRef.current = props;
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [showFallback, setShowFallback] = useState(false);
  const [copyDone, setCopyDone] = useState(false);
  const [isGenerating, setIsGenerating] = useState(true);
  const [shareError, setShareError] = useState<string | null>(null);

  // Build emoji text summary
  const modeLabels: Record<GameMode, string> = {
    mini: "Mini 3×3",
    mid: "Mid 6×6",
    classic: "Classic 9×9",
  };
  const diffLabel = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
  const puzzleInfo = isDaily
    ? `Daily #${dailyNumber ?? level} — ${diffLabel}`
    : `${modeLabels[mode]} ${diffLabel} Level ${level}`;
  const starStr = "⭐".repeat(stars);
  const emojiText = `HueDoku — ${puzzleInfo}\n${starStr} | ⏱️ ${formatTime(elapsed)} | ❌ ${mistakes} mistake${mistakes !== 1 ? "s" : ""}\nThink in Color 🎨 huedoku.app`;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      drawCard(canvas, propsRef.current);
      const url = canvas.toDataURL("image/png");
      setPreviewUrl(url);
    } catch (e) {
      console.error("ShareCard draw error:", e);
    } finally {
      setIsGenerating(false);
    }
  }, []);

  async function generateBlob(): Promise<Blob | null> {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), "image/png");
    });
  }

  async function handleShare() {
    setShareError(null);
    const blob = await generateBlob();
    if (!blob) {
      setShowFallback(true);
      return;
    }

    const file = new File([blob], "huedoku-result.png", { type: "image/png" });
    const canShareFiles =
      typeof navigator.share === "function" &&
      typeof navigator.canShare === "function" &&
      navigator.canShare({ files: [file] });

    if (canShareFiles) {
      try {
        await navigator.share({
          title: "HueDoku Result",
          text: emojiText,
          files: [file],
        });
      } catch (err) {
        // User cancelled or unsupported
        if (err instanceof Error && err.name !== "AbortError") {
          setShowFallback(true);
        }
      }
    } else {
      setShowFallback(true);
    }
  }

  function handleDownload() {
    if (!previewUrl) return;
    const a = document.createElement("a");
    a.href = previewUrl;
    a.download = "huedoku-result.png";
    a.click();
  }

  async function handleCopyImage() {
    if (!canvasRef.current) return;
    try {
      const blob = await generateBlob();
      if (!blob) throw new Error("No blob");
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": blob }),
      ]);
      setCopyDone(true);
      setTimeout(() => setCopyDone(false), 2500);
    } catch {
      // Fallback: copy text
      await navigator.clipboard.writeText(emojiText);
      setCopyDone(true);
      setTimeout(() => setCopyDone(false), 2500);
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center px-4"
        style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        data-ocid="share_card.dialog"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {/* Hidden canvas — always rendered for generation */}
        <canvas ref={canvasRef} style={{ display: "none" }} tabIndex={-1} />

        <motion.div
          className="relative w-full max-w-sm flex flex-col gap-4"
          initial={{ scale: 0.85, y: 30, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 20, opacity: 0 }}
          transition={{ type: "spring", bounce: 0.35, duration: 0.5 }}
        >
          {/* Close button */}
          <button
            type="button"
            data-ocid="share_card.close_button"
            onClick={onClose}
            className="absolute -top-2 -right-2 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all active:scale-95"
            style={{ background: "#ffffff18", border: "1px solid #ffffff25" }}
            aria-label="Close share card"
          >
            <X size={16} className="text-white" />
          </button>

          {/* Card preview */}
          <div
            className="w-full rounded-2xl overflow-hidden"
            style={{
              border: "1px solid rgba(255,255,255,0.12)",
              background: "#0A0A1A",
            }}
          >
            {isGenerating ? (
              <div
                className="w-full flex items-center justify-center"
                style={{ height: 300 }}
              >
                <div
                  className="w-10 h-10 rounded-full border-2 border-t-transparent animate-spin"
                  style={{ borderColor: "#4361EE #4361EE #4361EE transparent" }}
                />
              </div>
            ) : previewUrl ? (
              <img
                src={previewUrl}
                alt="Your HueDoku result card"
                className="w-full h-auto"
                style={{ display: "block" }}
              />
            ) : (
              <div
                className="w-full flex items-center justify-center text-sm"
                style={{ height: 220, color: "rgba(255,255,255,0.4)" }}
              >
                Preview unavailable
              </div>
            )}
          </div>

          {/* Emoji text preview */}
          <div
            className="w-full rounded-xl px-4 py-3 text-xs font-mono leading-relaxed"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "rgba(255,255,255,0.7)",
              whiteSpace: "pre-line",
            }}
          >
            {emojiText}
          </div>

          {shareError && (
            <p className="text-xs text-center" style={{ color: "#FF6B9D" }}>
              {shareError}
            </p>
          )}

          {/* Action buttons */}
          {!showFallback ? (
            <button
              type="button"
              data-ocid="share_card.share_button"
              onClick={handleShare}
              disabled={isGenerating}
              className="w-full py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
              style={{
                background: "linear-gradient(135deg, #4361EE, #7B2D8B)",
                boxShadow: "0 0 28px #4361EE40",
                color: "#fff",
              }}
            >
              <Share2 size={18} />
              Share Result 📤
            </button>
          ) : (
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                data-ocid="share_card.download_button"
                onClick={handleDownload}
                disabled={!previewUrl}
                className="w-full py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-40"
                style={{
                  background: "linear-gradient(135deg, #4361EE, #7B2D8B)",
                  boxShadow: "0 0 20px #4361EE35",
                  color: "#fff",
                }}
              >
                <Download size={16} />
                Download Image
              </button>
              <button
                type="button"
                data-ocid="share_card.copy_button"
                onClick={handleCopyImage}
                className="w-full py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all active:scale-95"
                style={{
                  background: copyDone ? "#06D6A015" : "rgba(255,255,255,0.08)",
                  border: `1px solid ${copyDone ? "#06D6A040" : "rgba(255,255,255,0.15)"}`,
                  color: copyDone ? "#06D6A0" : "rgba(255,255,255,0.9)",
                }}
              >
                {copyDone ? <Check size={16} /> : <Copy size={16} />}
                {copyDone ? "Copied!" : "Copy to Clipboard"}
              </button>
            </div>
          )}

          {showFallback && (
            <button
              type="button"
              data-ocid="share_card.back_button"
              onClick={() => setShowFallback(false)}
              className="w-full py-2.5 text-sm font-medium transition-all active:scale-95"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              ← Back
            </button>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
