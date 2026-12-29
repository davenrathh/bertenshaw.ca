// Draws the old computer screen on a canvas. The screen is a green-text copy of whatever is
// on the page: any element with a data-retro attribute is redrawn in the same place, so
// the old version lines up with the modern one when it dissolves.
//
//   data-retro="title"  chunky pixel lettering
//   data-retro="text"   terminal text
//   data-retro="box"    an outlined box
//   data-retro="button" a solid block with dark text

const SCREEN = "#03120b";
const GREEN = "#4dff9a";
const DIM = "#1f9a58";
const PIXELS = ["#5fd6c4", "#ffd24d", "#ff9b7a", "#0b4f4a"];
const MONO = 'ui-monospace, "Cascadia Mono", Consolas, Menlo, monospace';

type Line = { text: string; left: number; top: number; width: number; height: number };

function canvasOf(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  return canvas;
}

/** Splits an element's text into the lines the browser actually wrapped it to. */
function linesOf(element: Element): Line[] {
  const lines: Line[] = [];
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    for (const match of (node.textContent ?? "").matchAll(/\S+/g)) {
      range.setStart(node, match.index);
      range.setEnd(node, match.index + match[0].length);
      const rect = range.getBoundingClientRect();
      const last = lines.at(-1);
      if (last && Math.abs(last.top - rect.top) < rect.height / 2) {
        last.text += ` ${match[0]}`;
        last.width = rect.right - last.left;
      } else {
        lines.push({
          text: match[0],
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
        });
      }
    }
  }
  return lines;
}

function drawTitle(ctx: CanvasRenderingContext2D, element: Element, viewportWidth: number) {
  const style = getComputedStyle(element);
  const size = parseFloat(style.fontSize);
  // Drawing small and scaling up without smoothing gives the chunky pixels.
  const pixel = Math.max(2, Math.round(size / 26));
  for (const line of linesOf(element)) {
    const small = canvasOf(viewportWidth / pixel, (line.height * 1.2) / pixel);
    const s = small.getContext("2d", { willReadFrequently: true });
    if (!s) return;
    s.scale(1 / pixel, 1 / pixel);
    s.font = `${style.fontWeight} ${size}px ${style.fontFamily}`;
    if ("letterSpacing" in s && style.letterSpacing !== "normal") {
      s.letterSpacing = style.letterSpacing;
    }
    s.textBaseline = "middle";
    s.fillStyle = GREEN;
    s.fillText(line.text, line.left, line.height / 2);
    const image = s.getImageData(0, 0, small.width, small.height);
    for (let i = 3; i < image.data.length; i += 4) image.data[i] = image.data[i] > 140 ? 255 : 0;
    s.putImageData(image, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(small, 0, line.top, small.width * pixel, small.height * pixel);
    ctx.imageSmoothingEnabled = true;
  }
}

function drawText(ctx: CanvasRenderingContext2D, element: Element, color: string) {
  const size = parseFloat(getComputedStyle(element).fontSize);
  ctx.fillStyle = color;
  ctx.textBaseline = "middle";
  for (const line of linesOf(element)) {
    const text = line.text.toUpperCase();
    ctx.font = `${size}px ${MONO}`;
    const fitted = Math.min(size, (size * line.width * 1.04) / ctx.measureText(text).width);
    ctx.font = `${fitted}px ${MONO}`;
    ctx.fillText(text, line.left, line.top + line.height / 2);
  }
}

function drawSnapshot(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.shadowColor = "rgba(77, 255, 154, 0.55)";
  ctx.shadowBlur = 10;
  for (const element of document.querySelectorAll("[data-retro]")) {
    const rect = element.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > height || rect.width === 0) continue;
    const kind = element.getAttribute("data-retro");
    if (kind === "title") drawTitle(ctx, element, width);
    else if (kind === "text") drawText(ctx, element, GREEN);
    else if (kind === "box") {
      ctx.strokeStyle = DIM;
      ctx.lineWidth = 2;
      ctx.strokeRect(rect.left + 1, rect.top + 1, rect.width - 2, rect.height - 2);
      ctx.strokeRect(rect.left + 6, rect.top + 6, rect.width - 12, rect.height - 12);
    } else if (kind === "button") {
      ctx.fillStyle = GREEN;
      ctx.fillRect(rect.left, rect.top, rect.width, rect.height);
      ctx.shadowBlur = 0;
      drawText(ctx, element, SCREEN);
      ctx.shadowBlur = 10;
    }
  }
  ctx.shadowBlur = 0;
}

