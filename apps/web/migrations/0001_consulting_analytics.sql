-- Anonymous daily aggregate counters; no sessions, identity, IP, raw URL or form data.
CREATE TABLE IF NOT EXISTS consulting_analytics_daily (
  day TEXT NOT NULL,
  event TEXT NOT NULL,
  route TEXT NOT NULL,
  placement TEXT NOT NULL,
  source TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0 CHECK (count >= 0),
  PRIMARY KEY (day, event, route, placement, source)
) WITHOUT ROWID;
