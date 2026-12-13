import { CircleAlert } from "lucide-react";
import { beforeAfter } from "../../content/consulting";
import { useInView } from "./useDrawProgress";

export function BeforeAfter() {
  const [ref, inView] = useInView<HTMLElement>(0.35);
  return (
    <figure
      ref={ref}
      className={`lp-compare${inView ? " is-in-view" : ""}`}
      aria-label="Process map. Before: a form, a spreadsheet, an email thread, a billing tool and the owner's question, each handed off by hand. After: one registration flows through the family portal, admin portal, teacher roster, driver check-in and office record."
    >
      <div className="lp-compare__band lp-compare__band--before">
        <p className="lp-compare__label">{beforeAfter.beforeLabel}</p>
        <ol className="lp-compare__before">
          {beforeAfter.before.map((item) => (
            <li key={item.tool}>
              <div className="lp-compare__tool"><strong>{item.tool}</strong><span>{item.detail}</span></div>
              <p className="lp-compare__pain"><CircleAlert size={14} strokeWidth={2.4} aria-hidden="true" />{item.pain}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="lp-compare__band lp-compare__band--after">
        <p className="lp-compare__label">{beforeAfter.afterLabel}</p>
        <ol className="lp-compare__after">
          {beforeAfter.after.map((item) => (
            <li key={item.stop}>
              <span className="lp-compare__stop">{item.stop}</span>
              <span className="lp-compare__dot" aria-hidden="true" />
              <span className="lp-compare__detail">{item.detail}</span>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
