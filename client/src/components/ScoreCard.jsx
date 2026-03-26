import { useEffect, useRef } from "react";

function getColor(score) {
  if (score >= 70) return "var(--color-success)";
  if (score >= 40) return "var(--color-warning)";
  return "var(--color-danger)";
}

function getLabel(score) {
  if (score >= 70) return "Strong Match";
  if (score >= 40) return "Decent Match";
  return "Needs Work";
}

export default function ScoreRing({ score, size = 160 }) {
  const circleRef = useRef(null);
  const color = getColor(score);
  const offset = 283 - (283 * score) / 100;

  useEffect(() => {
    if (circleRef.current) {
      requestAnimationFrame(() => {
        circleRef.current.style.strokeDashoffset = offset;
      });
    }
  }, [offset]);

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="score-ring w-full h-full" viewBox="0 0 100 100">
          <circle
            className="score-ring-track"
            cx="50" cy="50" r="45"
            fill="none" strokeWidth="6"
          />
          <circle
            ref={circleRef}
            className="score-ring-fill"
            cx="50" cy="50" r="45"
            fill="none" strokeWidth="6"
            stroke={color}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-txt-primary">{score}</span>
          <span className="text-xs text-txt-tertiary">/ 100</span>
        </div>
      </div>
      <span
        className="mt-3 text-xs font-semibold px-3 py-1 rounded-full"
        style={{ background: `${color}18`, color }}
      >
        {getLabel(score)}
      </span>
    </div>
  );
}
