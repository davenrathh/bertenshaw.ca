// The look shared by every "old computer turns modern" effect.

export const SCREEN = "#03120b";
export const GREEN = "#4dff9a";
export const PIXELS = ["#5fd6c4", "#ffd24d", "#ff9b7a", "#0b4f4a"];
export const MONO = 'ui-monospace, "Cascadia Mono", Consolas, Menlo, monospace';

/** How much of the whole change each square takes. */
const CELL_SPAN = 0.22;

export type Cell = { x: number; y: number; start: number; color: string };

/** Covers an area in squares that change in a loose wave, from the bottom to the top. */
export function makeCells(width: number, height: number, size: number): Cell[] {
  const cells: Cell[] = [];
  for (let y = 0; y < height; y += size) {
    for (let x = 0; x < width; x += size) {
      const wave = (1 - y / height) * 0.75 + (x / width) * 0.25;
      cells.push({
        x,
        y,
        start: wave * 0.6 + Math.random() * 0.18,
        color: PIXELS[Math.floor(Math.random() * PIXELS.length)],
      });
    }
  }
  return cells;
}

/** A square lights up in color, then shrinks away to show what is underneath. */
export function drawSquare(ctx: CanvasRenderingContext2D, cell: Cell, size: number, local: number) {
  ctx.clearRect(cell.x, cell.y, size, size);
  if (local >= 1) return;
  const side = size * Math.min(1, (1 - local) * 1.8);
  const inset = (size - side) / 2;
  ctx.fillStyle = cell.color;
  ctx.fillRect(cell.x + inset, cell.y + inset, side, side);
}

/** Clears whatever is drawn on the canvas: 0 leaves it alone, 1 removes it all. */
export function dissolve(
  ctx: CanvasRenderingContext2D,
  cells: Cell[],
  size: number,
  progress: number,
) {
  for (const cell of cells) {
    const local = (progress - cell.start) / CELL_SPAN;
    if (local > 0) drawSquare(ctx, cell, size, local);
  }
}

/** Matches the canvas to its size on screen, and returns a context measured in CSS pixels. */
export function fitCanvas(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  const { clientWidth: width, clientHeight: height } = canvas;
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  return { ctx, width, height };
}
