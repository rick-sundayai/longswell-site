// The chart background: nine depth contours, every third one heavier, and 34
// sounding numbers over the right-hand 60%. Ported from the prototype's canvas
// drawing (docs/reference/prototype.html) into one fixed SVG. The numbers come
// from a seeded generator and are worked out at build time, so every visitor sees
// the same chart and no script runs in the browser.
//
// Decoration only: hidden from screen readers. Place it behind the top section of
// a page, never behind long text.

const WIDTH = 1440;
const HEIGHT = 860;

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

const round = (n: number) => Math.round(n * 10) / 10;

function chart() {
  const random = seeded(7);
  const contours = Array.from({ length: 9 }, (_, k) => {
    const heavy = k % 3 === 0;
    const p1 = random() * 6;
    const p2 = random() * 6;
    const amplitude = 26 + k * 5;
    const points: string[] = [];
    for (let x = -10; x <= WIDTH + 10; x += 16) {
      const t = x / WIDTH;
      const y =
        HEIGHT * (0.12 + k * 0.105) +
        Math.sin(t * 4.2 + p1) * amplitude +
        Math.sin(t * 9.5 + p2) * amplitude * 0.28 +
        t * 70;
      points.push(`${round(x)} ${round(y)}`);
    }
    return { d: `M${points.join("L")}`, heavy };
  });
  const soundings = Array.from({ length: 34 }, () => {
    const x = WIDTH * (0.42 + random() * 0.58);
    const y = random() * HEIGHT;
    const depth = Math.round(3 + (y / HEIGHT) * 38 + random() * 4);
    return { x: round(x), y: round(y), depth };
  });
  return { contours, soundings };
}

const { contours, soundings } = chart();

export function ChartBackground() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full text-foam"
    >
      <g fill="none" stroke="currentColor">
        {contours.map(({ d, heavy }, i) => (
          <path
            key={i}
            d={d}
            strokeWidth={heavy ? 1.1 : 0.7}
            strokeOpacity={heavy ? 0.21 : 0.12}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
      <g fill="currentColor" fillOpacity={0.27} className="font-mono" fontSize={11}>
        {soundings.map(({ x, y, depth }, i) => (
          <text key={i} x={x} y={y}>
            {depth}
          </text>
        ))}
      </g>
    </svg>
  );
}
