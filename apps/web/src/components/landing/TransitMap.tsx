import { useInView } from "./useDrawProgress";

type Station = { x: number; y: number; title: string; sub?: string; line: "vendor" | "customer" | "distributor" };

// Desktop map, 1104 × 372 design units.
const wideLines = [
  { line: "vendor", d: "M 60 104 H 430 L 520 194 H 620" },
  { line: "customer", d: "M 60 304 H 430 L 520 214 H 584" },
  { line: "distributor", d: "M 584 194 L 674 104 H 1040" },
  { line: "customer", d: "M 584 214 L 674 304 H 900" }
] as const;

const wideStations: Station[] = [
  { x: 60, y: 104, title: "Kitchen", sub: "vendor portal", line: "vendor" },
  { x: 200, y: 104, title: "Menu & prices", sub: "dishes per drop", line: "vendor" },
  { x: 340, y: 104, title: "Quantities", sub: "what’s available", line: "vendor" },
  { x: 760, y: 104, title: "Orders by date", sub: "distributor view", line: "distributor" },
  { x: 900, y: 104, title: "By pickup site", sub: "grouped by location", line: "distributor" },
  { x: 1040, y: 104, title: "Handoff", sub: "at the drop", line: "distributor" },
  { x: 60, y: 304, title: "Browse", sub: "marketplace", line: "customer" },
  { x: 200, y: 304, title: "Pick a kitchen", line: "customer" },
  { x: 340, y: 304, title: "Pickup site", sub: "chosen when ordering", line: "customer" },
  { x: 760, y: 304, title: "Checkout", line: "customer" },
  { x: 900, y: 304, title: "Pickup", sub: "at the chosen site", line: "customer" }
];

// Phone map, 326 × 660 design units: the same lines run top to bottom.
const tallLines = [
  { line: "vendor", d: "M 40 80 V 240 L 153 353 V 372" },
  { line: "customer", d: "M 286 80 V 240 L 173 353 V 372" },
  { line: "distributor", d: "M 153 372 L 40 485 V 640" },
  { line: "customer", d: "M 173 372 L 286 485 V 580" }
] as const;

const tallStations: Station[] = [
  { x: 40, y: 90, title: "Kitchen", line: "vendor" },
  { x: 40, y: 160, title: "Menu & prices", line: "vendor" },
  { x: 40, y: 230, title: "Quantities", line: "vendor" },
  { x: 286, y: 90, title: "Browse", line: "customer" },
  { x: 286, y: 160, title: "Pick a kitchen", line: "customer" },
  { x: 286, y: 230, title: "Pickup site", line: "customer" },
  { x: 40, y: 520, title: "Orders by date", line: "distributor" },
  { x: 40, y: 580, title: "By pickup site", line: "distributor" },
  { x: 40, y: 640, title: "Handoff", line: "distributor" },
  { x: 286, y: 520, title: "Checkout", line: "customer" },
  { x: 286, y: 580, title: "Pickup", line: "customer" }
];

function Lines({ lines }: { lines: readonly { line: string; d: string }[] }) {
  return <>{lines.map((l, i) => <path key={i} className={`lp-transit__line lp-transit__line--${l.line}`} d={l.d} pathLength={1} style={{ transitionDelay: `${i * 160}ms` }} />)}</>;
}

export function TransitMap() {
  const [ref, inView] = useInView<HTMLElement>(0.3);
  return (
    <figure
      ref={ref}
      className={`lp-transit${inView ? " is-in-view" : ""}`}
      aria-label="CookShare as a transit map. The vendor line (kitchen, menu and prices, quantities) and the customer line (browse, pick a kitchen, pickup site) meet at the food drop interchange. From there the distributor line runs to orders by date, by pickup site and handoff, and the customer line continues to checkout and pickup."
    >
      <p className="lp-transit__title"><span className="lp-wide-only">How CookShare connects · three lines, one stop</span><span className="lp-tall-only">Three lines, one stop</span></p>
      <ul className="lp-transit__legend" aria-hidden="true">
        <li><span className="lp-swatch lp-swatch--vendor" />Vendor line</li>
        <li><span className="lp-swatch lp-swatch--customer" />Customer line</li>
        <li><span className="lp-swatch lp-swatch--distributor" />Distributor line</li>
      </ul>

      <svg className="lp-transit__svg lp-wide-only" viewBox="-20 36 1144 336" aria-hidden="true">
        <Lines lines={wideLines} />
        {wideStations.map((s) => {
          const top = s.y < 200;
          return (
            <g key={s.title + s.y} className="lp-transit__station">
              <circle className={`lp-transit__stop lp-transit__stop--${s.line}`} cx={s.x} cy={s.y} r="8" />
              <text className="lp-transit__name" x={s.x} y={top ? 60 : 340} textAnchor="middle">{s.title}</text>
              {s.sub ? <text className="lp-transit__sub" x={s.x} y={top ? 77 : 357} textAnchor="middle">{s.sub}</text> : null}
            </g>
          );
        })}
        <rect className="lp-transit__hub" x="477" y="172" width="150" height="64" rx="32" />
        <text className="lp-transit__hub-name" x="552" y="201" textAnchor="middle">Food drop</text>
        <text className="lp-transit__hub-sub" x="552" y="220" textAnchor="middle">THE SHARED RECORD</text>
      </svg>

      <svg className="lp-transit__svg lp-transit__svg--tall lp-tall-only" viewBox="0 70 326 590" aria-hidden="true">
        <Lines lines={tallLines} />
        {tallStations.map((s) => {
          const left = s.x < 160;
          return (
            <g key={s.title + s.y} className="lp-transit__station">
              <circle className={`lp-transit__stop lp-transit__stop--${s.line}`} cx={s.x} cy={s.y} r="8" />
              <text className="lp-transit__name lp-transit__name--small" x={left ? 56 : 270} y={s.y + 5} textAnchor={left ? "start" : "end"}>{s.title}</text>
            </g>
          );
        })}
        <rect className="lp-transit__hub" x="88" y="342" width="150" height="60" rx="30" />
        <text className="lp-transit__hub-name" x="163" y="369" textAnchor="middle">Food drop</text>
        <text className="lp-transit__hub-sub" x="163" y="387" textAnchor="middle">THE SHARED RECORD</text>
      </svg>
    </figure>
  );
}
