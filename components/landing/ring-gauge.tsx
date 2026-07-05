import { cn } from "@/lib/utils";

// Circular SVG gauge: metallic gold arc (#D4AF37) over a cool muted track,
// navy ink value in the center — echoes the brand's circular emblem.
export function RingGauge({
  value,
  suffix = "",
  size = 96,
  strokeWidth = 8,
  className,
  valueClassName,
}: {
  value: number;
  suffix?: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
  valueClassName?: string;
}) {
  const center = size / 2;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(Math.max(value, 0), 100);
  const filled = (clamped / 100) * circumference;

  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={`${value}${suffix}`}
      >
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="var(--border)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="var(--gold)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`${filled} ${circumference - filled}`}
          transform={`rotate(-90 ${center} ${center})`}
        />
      </svg>
      <span
        className={cn(
          "absolute font-bold tracking-tight text-foreground",
          valueClassName
        )}
      >
        {value}
        {suffix}
      </span>
    </div>
  );
}
