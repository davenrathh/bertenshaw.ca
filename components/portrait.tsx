"use client";

import { useEffect, useRef } from "react";
import { drawSquare, fitCanvas, GREEN, makeCells, SCREEN } from "./pixels";

const COLUMNS = 64;
const HOLD_MS = 900;
const UPGRADE_MS = 1500;
const LENS_RADIUS = 0.17;

/** Draws the photo as an old green screen would, then brings the real one through. */
function run(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const abort = new AbortController();
  const { signal } = abort;
  let frame = 0;
  let last = 0;
  let pointer: { x: number; y: number } | null = null;
  let elapsed = 0;

  const sample = document.createElement("canvas");
  sample.width = sample.height = COLUMNS;
  const sampler = sample.getContext("2d", { willReadFrequently: true });
  const fitted = fitCanvas(canvas);
  if (!sampler || !fitted) throw new Error("This browser cannot draw the portrait effect.");
  sampler.drawImage(image, 0, 0, COLUMNS, COLUMNS);
  const { data } = sampler.getImageData(0, 0, COLUMNS, COLUMNS);

  let { ctx, width } = fitted;
  let size = width / COLUMNS;
  // `shown` is how far each square has come: 0 is the green screen, 1 is the photo.
  const cells = makeCells(COLUMNS, COLUMNS, 1).map((cell) => {
    const i = (cell.y * COLUMNS + cell.x) * 4;
    // Mostly the red channel, which makes a face stand out from greenery behind it.
    const light = (data[i] * 0.85 + data[i + 2] * 0.15) / 255;
    return {
      ...cell,
      light: Math.min(1, Math.max(0.05, light * 1.3 - 0.18)),
      // Uneven reach, so the patch around the pointer has a ragged edge.
      reach: LENS_RADIUS * COLUMNS * (0.7 + Math.random() * 0.5),
      shown: 0,
    };
  });

  const tick = (now: number) => {
    const step = Math.min(50, now - (last || now)) / 1000;
    last = now;
    // Counting drawn time keeps the wave intact if the browser is busy and drops frames.
    elapsed += step * 1000;
    const wave = (elapsed - HOLD_MS) / UPGRADE_MS;
    let moving = wave < 1;
    for (const cell of cells) {
      const near =
        pointer !== null &&
        Math.hypot(cell.x + 0.5 - pointer.x, cell.y + 0.5 - pointer.y) < cell.reach;
      const target = near || wave < cell.start ? 0 : 1;
      if (cell.shown !== target) {
        const change = step * (target ? 3 : 7);
        cell.shown = target
          ? Math.min(1, cell.shown + change)
          : Math.max(0, cell.shown - change);
        moving = true;
      }
      const placed = { ...cell, x: cell.x * size, y: cell.y * size };
      if (cell.shown > 0) {
        drawSquare(ctx, placed, size + 0.5, cell.shown);
        continue;
      }
      ctx.fillStyle = SCREEN;
      ctx.fillRect(placed.x, placed.y, size + 0.5, size + 0.5);
      const grow = Math.min(1, Math.max(0, elapsed / 500 - (cell.y / COLUMNS) * 0.8));
      const side = size * Math.sqrt(cell.light) * 0.94 * grow;
      ctx.fillStyle = GREEN;
      ctx.globalAlpha = 0.35 + cell.light * 0.65;
      ctx.fillRect(placed.x + (size - side) / 2, placed.y + (size - side) / 2, side, side);
      ctx.globalAlpha = 1;
    }
    frame = moving ? requestAnimationFrame(tick) : 0;
    if (!moving) last = 0;
  };
  const wake = () => {
    if (!frame) frame = requestAnimationFrame(tick);
  };

  const follow = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    pointer = {
      x: ((event.clientX - box.left) / box.width) * COLUMNS,
      y: ((event.clientY - box.top) / box.height) * COLUMNS,
    };
    wake();
  };
  const leave = () => {
    pointer = null;
    wake();
  };
  canvas.addEventListener("pointermove", follow, { signal });
  canvas.addEventListener("pointerdown", follow, { signal });
  canvas.addEventListener("pointerleave", leave, { signal });
  canvas.addEventListener("pointercancel", leave, { signal });
  window.addEventListener(
    "resize",
    () => {
      const next = fitCanvas(canvas);
      if (!next) return;
      ({ ctx, width } = next);
      size = width / COLUMNS;
      wake();
    },
    { signal },
  );

  canvas.style.animation = "none";
  canvas.style.background = "transparent";
  frame = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(frame);
    abort.abort();
  };
}

export function Portrait({ alt, src }: { alt: string; src: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const image = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const [cover, photo] = [canvas.current, image.current];
    // CSS hides the canvas for people who turn animations off. They just get the photo.
    if (!cover || !photo || getComputedStyle(cover).display === "none") return;
    let stop: (() => void) | undefined;
    let gone = false;
    photo
      .decode()
      .then(() => {
        if (!gone) stop = run(cover, photo);
      })
      .catch(() => {
        cover.style.display = "none";
      });
    return () => {
      gone = true;
      stop?.();
    };
  }, []);

  return (
    <div className="relative aspect-square w-full max-w-md">
      <img
        alt={alt}
        className="size-full object-cover"
        height={500}
        ref={image}
        src={src}
        width={500}
      />
      <canvas aria-hidden="true" className="portrait-screen absolute inset-0" ref={canvas} />
    </div>
  );
}
