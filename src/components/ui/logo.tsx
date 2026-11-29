import { useId } from "react";

/**
 * "T_" mark: the Sparling capital T with a terminal cursor.
 * Same artwork as src/app/icon.svg (generated from the Sparling font).
 */
export function LogoMark({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5eead4" />
          <stop offset="1" stopColor="#14b8a6" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="#0b0b0e" />
      <path fill={`url(#${id})`} d="M29.642857142857146 22.285714285714285V49.0H22.357142857142858V22.285714285714285H12.157142857142858V15.0H39.84285714285714V22.285714285714285Z" />
      {/* The cursor blinks gently on hover of the parent `group`. */}
      <path fill="#2dd4bf" className="group-hover:animate-pulse" d="M39.84 42H49.84Q51.84 42 51.84 44V47Q51.84 49 49.84 49H39.84Q37.84 49 37.84 47V44Q37.84 42 39.84 42Z" />
    </svg>
  );
}
