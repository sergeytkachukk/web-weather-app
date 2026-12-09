import { useState } from "react";
import { useUnits } from "../../../shared/hooks/useUnits";
import { Card } from "../../../shared/ui/Card";
import type { HourlyForecast as Hour } from "../api/types";
import { formatHour, formatTemp, toDisplayTemp } from "../format";
import { WeatherIcon } from "./WeatherIcon";

const COL = 64; // px per hour
const CHART_H = 104;
const PAD_Y = 26; // room for the hi/lo labels

/** Smooth line through the points using horizontal control handles (no overshoot). */
const smoothPath = (pts: { x: number; y: number }[]) =>
  pts.reduce((d, p, i) => {
    if (i === 0) return `M${p.x},${p.y}`;
    const prev = pts[i - 1];
    const mid = (prev.x + p.x) / 2;
    return `${d} C${mid},${prev.y} ${mid},${p.y} ${p.x},${p.y}`;
  }, "");

export const HourlyForecast = ({ hours }: { hours: Hour[] }) => {
  const [units] = useUnits();
  const [active, setActive] = useState<number | null>(null);

  const temps = hours.map((h) => h.temperature);
  const min = Math.min(...temps);
  const max = Math.max(...temps);
  const span = max - min || 1;

  const points = hours.map((h, i) => ({
    x: i * COL + COL / 2,
    y: PAD_Y + (1 - (h.temperature - min) / span) * (CHART_H - 2 * PAD_Y),
  }));

  const width = hours.length * COL;
  const line = smoothPath(points);
  const area = `${line} L${points[points.length - 1].x},${CHART_H} L${points[0].x},${CHART_H} Z`;

  const hiIndex = temps.indexOf(max);
  const loIndex = temps.indexOf(min);
  const showLo = loIndex !== hiIndex;
  const markers = new Set([
    hiIndex,
    ...(showLo ? [loIndex] : []),
    ...(active !== null ? [active] : []),
  ]);

  return (
    <Card
      className="animate-fade-in p-5 sm:p-6"
      style={{ animationDelay: "80ms" }}
    >
      <h2 className="mb-3 text-sm font-medium text-muted">Next 24 hours</h2>

      {/* Focusable so keyboard users can scroll the strip (WCAG 2.1.1). */}
      <div
        role="region"
        aria-label="Hourly forecast, scrollable"
        tabIndex={0}
        className="-mx-2 overflow-x-auto rounded-2xl px-2 pb-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
      >
        <div
          role="list"
          aria-label="Hourly forecast"
          className="relative flex"
          style={{ width }}
          onPointerLeave={() => setActive(null)}
        >
          {hours.map((hour, i) => (
            <div
              key={hour.time}
              role="listitem"
              aria-label={`${i === 0 ? "Now" : formatHour(hour.time)}: ${formatTemp(hour.temperature, units)}, ${hour.condition}, ${hour.precipitationProbability}% chance of precipitation`}
              onPointerEnter={() => setActive(i)}
              className={`flex shrink-0 flex-col items-center rounded-2xl transition-colors ${active === i ? "bg-surface-muted/80" : ""}`}
              style={{ width: COL }}
            >
              <div style={{ height: CHART_H }} aria-hidden />

              <span className="text-xs text-muted">
                {i === 0 ? "Now" : formatHour(hour.time)}
              </span>
              <WeatherIcon
                condition={hour.condition}
                isNight={hour.isNight}
                className="my-1 h-9 w-9"
              />
              <span className="text-sm font-semibold tabular-nums">
                {formatTemp(hour.temperature, units)}
              </span>
              <span className="mb-2 mt-0.5 h-4 text-xs tabular-nums text-muted">
                {hour.precipitationProbability >= 10
                  ? `${hour.precipitationProbability}%`
                  : ""}
              </span>
            </div>
          ))}

          <svg
            width={width}
            height={CHART_H}
            className="pointer-events-none absolute left-0 top-0 overflow-visible"
            aria-hidden
          >
            <path d={area} className="fill-accent/10" />
            <path
              d={line}
              fill="none"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="stroke-accent"
            />

            {active !== null && (
              <line
                x1={points[active].x}
                x2={points[active].x}
                y1={0}
                y2={CHART_H}
                strokeWidth={1}
                className="stroke-border"
              />
            )}

            {[...markers].map((i) => (
              <circle
                key={i}
                cx={points[i].x}
                cy={points[i].y}
                r={4.5}
                strokeWidth={2}
                className="fill-accent stroke-surface"
              />
            ))}

            {/* Direct labels only for the extremes; every hour is in the strip below. */}
            <text
              x={points[hiIndex].x}
              y={points[hiIndex].y - 11}
              textAnchor="middle"
              className="fill-fg text-xs font-medium"
            >
              {toDisplayTemp(max, units)}°
            </text>
            {showLo && (
              <text
                x={points[loIndex].x}
                y={points[loIndex].y + 20}
                textAnchor="middle"
                className="fill-fg text-xs font-medium"
              >
                {toDisplayTemp(min, units)}°
              </text>
            )}
          </svg>
        </div>
      </div>
    </Card>
  );
};
