const H = ["10001", "10001", "11111", "10001", "10001"];

export function PixelMark({ size = 20, className = "" }: { size?: number; className?: string }) {
  const cell = size / H.length;

  return (
    <span
      aria-hidden
      className={`inline-grid shrink-0 ${className}`}
      style={{
        width: size,
        height: size,
        gridTemplateColumns: `repeat(${H.length}, ${cell}px)`,
        gridTemplateRows: `repeat(${H.length}, ${cell}px)`,
      }}
    >
      {H.flatMap((row, y) =>
        row
          .split("")
          .map((pixel, x) => (
            <span
              key={`${x}-${y}`}
              style={{ background: pixel === "1" ? "currentColor" : "transparent" }}
            />
          )),
      )}
    </span>
  );
}

const dividerPattern = [
  2, 1, 4, 1, 3, 6, 2, 5, 1, 7, 3, 2, 5, 4, 1, 6, 2, 3, 8, 2, 4, 1, 5, 3, 2, 6, 1, 4, 2, 3, 1, 2,
];

export function PixelDivider({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`flex items-end gap-[3px] overflow-hidden ${className}`}>
      {dividerPattern.map((height, index) => (
        <span
          key={index}
          className={index % 7 === 0 ? "bg-cobalt/40" : "bg-ink/15"}
          style={{ width: 4, height: height * 3 }}
        />
      ))}
    </div>
  );
}