function drawGlass(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
  for (let y = 0; y < height; y += 4) ctx.fillRect(0, y, width, 1.5);
  const [x, y, edge] = [width / 2, height / 2, Math.hypot(width, height) / 2];
  const glow = ctx.createRadialGradient(x, y, 0, x, y, edge);
  glow.addColorStop(0, "rgba(77, 255, 154, 0.1)");
  glow.addColorStop(1, "rgba(77, 255, 154, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);
  const shade = ctx.createRadialGradient(x, y, edge * 0.6, x, y, edge);
  shade.addColorStop(0, "rgba(0, 0, 0, 0)");
  shade.addColorStop(1, "rgba(0, 0, 0, 0.55)");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, width, height);
}

type Cell = { x: number; y: number; start: number; color: string };

export class RetroScreen {
  private ctx: CanvasRenderingContext2D;
  private width = 0;
  private height = 0;
  private scale = 1;
  private cellSize = 24;
  private cells: Cell[] = [];
  private snapshot = canvasOf(1, 1);
  private blank = canvasOf(1, 1);

  constructor(
    private canvas: HTMLCanvasElement,
    private bootLines: string[],
  ) {
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("This browser cannot draw the intro.");
    this.ctx = ctx;
  }

  /** Copies the page as it is laid out now. Call again when the window changes size. */
  capture() {
    this.width = this.canvas.clientWidth;
    this.height = this.canvas.clientHeight;
    this.scale = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(this.width * this.scale);
    this.canvas.height = Math.round(this.height * this.scale);
    this.blank = this.layer(() => {});
    this.snapshot = this.layer((ctx) => drawSnapshot(ctx, this.width, this.height));

    this.cellSize = this.width < 700 ? 22 : 30;
    this.cells = [];
    for (let y = 0; y < this.height; y += this.cellSize) {
      for (let x = 0; x < this.width; x += this.cellSize) {
        const wave = (1 - y / this.height) * 0.75 + (x / this.width) * 0.25;
        this.cells.push({
          x,
          y,
          start: wave * 0.6 + Math.random() * 0.18,
          color: PIXELS[Math.floor(Math.random() * PIXELS.length)],
        });
      }
    }
  }

  private layer(draw: (ctx: CanvasRenderingContext2D) => void) {
    const layer = canvasOf(this.canvas.width, this.canvas.height);
    const ctx = layer.getContext("2d");
    if (!ctx) return layer;
    ctx.scale(this.scale, this.scale);
    ctx.fillStyle = SCREEN;
    ctx.fillRect(0, 0, this.width, this.height);
    draw(ctx);
    drawGlass(ctx, this.width, this.height);
    return layer;
  }

  /** Draws the start-up sequence. `typing` and `scan` each run from 0 to 1, in that order. */
  drawBoot(typing: number, scan: number) {
    const { ctx } = this;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(this.blank, 0, 0);
    ctx.setTransform(this.scale, 0, 0, this.scale, 0, 0);

    const longest = Math.max(...this.bootLines.map((line) => line.length));
    const size = Math.min(20, (this.width - 48) / (longest * 0.6));
    ctx.font = `${size}px ${MONO}`;
    ctx.textBaseline = "top";
    ctx.fillStyle = GREEN;
    let left = Math.floor(typing * this.bootLines.join("").length);
    let cursor = { x: 24, y: 32 };
    this.bootLines.forEach((line, i) => {
      if (left <= 0) return;
      const shown = line.slice(0, left);
      left -= line.length;
      const y = 32 + i * size * 1.7;
      ctx.fillText(shown, 24, y);
      cursor = { x: 24 + ctx.measureText(shown).width + 4, y };
    });
    ctx.fillRect(cursor.x, cursor.y, size * 0.6, size);

    if (scan > 0) {
      const row = scan * this.height;
      const rows = Math.round(row * this.scale);
      if (rows > 0) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(this.snapshot, 0, 0, this.canvas.width, rows, 0, 0, this.canvas.width, rows);
        ctx.setTransform(this.scale, 0, 0, this.scale, 0, 0);
      }
      ctx.fillStyle = "rgba(77, 255, 154, 0.7)";
      ctx.fillRect(0, row, this.width, 3);
    }
  }

  /** Draws the change from old to modern: 0 is all old, 1 is all modern. */
  drawUpgrade(progress: number) {
    const { ctx, cellSize } = this;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.drawImage(this.snapshot, 0, 0);
    ctx.setTransform(this.scale, 0, 0, this.scale, 0, 0);
    for (const cell of this.cells) {
      const local = (progress - cell.start) / 0.22;
      if (local <= 0) continue;
      ctx.clearRect(cell.x, cell.y, cellSize, cellSize);
      if (local >= 1) continue;
      // Each square lights up in color, then shrinks away to show the page underneath.
      const size = cellSize * Math.min(1, (1 - local) * 1.8);
      const inset = (cellSize - size) / 2;
      ctx.fillStyle = cell.color;
      ctx.fillRect(cell.x + inset, cell.y + inset, size, size);
    }
  }
}
