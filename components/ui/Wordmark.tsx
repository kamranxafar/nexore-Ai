/**
 * Temporary text wordmark for the cinematic version.
 * The supplied official logo is purple/cyan, so it is not used here and has not
 * been recolored. Swap this for an approved red/white logo file when available.
 */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`display inline-flex items-baseline gap-[0.28em] font-bold tracking-[-0.03em] text-ink ${className}`}>
      <span>NEXORA</span>
      <span className="text-violet">AI</span>
    </span>
  );
}
