const CELL = 24;
const COLUMNS = 60;
const FILL = [0.12, 0.38, 0.72];

// A fixed scatter, so the server and the browser draw the same squares.
function scatter(x: number, y: number, seed: number) {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

/** The squares from the intro, breaking up the top edge of a block of color. */
export function PixelEdge({ className, seed }: { className: string; seed: number }) {
  const squares = FILL.flatMap((chance, y) =>
    Array.from({ length: COLUMNS }, (_, x) => x)
      .filter((x) => scatter(x, y, seed) < chance)
      .map((x) => `M${x * CELL} ${y * CELL}h${CELL}v${CELL}h-${CELL}z`),
  );
  return (
    <div aria-hidden="true" className={`overflow-hidden ${className}`}>
      <svg
        className="block max-w-none"
        fill="currentColor"
        height={FILL.length * CELL}
        shapeRendering="crispEdges"
        width={COLUMNS * CELL}
      >
        <path d={squares.join("")} />
      </svg>
    </div>
  );
}
