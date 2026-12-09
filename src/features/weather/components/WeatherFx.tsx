import { RefObject, useEffect, useRef, useState } from "react";
import { createEngine } from "../fx/engine";
import { effectFor, WeatherAnimation } from "./WeatherAnimation";

interface WeatherFxProps {
  condition: string;
  isNight: boolean;
  /** Element the sun/moon glow should be centered on (the weather icon). */
  anchorRef?: RefObject<HTMLElement>;
}

/**
 * Realistic animated backdrop (WebGL clouds/sun/fog + canvas rain/snow/lightning).
 * Falls back to the lightweight CSS effects when WebGL is unavailable.
 */
export const WeatherFx = ({
  condition,
  isNight,
  anchorRef,
}: WeatherFxProps) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const effect = effectFor(condition, isNight);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    try {
      const engine = createEngine({
        host,
        effect,
        isNight,
        getAnchor: () => {
          const anchor = anchorRef?.current;
          if (!anchor) return null;
          const a = anchor.getBoundingClientRect();
          const h = host.getBoundingClientRect();
          return {
            x: a.left + a.width / 2 - h.left,
            y: a.top + a.height / 2 - h.top,
          };
        },
      });
      return () => engine.destroy();
    } catch (error) {
      console.warn("Weather effects fall back to CSS:", error);
      setFailed(true);
    }
  }, [effect, isNight, anchorRef]);

  if (failed)
    return <WeatherAnimation condition={condition} isNight={isNight} />;

  return (
    <div
      ref={hostRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
};
