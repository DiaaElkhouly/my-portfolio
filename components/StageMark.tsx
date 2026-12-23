const GRADIENT_STOPS: Array<[string, string]> = [
  ["0", "#9e9e9e"],
  ["0.28", "#a6a6a6"],
  ["0.34", "#a3a3a3"],
  ["0.40", "#3a3a3a"],
  ["0.55", "#414141"],
  ["0.60", "#7a7a7a"],
  ["0.68", "#8e8e8e"],
  ["0.80", "#a9a9a9"],
  ["0.95", "#c4c4c4"],
  ["1", "#cccccc"],
];

/**
 * The brand's angular "S" / bolt mark. Used at hero scale in the stage and
 * decoratively in the site chrome, always with the same geometry.
 */
export function StageMark({
  className,
  gradientId,
}: {
  className?: string;
  gradientId: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 31.5 48.5"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="8"
          y1="0"
          x2="34.1"
          y2="28.9"
          gradientUnits="userSpaceOnUse"
        >
          {GRADIENT_STOPS.map(([offset, color]) => (
            <stop key={offset} offset={offset} stopColor={color} />
          ))}
        </linearGradient>
      </defs>
      <path
        d="M21.5 0 L21.5 19.5 L31.5 19.5 L31.5 29 L10 48.5 L10 28.5 L0.5 28.5 L0.5 18.5 Z"
        fill={`url(#${gradientId})`}
      />
      <rect x="0.5" y="18.5" width="9" height="10" fill="#fdfdfd" />
      <rect x="22" y="19.5" width="9.5" height="9.5" fill="#fdfdfd" />
    </svg>
  );
}
