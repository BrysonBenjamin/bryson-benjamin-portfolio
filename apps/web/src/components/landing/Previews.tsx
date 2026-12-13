// Small line drawings of what each package and process step hands you.
// Colors come from CSS classes so they follow light and dark mode.

export function PackagePreview({ kind }: { kind: "map" | "connect" | "portals" | "support" }) {
  return (
    <svg className="lp-mini" width="100%" height="38" viewBox="0 0 118 38" preserveAspectRatio="xMinYMid meet" aria-hidden="true">
      {kind === "map" ? <><rect x="4" y="10" width="26" height="16" rx="3" /><rect x="46" y="10" width="26" height="16" rx="3" /><rect x="88" y="10" width="26" height="16" rx="3" /><path d="M30 18h16M72 18h16" /></> : null}
      {kind === "connect" ? <><rect x="4" y="4" width="22" height="12" rx="2" /><rect x="4" y="22" width="22" height="12" rx="2" /><rect x="92" y="13" width="22" height="12" rx="2" /><path d="M26 10h30v9h36M26 28h30v-9" /></> : null}
      {kind === "portals" ? <><rect x="4" y="4" width="30" height="30" rx="3" /><rect x="44" y="4" width="30" height="30" rx="3" /><rect x="84" y="4" width="30" height="30" rx="3" /><path d="M4 12h30M44 12h30M84 12h30" /></> : null}
      {kind === "support" ? <><path d="M4 30 C 24 30, 30 8, 50 8 S 76 30, 96 20 L 114 12" /><circle cx="114" cy="12" r="3" /></> : null}
    </svg>
  );
}

export function ProcessPreview({ kind }: { kind: "map" | "proposal" | "demo" | "docs" }) {
  if (kind === "map") {
    return (
      <svg className="lp-deliv" width="244" height="128" viewBox="0 0 244 128" aria-hidden="true">
        <rect className="lp-deliv__fjord" x="12" y="20" width="56" height="28" rx="5" />
        <rect className="lp-deliv__moss" x="100" y="20" width="56" height="28" rx="5" />
        <rect className="lp-deliv__persimmon" x="100" y="72" width="56" height="28" rx="5" />
        <rect className="lp-deliv__paper lp-deliv__ink-stroke" x="188" y="46" width="44" height="28" rx="5" />
        <path className="lp-deliv__ink-line" d="M68 34h32M156 34h16v26h16M128 48v24M156 86h16v-26" />
        <path className="lp-deliv__rule" d="M12 112h220" />
      </svg>
    );
  }
  if (kind === "proposal") {
    return (
      <svg className="lp-deliv" width="244" height="128" viewBox="0 0 244 128" aria-hidden="true">
        <rect className="lp-deliv__paper lp-deliv__frame" x="40" y="8" width="164" height="112" rx="6" />
        <path className="lp-deliv__ink-line lp-deliv__heavy" d="M56 26h90M56 38h120" />
        <rect className="lp-deliv__tick" x="56" y="54" width="10" height="10" rx="2" />
        <path className="lp-deliv__frame-line" d="M74 59h80" />
        <rect className="lp-deliv__tick" x="56" y="72" width="10" height="10" rx="2" />
        <path className="lp-deliv__frame-line" d="M74 77h64" />
        <path className="lp-deliv__rule" d="M56 100h132" />
        <text className="lp-deliv__mono" x="56" y="114">FIXED QUOTE</text>
        <text className="lp-deliv__price" x="188" y="114" textAnchor="end">$ —</text>
      </svg>
    );
  }
  if (kind === "demo") {
    return (
      <svg className="lp-deliv" width="244" height="128" viewBox="0 0 244 128" aria-hidden="true">
        <rect className="lp-deliv__paper lp-deliv__frame" x="16" y="8" width="212" height="112" rx="6" />
        <path className="lp-deliv__rule" d="M16 24h212" />
        <circle className="lp-deliv__dot" cx="28" cy="16" r="3" />
        <circle className="lp-deliv__dot" cx="38" cy="16" r="3" />
        <rect className="lp-deliv__sidebar" x="16" y="24" width="44" height="96" />
        <rect className="lp-deliv__moss-fill" x="72" y="36" width="60" height="22" rx="3" />
        <rect className="lp-deliv__fjord-fill" x="140" y="36" width="76" height="22" rx="3" />
        <path className="lp-deliv__rule lp-deliv__thick" d="M72 72h144M72 86h144M72 100h144" />
      </svg>
    );
  }
  return (
    <svg className="lp-deliv" width="244" height="128" viewBox="0 0 244 128" aria-hidden="true">
      <rect className="lp-deliv__sunken lp-deliv__frame" x="56" y="22" width="120" height="96" rx="6" />
      <rect className="lp-deliv__bg lp-deliv__frame" x="66" y="14" width="120" height="96" rx="6" />
      <rect className="lp-deliv__paper lp-deliv__ink-stroke" x="76" y="6" width="120" height="96" rx="6" />
      <text className="lp-deliv__mono lp-deliv__mono--ink" x="90" y="30">README.md</text>
      <text className="lp-deliv__mono" x="90" y="50">runbook.md</text>
      <text className="lp-deliv__mono" x="90" y="70">admin-guide.pdf</text>
      <circle className="lp-deliv__ok" cx="184" cy="90" r="12" />
      <path className="lp-deliv__ok-tick" d="M178 90l4 4 8-8" />
    </svg>
  );
}
