import type { CSSProperties } from "react";
import { heroThread, type ThreadStop } from "../../content/consulting";
import { useDrawProgress } from "./useDrawProgress";

// Desktop geometry (px), matching the design canvas: five stops 120px apart, zig-zagging
// between a card on the left (x 0–248) and a card on the right (x 312–560).
const ROW = 120;
const FIRST_DOT_Y = 88;
const threadPath = heroThread
  .map((_, i) => {
    const x = i % 2 === 0 ? 248 : 312;
    const y = FIRST_DOT_Y + ROW * i;
    if (i === 0) return `M ${x} ${y}`;
    const prevX = i % 2 === 0 ? 312 : 248;
    const mid = (x + prevX) / 2;
    return `C ${mid} ${y - ROW} ${mid} ${y} ${x} ${y}`;
  })
  .join(" ");

function ScreenCard({ stop }: { stop: ThreadStop }) {
  return (
    <div className={`lp-screen lp-screen--${stop.tone}`}>
      <div className="lp-screen__bar"><span aria-hidden="true" />{stop.screen}</div>
      <dl className="lp-screen__rows">
        {stop.rows.map((row) => (
          <div className={row.highlight ? "is-highlight" : undefined} key={row.label}>
            <dt>{row.label}</dt>
            <dd>
              {row.badge ? <span className={`lp-badge lp-badge--${row.badge.tone}`}>{row.badge.text}</span> : null}
              {row.check ? <span className="lp-check" aria-label="Present">✓</span> : null}
              {row.value ?? null}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function HeroThread() {
  const [ref, progress] = useDrawProgress<HTMLElement>(0.85);
  const segments = heroThread.length - 1;

  return (
    <figure
      ref={ref}
      className="lp-thread"
      aria-label="One sample student, Maya R., followed through iEnroll: the family portal registration becomes an admin sales order, a teacher roster entry, a driver check-in and one office record. Sample values are illustrative."
    >
      <div className="lp-thread__head">
        <span>Follow one registration · iEnroll</span>
        <span className="lp-thread__sample">Sample student, illustrative</span>
      </div>
      <div className="lp-thread__stage">
        <svg className="lp-thread__svg" aria-hidden="true" viewBox="0 0 560 620" width="560" height="620">
          <path className="lp-thread__track" d={threadPath} />
          <path className="lp-thread__line" d={threadPath} pathLength={1} style={{ strokeDashoffset: 1 - progress }} />
          {heroThread.map((_, i) => (
            <circle
              key={i}
              className={progress >= i / segments - 0.01 ? "is-reached" : undefined}
              cx={i % 2 === 0 ? 248 : 312}
              cy={FIRST_DOT_Y + ROW * i}
              r="5"
            />
          ))}
        </svg>
        <ol className="lp-thread__stops">
          {heroThread.map((stop, i) => {
            const reached = progress >= i / segments - 0.01;
            const fill = Math.min(1, Math.max(0, progress * segments - i));
            return (
              <li
                key={stop.screen}
                className={`lp-stop ${i % 2 === 0 ? "lp-stop--left" : "lp-stop--right"}${reached ? " is-reached" : ""}`}
                style={{ "--fill": fill } as CSSProperties}
              >
                <ScreenCard stop={stop} />
                <p className="lp-stop__caption">
                  <span>0{i + 1}</span>
                  <span className="lp-stop__long">{stop.caption}</span>
                  <span className="lp-stop__short">{stop.shortCaption}</span>
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </figure>
  );
}
