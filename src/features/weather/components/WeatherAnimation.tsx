import { CSSProperties, useMemo } from "react";

type Effect =
  "sun" | "stars" | "clouds" | "rain" | "drizzle" | "storm" | "snow" | "fog";

export const effectFor = (condition: string, isNight: boolean): Effect => {
  switch (condition) {
    case "Thunderstorm":
      return "storm";
    case "Rain":
      return "rain";
    case "Drizzle":
      return "drizzle";
    case "Snow":
      return "snow";
    case "Fog":
      return "fog";
    case "Clear":
      return isNight ? "stars" : "sun";
    default:
      return "clouds";
  }
};

/** Deterministic pseudo-random in [0, 1) so particles keep their positions between renders. */
const rand = (i: number, salt: number) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

const range = (i: number, salt: number, min: number, max: number) =>
  min + rand(i, salt) * (max - min);

const particles = (count: number) => Array.from({ length: count }, (_, i) => i);

const Rain = ({ count, short }: { count: number; short?: boolean }) => {
  const drops = useMemo(() => particles(count), [count]);
  return (
    <>
      {drops.map((i) => {
        const duration = range(i, 1, 0.7, 1.3);
        return (
          <span
            key={i}
            className="absolute top-0 w-0.5 rounded-full bg-gradient-to-b from-transparent to-sky-500/75 dark:to-sky-300/55"
            style={{
              left: `${range(i, 2, 0, 100)}%`,
              height: short ? range(i, 3, 8, 12) : range(i, 3, 14, 24),
              rotate: "10deg",
              animation: `fx-rain ${duration}s linear ${-rand(i, 4) * duration}s infinite`,
            }}
          />
        );
      })}
    </>
  );
};

const Snow = () => {
  const flakes = useMemo(() => particles(30), []);
  return (
    <>
      {flakes.map((i) => {
        const size = range(i, 1, 3, 7);
        const duration = range(i, 2, 7, 13);
        return (
          <span
            key={i}
            className="absolute top-0 rounded-full bg-sky-300/90 dark:bg-white/80"
            style={
              {
                left: `${range(i, 3, 0, 100)}%`,
                width: size,
                height: size,
                "--sway": `${range(i, 5, -22, 22)}px`,
                animation: `fx-snow ${duration}s linear ${-rand(i, 4) * duration}s infinite`,
              } as CSSProperties
            }
          />
        );
      })}
    </>
  );
};

const Stars = () => {
  const stars = useMemo(() => particles(26), []);
  return (
    <>
      <div
        className="absolute -right-16 -top-16 h-80 w-80 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgb(147 197 253 / 0.3) 0%, transparent 65%)",
          animation: "fx-glow 7s ease-in-out infinite alternate",
        }}
      />
      {stars.map((i) => {
        const size = range(i, 1, 1.5, 3.5);
        return (
          <span
            key={i}
            className="absolute rounded-full bg-indigo-400/80 dark:bg-white"
            style={{
              left: `${range(i, 2, 0, 100)}%`,
              top: `${range(i, 3, 0, 70)}%`,
              width: size,
              height: size,
              animation: `fx-twinkle ${range(i, 4, 2.5, 5.5)}s ease-in-out ${-rand(i, 5) * 5}s infinite`,
            }}
          />
        );
      })}
    </>
  );
};

const Sun = () => (
  <div
    className="absolute -right-24 -top-24 h-[30rem] w-[30rem] rounded-full"
    style={{
      background:
        "radial-gradient(circle, rgb(251 191 36 / 0.38) 0%, rgb(251 191 36 / 0.12) 40%, transparent 68%)",
      animation: "fx-glow 5s ease-in-out infinite alternate",
    }}
  />
);

const Clouds = () => (
  <>
    {[
      { top: "6%", w: "16rem", h: "6rem", dur: 34, delay: 0 },
      { top: "34%", w: "20rem", h: "7rem", dur: 46, delay: -14 },
      { top: "62%", w: "14rem", h: "5rem", dur: 40, delay: -26 },
    ].map((c, i) => (
      <div
        key={i}
        className="absolute rounded-full bg-slate-400/20 blur-2xl dark:bg-slate-200/10"
        style={{
          top: c.top,
          left: `${i * 28}%`,
          width: c.w,
          height: c.h,
          animation: `fx-drift ${c.dur}s ease-in-out ${c.delay}s infinite alternate`,
        }}
      />
    ))}
  </>
);

const Fog = () => (
  <>
    {[
      { top: "12%", dur: 22, delay: 0 },
      { top: "42%", dur: 30, delay: -9 },
      { top: "72%", dur: 26, delay: -17 },
    ].map((b, i) => (
      <div
        key={i}
        className="absolute -left-[20%] h-20 w-[140%] rounded-full bg-slate-400/25 blur-2xl dark:bg-slate-200/10"
        style={{
          top: b.top,
          animation: `fx-drift ${b.dur}s ease-in-out ${b.delay}s infinite alternate`,
        }}
      />
    ))}
  </>
);

const Lightning = () => (
  <div
    className="absolute inset-0 bg-white/60 dark:bg-sky-100/20"
    style={{ animation: "fx-flash 7s linear infinite" }}
  />
);

interface WeatherAnimationProps {
  condition: string;
  isNight: boolean;
}

/** Decorative animated backdrop for the weather card. Hidden from assistive tech and for reduced motion. */
export const WeatherAnimation = ({
  condition,
  isNight,
}: WeatherAnimationProps) => {
  const effect = effectFor(condition, isNight);

  return (
    <div
      aria-hidden
      className="fx-layer pointer-events-none absolute inset-0 overflow-hidden"
    >
      {effect === "sun" && <Sun />}
      {effect === "stars" && <Stars />}
      {effect === "clouds" && <Clouds />}
      {effect === "rain" && <Rain count={46} />}
      {effect === "drizzle" && <Rain count={24} short />}
      {effect === "storm" && (
        <>
          <Clouds />
          <Rain count={50} />
          <Lightning />
        </>
      )}
      {effect === "snow" && <Snow />}
      {effect === "fog" && <Fog />}
    </div>
  );
};
