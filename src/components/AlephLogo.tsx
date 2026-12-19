/**
 * The Aleph identity: a white square holding a geometric A, set beside a
 * tight sans wordmark. The square is the app's own icon motif, so the nav,
 * the footer and the agent window all read as the same product.
 */
export function AlephMark({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-grid shrink-0 place-items-center rounded-[5px] bg-foreground text-background ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 16 16" width={size * 0.62} height={size * 0.62} fill="none">
        <path
          d="M3.2 12.8 8 3.2l4.8 9.6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="miter"
        />
        <path d="M5.6 9.4h4.8" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    </span>
  );
}

export function AlephWordmark({
  size = 20,
  className = "",
  withText = true,
  withMark = false,
}: {
  size?: number;
  className?: string;
  withText?: boolean;
  withMark?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {withMark && <AlephMark size={size} />}
      {withText && (
        <span className="text-[15px] font-medium tracking-[-0.02em] text-foreground">Aleph</span>
      )}
    </span>
  );
}
