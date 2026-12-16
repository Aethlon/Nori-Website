/**
 * The standalone cobalt pixel wordmark. Each glyph is drawn on a 3x5 grid and
 * rendered as SVG rectangles with crisp edges so the mark stays sharp at nav
 * size, in the footer, and when it is exported as an app icon.
 */
const GLYPHS: Record<string, string[]> = {
  A: ["010", "101", "111", "101", "101"],
  L: ["100", "100", "100", "100", "111"],
  E: ["111", "100", "111", "100", "111"],
  P: ["110", "101", "110", "100", "100"],
  H: ["101", "101", "111", "101", "101"],
};

const LETTERS = ["A", "L", "E", "P", "H"];
const GLYPH_WIDTH = 3;
const GLYPH_HEIGHT = 5;
const LETTER_GAP = 1;
const WORD_WIDTH = LETTERS.length * GLYPH_WIDTH + (LETTERS.length - 1) * LETTER_GAP;

export function PixelWordmark({
  size = 14,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      aria-label="ALEPH"
      role="img"
      viewBox={`0 0 ${WORD_WIDTH} ${GLYPH_HEIGHT}`}
      width={(WORD_WIDTH / GLYPH_HEIGHT) * size}
      height={size}
      fill="currentColor"
      shapeRendering="crispEdges"
      className={`inline-block shrink-0 ${className}`}
    >
      {LETTERS.map((letter, letterIndex) =>
        GLYPHS[letter].flatMap((row, y) =>
          row
            .split("")
            .map((pixel, x) =>
              pixel === "1" ? (
                <rect
                  key={`${letter}-${x}-${y}`}
                  x={letterIndex * (GLYPH_WIDTH + LETTER_GAP) + x}
                  y={y}
                  width={1}
                  height={1}
                />
              ) : null,
            ),
        ),
      )}
    </svg>
  );
}
