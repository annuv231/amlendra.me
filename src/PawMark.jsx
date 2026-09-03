import { PawCount } from "./PawCount.jsx";

export function PawMark({ className = "h-8 w-8", fill = "currentColor" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill={fill}
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="32" cy="42" rx="14" ry="12" />
      <circle cx="14" cy="22" r="7" />
      <circle cx="50" cy="22" r="7" />
      <circle cx="22" cy="12" r="5.5" />
      <circle cx="42" cy="12" r="5.5" />
    </svg>
  );
}

const MARKS = [
  { top: "8%", left: "4%", rotate: "-18deg", size: 28, opacity: 0.55 },
  { top: "22%", right: "6%", rotate: "24deg", size: 36, opacity: 0.5 },
  { top: "48%", left: "2%", rotate: "12deg", size: 22, opacity: 0.55 },
  { top: "70%", right: "3%", rotate: "-30deg", size: 40, opacity: 0.48 },
  { top: "88%", left: "10%", rotate: "8deg", size: 26, opacity: 0.52 },
];

export function ScatteredPaws({ onToggle, label, visits }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
      {MARKS.map((mark, index) => (
        <button
          key={index}
          type="button"
          className="paw-toggle pointer-events-auto absolute flex flex-col items-center text-primary"
          style={{
            top: mark.top,
            left: mark.left,
            right: mark.right,
            opacity: mark.opacity,
          }}
          onClick={onToggle}
          aria-label={label}
        >
          <span
            className="block"
            style={{
              width: mark.size,
              height: mark.size,
              transform: `rotate(${mark.rotate})`,
            }}
          >
            <PawMark className="h-full w-full" />
          </span>
          <PawCount value={visits} className="mt-0.5 text-[11px]" />
        </button>
      ))}
    </div>
  );
}
