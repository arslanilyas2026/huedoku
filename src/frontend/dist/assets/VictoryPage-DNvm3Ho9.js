import { r as reactExports, j as jsxRuntimeExports, u as useNavigate } from "./index-DjEu5d0X.js";
import { M as MODES, G as GAME_COLORS, C as COLOR_VALUES, a as MODE_COLORS } from "./game-DzXxK-_f.js";
import { A as AnimatePresence } from "./index-D-5MhXrR.js";
import { m as motion } from "./proxy-9sjQmw_1.js";
import { c as createLucideIcon } from "./createLucideIcon-bq_6S0Iu.js";
import { f as formatTime$1 } from "./formatTime-DE8aADJR.js";
import { h as haptic, f as HAPTIC_VICTORY } from "./haptics-DFKJl0pv.js";
import { u as useDailyStore, g as getPKTDateString } from "./dailyStore-DM49JzsS.js";
import { u as useGameStore } from "./gameStore-DFhKiC1A.js";
import { u as useProgressStore } from "./progressStore-CDU8czZ_.js";
import { u as useStatsStore } from "./statsStore-DUoRCuyN.js";
import { T as Trophy } from "./trophy-DBAJZNJH.js";
import { H as House, R as RefreshCw } from "./refresh-cw-CZmiJXRM.js";
import { S as Star } from "./star-B_L6RqkN.js";
import "./settingsStore-Bb4_cbWp.js";
import "./sounds-XMHH0pp-.js";
import "./storage-De2iMBRC.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
];
const LockOpen = createLucideIcon("lock-open", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
];
const Share2 = createLucideIcon("share-2", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode);
function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}
function colorIndexToHex(idx, mode) {
  if (idx === null) return "#1a1a2e";
  const modeColors = MODE_COLORS[mode];
  const color = modeColors[idx - 1];
  if (!color) return "#1a1a2e";
  return COLOR_VALUES[color];
}
function roundRect(ctx, x, y, w, h, r) {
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
function drawStar(ctx, cx, cy, size, filled) {
  const outerR = size;
  const innerR = size * 0.38;
  const spikes = 5;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const angle = i * Math.PI / spikes - Math.PI / 2;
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
function drawRingO(ctx, cx, cy, outerR, innerR) {
  const total = 9;
  const sweep = 2 * Math.PI / total;
  const gapRad = 3 * Math.PI / 180;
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
function drawColorGrid(ctx, grid, mode, startX, startY, gridPx) {
  const { gridSize, boxRows, boxCols } = MODES[mode];
  const cellSize = gridPx / gridSize;
  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      const idx = r * gridSize + c;
      const colorIdx = grid[idx] ?? null;
      const hex = colorIndexToHex(colorIdx, mode);
      const x = startX + c * cellSize;
      const y = startY + r * cellSize;
      ctx.fillStyle = hex;
      ctx.fillRect(x, y, cellSize, cellSize);
      ctx.strokeStyle = "rgba(255,255,255,0.18)";
      ctx.lineWidth = 0.5;
      ctx.strokeRect(x, y, cellSize, cellSize);
    }
  }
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
  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  ctx.lineWidth = 2;
  ctx.strokeRect(startX, startY, gridPx, gridPx);
}
function drawCard(canvas, props) {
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
    grid
  } = props;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const W = 1080;
  const H = 1080;
  canvas.width = W;
  canvas.height = H;
  ctx.save();
  roundRect(ctx, 0, 0, W, H, 40);
  ctx.clip();
  ctx.fillStyle = "#0A0A1A";
  ctx.fillRect(0, 0, W, H);
  const grad = ctx.createRadialGradient(540, 440, 60, 540, 440, 580);
  grad.addColorStop(0, "#1a1a3e");
  grad.addColorStop(1, "#0A0A1A");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
  const logoY = 110;
  const fontSize = 80;
  ctx.font = `bold ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  ctx.textAlign = "center";
  const fullText = "HueDOku";
  const totalWidth = ctx.measureText(fullText).width;
  const charWidth_O = ctx.measureText("O").width;
  const leftTextWidth = ctx.measureText("HueD").width;
  const startX = W / 2 - totalWidth / 2;
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "left";
  ctx.fillText("HueD", startX, logoY);
  const ringX = startX + leftTextWidth + charWidth_O / 2;
  const ringY = logoY - fontSize * 0.35;
  const ringOuter = fontSize * 0.36;
  const ringInner = fontSize * 0.2;
  drawRingO(ctx, ringX, ringY, ringOuter, ringInner);
  ctx.fillStyle = "#ffffff";
  ctx.fillText("ku", startX + leftTextWidth + charWidth_O, logoY);
  ctx.textAlign = "center";
  ctx.font = `500 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.letterSpacing = "4px";
  ctx.fillText("COLOR  SUDOKU  PUZZLE", W / 2, logoY + 52);
  ctx.letterSpacing = "0px";
  ctx.strokeStyle = "rgba(255,255,255,0.1)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(140, 208);
  ctx.lineTo(W - 140, 208);
  ctx.stroke();
  const modeLabels = {
    mini: "Mini 3×3",
    mid: "Mid 6×6",
    classic: "Classic 9×9"
  };
  ctx.font = `bold 42px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  ctx.fillStyle = "#ffffff";
  ctx.fillText(modeLabels[mode], W / 2, 268);
  const diffLabel = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
  const puzzleInfo = isDaily ? `Daily #${dailyNumber ?? level} — ${diffLabel}` : `${diffLabel} — Level ${level}`;
  ctx.font = `500 30px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  ctx.fillStyle = "rgba(255,255,255,0.65)";
  ctx.fillText(puzzleInfo, W / 2, 318);
  const starSize = 34;
  const starSpacing = 90;
  const starsStartX = W / 2 - starSpacing;
  for (let i = 1; i <= 3; i++) {
    drawStar(
      ctx,
      starsStartX + (i - 1) * starSpacing,
      390,
      starSize,
      i <= stars
    );
  }
  const boxW = 230;
  const boxH = 110;
  const boxGap = 20;
  const gridW = boxW * 2 + boxGap;
  const statsStartX = (W - gridW) / 2;
  const statsStartY = 455;
  const { gridSize } = MODES[mode];
  const totalCells = gridSize * gridSize;
  const accuracy = Math.max(0, Math.round((1 - mistakes / totalCells) * 100));
  const statsData = [
    {
      label: "Time",
      value: formatTime(elapsed),
      x: statsStartX,
      y: statsStartY
    },
    {
      label: "Mistakes",
      value: String(mistakes),
      x: statsStartX + boxW + boxGap,
      y: statsStartY
    },
    {
      label: "Hints",
      value: String(hintsUsed),
      x: statsStartX,
      y: statsStartY + boxH + boxGap
    },
    {
      label: "Accuracy",
      value: `${accuracy}%`,
      x: statsStartX + boxW + boxGap,
      y: statsStartY + boxH + boxGap
    }
  ];
  for (const stat of statsData) {
    roundRect(ctx, stat.x, stat.y, boxW, boxH, 16);
    ctx.fillStyle = "rgba(255,255,255,0.05)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.font = `500 20px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.textAlign = "center";
    ctx.fillText(stat.label, stat.x + boxW / 2, stat.y + 36);
    ctx.font = `bold 44px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
    ctx.fillStyle = "#ffffff";
    ctx.fillText(stat.value, stat.x + boxW / 2, stat.y + 86);
  }
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(140, 700);
  ctx.lineTo(W - 140, 700);
  ctx.stroke();
  const maxGridPx = 340;
  const gridPx = Math.min(maxGridPx, maxGridPx);
  const gridStartX = (W - gridPx) / 2;
  const gridStartY = 718;
  drawColorGrid(ctx, grid, mode, gridStartX, gridStartY, gridPx);
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(140, 1078 - 180);
  ctx.lineTo(W - 140, 1078 - 180);
  ctx.stroke();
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
function ShareCard(props) {
  const {
    mode,
    difficulty,
    level,
    isDaily,
    dailyNumber,
    elapsed,
    mistakes,
    stars,
    onClose
  } = props;
  const canvasRef = reactExports.useRef(null);
  const propsRef = reactExports.useRef(props);
  propsRef.current = props;
  const [previewUrl, setPreviewUrl] = reactExports.useState(null);
  const [showFallback, setShowFallback] = reactExports.useState(false);
  const [copyDone, setCopyDone] = reactExports.useState(false);
  const [isGenerating, setIsGenerating] = reactExports.useState(true);
  const [shareError, setShareError] = reactExports.useState(null);
  const modeLabels = {
    mini: "Mini 3×3",
    mid: "Mid 6×6",
    classic: "Classic 9×9"
  };
  const diffLabel = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
  const puzzleInfo = isDaily ? `Daily #${dailyNumber ?? level} — ${diffLabel}` : `${modeLabels[mode]} ${diffLabel} Level ${level}`;
  const starStr = "⭐".repeat(stars);
  const emojiText = `HueDoku — ${puzzleInfo}
${starStr} | ⏱️ ${formatTime(elapsed)} | ❌ ${mistakes} mistake${mistakes !== 1 ? "s" : ""}
Think in Color 🎨 huedoku.app`;
  reactExports.useEffect(() => {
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
  async function generateBlob() {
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
    const canShareFiles = typeof navigator.share === "function" && typeof navigator.canShare === "function" && navigator.canShare({ files: [file] });
    if (canShareFiles) {
      try {
        await navigator.share({
          title: "HueDoku Result",
          text: emojiText,
          files: [file]
        });
      } catch (err) {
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
        new ClipboardItem({ "image/png": blob })
      ]);
      setCopyDone(true);
      setTimeout(() => setCopyDone(false), 2500);
    } catch {
      await navigator.clipboard.writeText(emojiText);
      setCopyDone(true);
      setTimeout(() => setCopyDone(false), 2500);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "fixed inset-0 z-50 flex items-center justify-center px-4",
      style: { background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" },
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      "data-ocid": "share_card.dialog",
      onClick: (e) => {
        if (e.target === e.currentTarget) onClose();
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("canvas", { ref: canvasRef, style: { display: "none" }, tabIndex: -1 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "relative w-full max-w-sm flex flex-col gap-4",
            initial: { scale: 0.85, y: 30, opacity: 0 },
            animate: { scale: 1, y: 0, opacity: 1 },
            exit: { scale: 0.9, y: 20, opacity: 0 },
            transition: { type: "spring", bounce: 0.35, duration: 0.5 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "share_card.close_button",
                  onClick: onClose,
                  className: "absolute -top-2 -right-2 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all active:scale-95",
                  style: { background: "#ffffff18", border: "1px solid #ffffff25" },
                  "aria-label": "Close share card",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 16, className: "text-white" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-full rounded-2xl overflow-hidden",
                  style: {
                    border: "1px solid rgba(255,255,255,0.12)",
                    background: "#0A0A1A"
                  },
                  children: isGenerating ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-full flex items-center justify-center",
                      style: { height: 300 },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-10 h-10 rounded-full border-2 border-t-transparent animate-spin",
                          style: { borderColor: "#4361EE #4361EE #4361EE transparent" }
                        }
                      )
                    }
                  ) : previewUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: previewUrl,
                      alt: "Your HueDoku result card",
                      className: "w-full h-auto",
                      style: { display: "block" }
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-full flex items-center justify-center text-sm",
                      style: { height: 220, color: "rgba(255,255,255,0.4)" },
                      children: "Preview unavailable"
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-full rounded-xl px-4 py-3 text-xs font-mono leading-relaxed",
                  style: {
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.7)",
                    whiteSpace: "pre-line"
                  },
                  children: emojiText
                }
              ),
              shareError && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-center", style: { color: "#FF6B9D" }, children: shareError }),
              !showFallback ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  "data-ocid": "share_card.share_button",
                  onClick: handleShare,
                  disabled: isGenerating,
                  className: "w-full py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50",
                  style: {
                    background: "linear-gradient(135deg, #4361EE, #7B2D8B)",
                    boxShadow: "0 0 28px #4361EE40",
                    color: "#fff"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { size: 18 }),
                    "Share Result 📤"
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "share_card.download_button",
                    onClick: handleDownload,
                    disabled: !previewUrl,
                    className: "w-full py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-40",
                    style: {
                      background: "linear-gradient(135deg, #4361EE, #7B2D8B)",
                      boxShadow: "0 0 20px #4361EE35",
                      color: "#fff"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 16 }),
                      "Download Image"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "share_card.copy_button",
                    onClick: handleCopyImage,
                    className: "w-full py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all active:scale-95",
                    style: {
                      background: copyDone ? "#06D6A015" : "rgba(255,255,255,0.08)",
                      border: `1px solid ${copyDone ? "#06D6A040" : "rgba(255,255,255,0.15)"}`,
                      color: copyDone ? "#06D6A0" : "rgba(255,255,255,0.9)"
                    },
                    children: [
                      copyDone ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 16 }),
                      copyDone ? "Copied!" : "Copy to Clipboard"
                    ]
                  }
                )
              ] }),
              showFallback && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "share_card.back_button",
                  onClick: () => setShowFallback(false),
                  className: "w-full py-2.5 text-sm font-medium transition-all active:scale-95",
                  style: { color: "rgba(255,255,255,0.4)" },
                  children: "← Back"
                }
              )
            ]
          }
        )
      ]
    }
  ) });
}
const CONFETTI_COLORS = [
  "#FF3B5C",
  "#FF8C42",
  "#FFD166",
  "#06D6A0",
  "#118AB2",
  "#4361EE",
  "#7B2D8B",
  "#FF6B9D",
  "#F8F9FA"
];
function useParticles(count) {
  return reactExports.useMemo(
    () => Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: 6 + Math.floor(Math.random() * 6),
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      delay: Math.random() * 1.8,
      duration: 2.2 + Math.random() * 1.2,
      shape: Math.random() > 0.5 ? "circle" : "square",
      rotateEnd: 180 + Math.floor(Math.random() * 360),
      drift: (Math.random() - 0.5) * 120
    })),
    [count]
  );
}
function Confetti({ count = 68 }) {
  const particles = useParticles(count);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 pointer-events-none overflow-hidden z-0", children: particles.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: p.shape === "circle" ? "absolute rounded-full" : "absolute rounded-sm",
      style: {
        left: `${p.x}%`,
        top: -p.size * 2,
        width: p.size,
        height: p.size,
        backgroundColor: p.color
      },
      animate: {
        y: ["0vh", "108vh"],
        x: [0, p.drift],
        rotate: [0, p.rotateEnd],
        opacity: [1, 1, 0]
      },
      transition: {
        duration: p.duration,
        delay: p.delay,
        ease: "linear",
        times: [0, 0.7, 1]
      }
    },
    p.id
  )) });
}
function StarRating({ stars }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: "flex gap-2 justify-center",
      initial: { opacity: 0, scale: 0.5 },
      animate: { opacity: 1, scale: 1 },
      transition: { delay: 0.65, type: "spring", bounce: 0.55 },
      children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { scale: 0, rotate: -30 },
          animate: { scale: 1, rotate: 0 },
          transition: {
            delay: 0.7 + (n - 1) * 0.12,
            type: "spring",
            bounce: 0.6
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Star,
            {
              size: 36,
              fill: n <= stars ? "#FFD166" : "transparent",
              stroke: n <= stars ? "#FFD166" : "#ffffff20",
              strokeWidth: 1.5,
              style: n <= stars ? { filter: "drop-shadow(0 0 8px #FFD16680)" } : {}
            }
          )
        },
        n
      ))
    }
  );
}
function ColorWheel() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "relative w-28 h-28",
      initial: { scale: 0, rotate: -180 },
      animate: { scale: 1, rotate: 0 },
      transition: { type: "spring", bounce: 0.5, duration: 0.75 },
      children: [
        GAME_COLORS.map((color, i) => {
          const angle = i * 360 / 9 - 90;
          const rad = angle * Math.PI / 180;
          const r = 42;
          const x = Math.cos(rad) * r;
          const y = Math.sin(rad) * r;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute w-7 h-7 rounded-full",
              style: {
                backgroundColor: COLOR_VALUES[color],
                left: `calc(50% + ${x}px - 14px)`,
                top: `calc(50% + ${y}px - 14px)`,
                boxShadow: `0 0 10px ${COLOR_VALUES[color]}99`
              },
              initial: { scale: 0, opacity: 0 },
              animate: { scale: 1, opacity: 1 },
              transition: { delay: 0.4 + i * 0.07, type: "spring", bounce: 0.6 }
            },
            color
          );
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center text-2xl select-none", children: "🏆" })
      ]
    }
  );
}
function UnlockOverlay({ newMode, onDismiss, onStartNew }) {
  const meta = MODES[newMode];
  const colors = [
    "#FFD166",
    "#FF8C42",
    "#FF3B5C",
    "#06D6A0",
    "#4361EE",
    "#7B2D8B"
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "fixed inset-0 z-50 flex items-center justify-center px-6",
      style: { background: "#0A0A1Af2" },
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.3 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Confetti, { count: 90 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute pointer-events-none",
            style: {
              width: 480,
              height: 480,
              borderRadius: "50%",
              background: "radial-gradient(circle, #FFD16628 0%, #4361EE18 50%, transparent 75%)",
              filter: "blur(60px)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "relative z-10 flex flex-col items-center gap-6 max-w-sm w-full text-center",
            initial: { scale: 0.7, y: 30, opacity: 0 },
            animate: { scale: 1, y: 0, opacity: 1 },
            transition: {
              type: "spring",
              bounce: 0.45,
              duration: 0.65,
              delay: 0.1
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  className: "w-28 h-28 rounded-full flex items-center justify-center relative",
                  style: {
                    background: "linear-gradient(135deg, #FFD16620, #4361EE20)",
                    border: "2px solid #FFD16650",
                    boxShadow: "0 0 60px #FFD16640, 0 0 30px #4361EE30"
                  },
                  animate: {
                    boxShadow: [
                      "0 0 40px #FFD16630",
                      "0 0 80px #FFD16660",
                      "0 0 40px #FFD16630"
                    ]
                  },
                  transition: {
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      LockOpen,
                      {
                        size: 44,
                        style: {
                          color: "#FFD166",
                          filter: "drop-shadow(0 0 12px #FFD16699)"
                        }
                      }
                    ),
                    colors.map((hex, i) => {
                      const angle = i * 360 / colors.length - 90;
                      const rad = angle * Math.PI / 180;
                      const r = 52;
                      return /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.div,
                        {
                          className: "absolute w-4 h-4 rounded-full",
                          style: {
                            backgroundColor: hex,
                            left: `calc(50% + ${Math.cos(rad) * r}px - 8px)`,
                            top: `calc(50% + ${Math.sin(rad) * r}px - 8px)`,
                            boxShadow: `0 0 8px ${hex}`
                          },
                          initial: { scale: 0 },
                          animate: { scale: [0, 1.2, 1] },
                          transition: {
                            delay: 0.3 + i * 0.08,
                            type: "spring",
                            bounce: 0.7
                          }
                        },
                        hex
                      );
                    })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 12 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.4 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "text-sm font-semibold uppercase tracking-widest mb-2",
                        style: { color: "#FFD16699" },
                        children: "New Mode Unlocked"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "h1",
                      {
                        className: "text-4xl font-display font-bold leading-tight",
                        style: {
                          background: "linear-gradient(135deg, #FFD166 0%, #FF8C42 50%, #FF6B9D 100%)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text"
                        },
                        children: [
                          "🎉 ",
                          meta.name,
                          " ",
                          meta.gridSize,
                          "×",
                          meta.gridSize
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base mt-1", style: { color: "#ffffffaa" }, children: newMode === "mid" ? "You've mastered Mini! Ready for the next challenge?" : "You've conquered Mid! Take on the Classic!" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  className: "w-full rounded-2xl py-4 px-5",
                  style: { background: "#ffffff08", border: "1px solid #FFD16630" },
                  initial: { opacity: 0, y: 10 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.55 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm", style: { color: "#ffffffcc" }, children: meta.description }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs mt-1", style: { color: "#ffffff55" }, children: [
                      meta.colorCount,
                      " colors · ",
                      meta.levelsTotal,
                      " levels"
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  className: "w-full flex flex-col gap-3",
                  initial: { opacity: 0, y: 10 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.65 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        "data-ocid": "victory.start_new_mode_button",
                        onClick: onStartNew,
                        className: "w-full py-4 rounded-2xl font-display font-bold text-white text-lg transition-all active:scale-95",
                        style: {
                          background: "linear-gradient(135deg, #FFD166, #FF8C42)",
                          boxShadow: "0 0 30px #FFD16650",
                          color: "#0A0A1A"
                        },
                        children: [
                          "Start Playing ",
                          meta.name,
                          "!"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        "data-ocid": "victory.unlock_home_button",
                        onClick: onDismiss,
                        className: "w-full py-3 rounded-2xl font-medium text-sm transition-all active:scale-95",
                        style: { color: "#ffffff60", background: "transparent" },
                        children: "Go Home"
                      }
                    )
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function TierCompleteCard({ tierName }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "w-full rounded-2xl py-4 px-5 text-center",
      style: {
        background: "linear-gradient(135deg, #FFD16615, #4361EE15)",
        border: "1px solid #FFD16640"
      },
      initial: { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1 },
      transition: { delay: 0.55, type: "spring", bounce: 0.4 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl mb-1", children: "🎖️" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "font-display font-bold text-base",
            style: { color: "#FFD166" },
            children: [
              tierName,
              " Complete!"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs mt-0.5", style: { color: "#ffffff60" }, children: "All 10 levels mastered" })
      ]
    }
  );
}
function VictoryPage() {
  const navigate = useNavigate();
  const {
    difficulty,
    elapsed,
    mistakes,
    hintsRemaining,
    source,
    mode,
    level,
    grid
  } = useGameStore();
  const { completeLevelAction, pendingUnlock, clearPendingUnlock } = useProgressStore();
  const { recordWin, bestTimes, currentStreak } = useStatsStore();
  const { markCompleted, markPuzzleCompleted, isPuzzleCompleted } = useDailyStore();
  const [showShareCard, setShowShareCard] = reactExports.useState(false);
  const [showUnlock, setShowUnlock] = reactExports.useState(false);
  const recordedRef = reactExports.useRef(false);
  reactExports.useEffect(() => {
    haptic(HAPTIC_VICTORY);
  }, []);
  const isDaily = source === "daily";
  const hintsUsed = 3 - hintsRemaining;
  grid.filter((c) => c !== null).length;
  const stars = reactExports.useMemo(() => {
    if (hintsUsed === 0 && mistakes === 0) return 3;
    if (hintsUsed <= 1 && mistakes <= 2) return 2;
    return 1;
  }, [hintsUsed, mistakes]);
  const isLastLevelOfTier = level === 10;
  const isLastLevelOfMode = level === 10 && difficulty === "hard";
  const nextLevel = reactExports.useMemo(() => {
    if (isLastLevelOfMode) return null;
    if (isLastLevelOfTier) {
      const nextDiff = difficulty === "easy" ? "medium" : difficulty === "medium" ? "hard" : null;
      return nextDiff ? { difficulty: nextDiff, level: 1 } : null;
    }
    return { difficulty, level: level + 1 };
  }, [difficulty, level, isLastLevelOfTier, isLastLevelOfMode]);
  const isNewBest = bestTimes[difficulty] !== null && bestTimes[difficulty] === elapsed;
  reactExports.useEffect(() => {
    if (recordedRef.current) return;
    recordedRef.current = true;
    if (isDaily) {
      recordWin(difficulty, elapsed, mode, mistakes);
      const today = getPKTDateString();
      if (!isPuzzleCompleted(today, level)) {
        markPuzzleCompleted(today, level);
      }
      markCompleted(elapsed);
      sessionStorage.setItem("hue9-daily-completed-date", today);
      sessionStorage.setItem("hue9-daily-completed-num", String(level));
    } else {
      completeLevelAction(mode, difficulty, level, stars, elapsed);
      recordWin(difficulty, elapsed, mode, mistakes);
    }
  }, [
    isDaily,
    difficulty,
    elapsed,
    mode,
    level,
    mistakes,
    stars,
    completeLevelAction,
    recordWin,
    markCompleted,
    markPuzzleCompleted,
    isPuzzleCompleted
  ]);
  reactExports.useEffect(() => {
    if (!isDaily && isLastLevelOfMode && pendingUnlock) {
      const t = setTimeout(() => setShowUnlock(true), 1800);
      return () => clearTimeout(t);
    }
  }, [isDaily, isLastLevelOfMode, pendingUnlock]);
  function handleOpenShare() {
    setShowShareCard(true);
  }
  function handleNextLevel() {
    if (!nextLevel) return;
    useGameStore.getState().startGame(mode, nextLevel.difficulty, nextLevel.level, "regular");
    navigate({ to: "/game" });
  }
  function handleUnlockStartNew() {
    if (!pendingUnlock) return;
    const newMode = pendingUnlock;
    clearPendingUnlock();
    setShowUnlock(false);
    useGameStore.getState().startGame(newMode, "easy", 1, "regular");
    navigate({ to: "/game" });
  }
  function handleUnlockGoHome() {
    clearPendingUnlock();
    setShowUnlock(false);
    navigate({ to: "/home" });
  }
  const modeLabel = MODES[mode].name;
  const diffLabel = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-dvh flex flex-col items-center justify-center bg-[#0A0A1A] px-6 text-center relative overflow-hidden",
      "data-ocid": "victory.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Confetti, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "relative z-10 flex flex-col items-center gap-5 max-w-sm w-full",
            initial: { scale: 0.85, opacity: 0 },
            animate: { scale: 1, opacity: 1 },
            transition: { type: "spring", bounce: 0.4, duration: 0.6 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ColorWheel, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.35 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h1",
                      {
                        className: "text-4xl font-display font-bold",
                        style: {
                          background: "linear-gradient(135deg, #FFD166 0%, #FF8C42 40%, #FF6B9D 100%)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text"
                        },
                        children: isNewBest ? "New Best!" : "Puzzle Complete!"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground mt-1 text-sm capitalize tracking-wide", children: [
                      isDaily ? `Daily Challenge · ${diffLabel}` : `${modeLabel} · ${diffLabel} Level ${level}`,
                      isLastLevelOfMode && !isDaily && " · 🏆 Mode Complete!"
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { stars }),
              !isDaily && isLastLevelOfTier && !isLastLevelOfMode && /* @__PURE__ */ jsxRuntimeExports.jsx(TierCompleteCard, { tierName: diffLabel }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "w-full grid grid-cols-3 gap-2.5",
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.5 },
                  "data-ocid": "victory.stats_row",
                  children: [
                    { label: "Time", value: formatTime$1(elapsed) },
                    { label: "Mistakes", value: `${mistakes}/3` },
                    { label: "Hints", value: `${hintsUsed}/3` }
                  ].map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-xl py-3 px-2 flex flex-col items-center",
                      style: { background: "#ffffff08", border: "1px solid #ffffff12" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base font-display font-bold text-foreground leading-tight", children: value }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground mt-0.5", children: label })
                      ]
                    },
                    label
                  ))
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: currentStreak > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  className: "text-sm font-medium px-4 py-1.5 rounded-full",
                  style: {
                    background: "#FFD16618",
                    border: "1px solid #FFD16640",
                    color: "#FFD166"
                  },
                  initial: { opacity: 0, scale: 0.8 },
                  animate: { opacity: 1, scale: 1 },
                  exit: { opacity: 0 },
                  transition: { delay: 0.85 },
                  children: [
                    "🔥 ",
                    currentStreak,
                    " game streak!"
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "w-full flex flex-col gap-3 mt-1",
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.7 },
                  children: isDaily ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        "data-ocid": "victory.back_to_daily_button",
                        onClick: () => navigate({ to: "/daily" }),
                        className: "w-full py-4 rounded-2xl font-display font-bold text-white text-lg flex items-center justify-center gap-2 transition-smooth active:scale-95",
                        style: {
                          background: "#4361EE",
                          boxShadow: "0 0 28px #4361EE55"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { size: 18 }),
                          "Back to Daily"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        "data-ocid": "victory.share_button",
                        onClick: handleOpenShare,
                        className: "w-full py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-smooth active:scale-95",
                        style: {
                          background: "#ffffff0a",
                          border: "1px solid #ffffff18",
                          color: "#ffffffcc"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { size: 16 }),
                          "Share Result 📤"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        "data-ocid": "victory.home_button",
                        onClick: () => navigate({ to: "/home" }),
                        className: "w-full py-3 rounded-2xl font-medium flex items-center justify-center gap-2 text-muted-foreground transition-smooth active:scale-95 border border-border/20",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(House, { size: 15 }),
                          "Go Home"
                        ]
                      }
                    )
                  ] }) : isLastLevelOfMode ? (
                    /* LAST LEVEL OF MODE — just Home (unlock overlay will appear) */
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          "data-ocid": "victory.share_button",
                          onClick: handleOpenShare,
                          className: "w-full py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-smooth active:scale-95",
                          style: {
                            background: "#ffffff0a",
                            border: "1px solid #ffffff18",
                            color: "#ffffffcc"
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { size: 16 }),
                            "Share Result 📤"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          "data-ocid": "victory.home_button",
                          onClick: () => navigate({ to: "/home" }),
                          className: "w-full py-3 rounded-2xl font-medium flex items-center justify-center gap-2 text-muted-foreground transition-smooth active:scale-95 border border-border/20",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(House, { size: 15 }),
                            "Go Home"
                          ]
                        }
                      )
                    ] })
                  ) : nextLevel ? (
                    /* HAS NEXT LEVEL */
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          "data-ocid": "victory.next_level_button",
                          onClick: handleNextLevel,
                          className: "w-full py-4 rounded-2xl font-display font-bold text-white text-lg flex items-center justify-center gap-2 transition-smooth active:scale-95",
                          style: {
                            background: "#4361EE",
                            boxShadow: "0 0 28px #4361EE55"
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 18 }),
                            isLastLevelOfTier ? `Continue to ${difficulty === "easy" ? "Medium" : "Hard"}` : "Next Level"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          "data-ocid": "victory.share_button",
                          onClick: handleOpenShare,
                          className: "w-full py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-smooth active:scale-95",
                          style: {
                            background: "#ffffff0a",
                            border: "1px solid #ffffff18",
                            color: "#ffffffcc"
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { size: 16 }),
                            "Share Result 📤"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          "data-ocid": "victory.home_button",
                          onClick: () => navigate({ to: "/home" }),
                          className: "w-full py-3 rounded-2xl font-medium flex items-center justify-center gap-2 text-muted-foreground transition-smooth active:scale-95 border border-border/20",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(House, { size: 15 }),
                            "Go Home"
                          ]
                        }
                      )
                    ] })
                  ) : (
                    /* Fallback */
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        "data-ocid": "victory.home_button",
                        onClick: () => navigate({ to: "/home" }),
                        className: "w-full py-3 rounded-2xl font-medium flex items-center justify-center gap-2 text-muted-foreground transition-smooth active:scale-95 border border-border/20",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(House, { size: 15 }),
                          "Go Home"
                        ]
                      }
                    )
                  )
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showUnlock && pendingUnlock && /* @__PURE__ */ jsxRuntimeExports.jsx(
          UnlockOverlay,
          {
            newMode: pendingUnlock,
            onDismiss: handleUnlockGoHome,
            onStartNew: handleUnlockStartNew
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showShareCard && /* @__PURE__ */ jsxRuntimeExports.jsx(
          ShareCard,
          {
            mode,
            difficulty,
            level,
            isDaily,
            dailyNumber: isDaily ? level : void 0,
            elapsed,
            mistakes,
            hintsUsed,
            stars,
            grid,
            onClose: () => setShowShareCard(false)
          }
        ) })
      ]
    }
  );
}
export {
  VictoryPage as default
};
