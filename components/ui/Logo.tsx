import Image from "next/image";

/**
 * Displays the official NEXORA AI logo file, unmodified.
 * The source artwork has generous padding, so the wrapper only crops the
 * visible area with CSS (no redraw, no recolor). `mix-blend-mode: lighten`
 * lets the logo's near-black backdrop merge with the page background.
 */
export function Logo({
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 170px, 220px",
}: {
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <span
      className={`relative block overflow-hidden ${className}`}
      style={{ aspectRatio: "1670 / 300" }}
    >
      <Image
        src="/brand/nexora-logo.webp"
        alt="NEXORA AI"
        width={2000}
        height={667}
        priority={priority}
        sizes={sizes}
        className="absolute max-w-none select-none"
        style={{
          width: "119.76%",
          height: "auto",
          left: "-9.88%",
          top: "-61.7%",
          mixBlendMode: "lighten",
        }}
      />
    </span>
  );
}
