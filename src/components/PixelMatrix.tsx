/**
 * The pixel-mosaic band from the reference: chunky square clusters that gather
 * at the top edge and scatter away toward the bottom, in monochrome tones
 * that sit inside the dark theme.
 *
 * Blocks are placed largest-first into an occupancy grid, so the pattern has
 * real clusters and negative space instead of uniform confetti. It is
 * generated from a fixed seed with a tiny PRNG, so the server render and the
 * client hydration produce identical markup.
 */
const CELL = 12;
const COLS = 110;
const ROWS = 8;

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const COLORS = ["#f4f4f2", "#b9b9c0", "#6f6f78", "#3a3a41", "#26262b"] as const;
const OPACITIES = [0.25, 0.4, 0.55, 0.7, 0.9] as const;

export function PixelMatrix({
  seed = 11,
  className = "",
  rows = ROWS,
  cols = COLS,
}: {
  seed?: number;
  className?: string;
  rows?: number;
  cols?: number;
}) {
  const rand = mulberry32(seed);
  const occupied = new Set<string>();
  const cells: React.ReactNode[] = [];

  for (let row = 0; row < rows; row++) {
    // Dense at the top edge, thinning out as the band falls away.
    const density = 0.6 - (row / rows) * 0.42;
    for (let col = 0; col < cols; col++) {
      if (occupied.has(`${row}:${col}`)) continue;
      if (rand() > density) continue;

      const sizeRoll = rand();
      const w = sizeRoll < 0.1 ? 3 : sizeRoll < 0.38 ? 2 : 1;
      const h = rand() < 0.14 ? 2 : 1;

      for (let dy = 0; dy < h; dy++) {
        for (let dx = 0; dx < w; dx++) occupied.add(`${row + dy}:${col + dx}`);
      }

      const color = COLORS[Math.floor(rand() * COLORS.length)];
      const opacity = OPACITIES[Math.floor(rand() * OPACITIES.length)];
      cells.push(
        <rect
          key={`${row}-${col}`}
          x={col * CELL}
          y={row * CELL}
          width={CELL * w}
          height={CELL * h}
          fill={color}
          opacity={opacity}
        />,
      );
    }
  }

  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox={`0 0 ${cols * CELL} ${rows * CELL}`}
      preserveAspectRatio="xMidYMin slice"
      className={className}
    >
      {cells}
    </svg>
  );
}
