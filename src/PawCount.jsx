import { formatCount } from "./pawCount.js";

export function PawCount({ value, className = "" }) {
  const label =
    value == null ? "Visitor count loading" : `${formatCount(value)} unique visitors`;

  return (
    <span
      className={`font-count block text-center leading-none text-paw ${className}`}
      aria-label={label}
    >
      {value == null ? "··" : formatCount(value)}
    </span>
  );
}
