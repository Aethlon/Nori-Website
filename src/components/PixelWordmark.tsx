const GLYPHS: Record<string, string[]> = {
  H: ["101", "101", "111", "101", "101"],
  A: ["010", "101", "111", "101", "101"],
  R: ["110", "101", "110", "101", "101"],
  U: ["101", "101", "101", "101", "111"],
};

export function PixelWordmark({
  size = 14,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  const cell = size / 5;
  const letters = ["H", "A", "R", "U"];

  return (
    <span
      aria-label="Haru"
      role="img"
      className={`inline-flex items-end ${className}`}
      style={{ height: size, gap: cell }}
    >
      {letters.map((letter) => (
        <span
          key={letter}
          aria-hidden
          className="inline-grid"
          style={{
            gridTemplateColumns: `repeat(3, ${cell}px)`,
            gridTemplateRows: `repeat(5, ${cell}px)`,
          }}
        >
          {GLYPHS[letter].flatMap((row, y) =>
            row
              .split("")
              .map((pixel, x) => (
                <span
                  key={`${letter}-${x}-${y}`}
                  style={{ background: pixel === "1" ? "currentColor" : "transparent" }}
                />
              )),
          )}
        </span>
      ))}
    </span>
  );
}
