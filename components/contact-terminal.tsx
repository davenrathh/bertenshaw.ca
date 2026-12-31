"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { Problem } from "@/content/site";
import { dissolve, fitCanvas, GREEN, makeCells, MONO, SCREEN } from "./pixels";

const TYPING_MS = 900;
const PAUSE_MS = 250;
const UPGRADE_MS = 1100;
const CELL = 22;

/** Types the lines on an old screen, then breaks it up to show the email underneath. */
function playUpgrade(canvas: HTMLCanvasElement, lines: string[], done: () => void) {
  const fitted = fitCanvas(canvas);
  if (!fitted) {
    done();
    return () => {};
  }
  const { ctx, width, height } = fitted;
  const cells = makeCells(width, height, CELL);
  const longest = Math.max(...lines.map((line) => line.length));
  const size = Math.min(18, (width - 56) / (longest * 0.6));
  const started = performance.now();
  let frame = 0;

  const tick = (now: number) => {
    const elapsed = now - started;
    const progress = (elapsed - TYPING_MS - PAUSE_MS) / UPGRADE_MS;
    if (progress >= 1) {
      done();
      return;
    }
    ctx.fillStyle = SCREEN;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = GREEN;
    ctx.font = `${size}px ${MONO}`;
    ctx.textBaseline = "top";
    let left = Math.floor((elapsed / TYPING_MS) * lines.join("").length);
    lines.forEach((line, i) => {
      if (left <= 0) return;
      const y = 28 + i * size * 1.8;
      const shown = line.slice(0, left);
      ctx.fillText(shown, 28, y);
      if (left <= line.length || i === lines.length - 1) {
        ctx.fillRect(32 + ctx.measureText(shown).width, y, size * 0.6, size);
      }
      left -= line.length;
    });
    dissolve(ctx, cells, CELL, progress);
    frame = requestAnimationFrame(tick);
  };
  tick(started);
  return () => cancelAnimationFrame(frame);
}

export function ContactTerminal({ email, problems }: { email: string; problems: Problem[] }) {
  const [problem, setProblem] = useState<Problem | null>(null);
  const [message, setMessage] = useState("");
  const [playing, setPlaying] = useState(false);
  const [copied, setCopied] = useState("");
  const canvas = useRef<HTMLCanvasElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  const choose = (next: Problem) => {
    setProblem(next);
    setMessage(next.message);
    setCopied("");
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  };

  const restart = () => {
    setProblem(null);
    setPlaying(false);
    // The menu is drawn again after this, so wait for it before moving focus.
    requestAnimationFrame(() => menu.current?.focus({ preventScroll: true }));
  };

  // Runs before the browser paints, so the email never shows before the screen covers it.
  useLayoutEffect(() => {
    if (!problem) return;
    card.current?.focus({ preventScroll: true });
    if (!playing || !canvas.current) return;
    return playUpgrade(
      canvas.current,
      [`> ${problem.label}`.toUpperCase(), "WRITING YOUR EMAIL ....... OK", "UPGRADING SCREEN ......... OK"],
      () => setPlaying(false),
    );
  }, [problem, playing]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied("Copied");
    } catch {
      setCopied("Could not copy. Select the message and copy it instead.");
    }
  };

  const mailto = problem
    ? `mailto:${email}?subject=${encodeURIComponent(problem.subject)}&body=${encodeURIComponent(
        message.replace(/\n/g, "\r\n"),
      )}`
    : "";

  return (
    <div className="contact-terminal relative grid min-h-[31rem] overflow-hidden rounded-lg border-2 border-brand-dark">
      {problem ? (
        <div
          aria-label="Your email"
          className="flex flex-col bg-white p-6 outline-none sm:p-8"
          ref={card}
          role="group"
          tabIndex={-1}
        >
          <p className="text-slate-600">To {email}</p>
          <p className="mt-1 text-xl font-bold text-brand-dark">{problem.subject}</p>
          <label className="mt-5 font-semibold" htmlFor="contact-message">
            Your message
          </label>
          <textarea
            className="mt-2 min-h-48 flex-1 resize-y rounded-md border border-slate-400 p-3 leading-7"
            id="contact-message"
            onChange={(event) => {
              setMessage(event.target.value);
              setCopied("");
            }}
            value={message}
          />
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              className="rounded-md bg-brand px-5 py-3 font-semibold text-white hover:bg-brand-dark"
              href={mailto}
            >
              Open in your email app
            </a>
            <button
              className="cursor-pointer py-1 underline underline-offset-4"
              onClick={copy}
              type="button"
            >
              Copy message
            </button>
            <button
              className="cursor-pointer py-1 underline underline-offset-4"
              onClick={restart}
              type="button"
            >
              Start again
            </button>
          </div>
          <p className="mt-2 min-h-6 text-slate-600" role="status">
            {copied}
          </p>
        </div>
      ) : (
        <div
          aria-label="Choose your problem"
          className="scanlines flex flex-col bg-screen p-6 font-mono text-phosphor outline-none sm:p-8"
          ref={menu}
          role="group"
          tabIndex={-1}
        >
          <p className="text-lg uppercase">
            What is the problem?
            <span aria-hidden="true" className="terminal-cursor" />
          </p>
          <div className="mt-6 grid flex-1 content-start gap-3">
            {problems.map((item) => (
              <button
                className="cursor-pointer border-2 border-phosphor/40 px-4 py-4 text-left uppercase transition-colors hover:border-phosphor hover:bg-phosphor hover:text-screen focus-visible:outline-white"
                key={item.label}
                onClick={() => choose(item)}
                type="button"
              >
                {item.label}
              </button>
            ))}
          </div>
          <p className="mt-6 text-sm leading-6 text-phosphor/80">
            Pick one and this screen writes the first draft of your email.
          </p>
        </div>
      )}
      {playing && (
        <canvas aria-hidden="true" className="absolute inset-0 size-full" ref={canvas} />
      )}
    </div>
  );
}
