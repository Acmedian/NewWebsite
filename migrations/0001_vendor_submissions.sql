-- Vendor empanelment submissions.
-- Apply with:
--   npx wrangler d1 execute acmedian-forms --remote --file migrations/0001_vendor_submissions.sql

CREATE TABLE IF NOT EXISTS vendor_submissions (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  company      TEXT NOT NULL,
  contact      TEXT,
  email        TEXT NOT NULL,
  phone        TEXT,
  website      TEXT,
  city         TEXT,
  team_size    TEXT,
  specialisms  TEXT,
  clients      TEXT,
  notes        TEXT,
  ip           TEXT,
  user_agent   TEXT,
  created_at   TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_vendor_created ON vendor_submissions (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_vendor_email   ON vendor_submissions (email);
