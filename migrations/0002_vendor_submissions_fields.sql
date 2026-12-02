-- Rebuild vendor_submissions to match the form's actual fields.
-- The first version used guessed column names; the table is empty, so a clean
-- rebuild is safer than a column-by-column migration.
--
-- Apply with:
--   npx wrangler d1 execute acmedian-forms --remote --file migrations/0002_vendor_submissions_fields.sql

DROP TABLE IF EXISTS vendor_submissions;

CREATE TABLE vendor_submissions (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  company          TEXT NOT NULL,
  website          TEXT,
  gstin            TEXT,
  pan              TEXT,
  established      TEXT,
  cities           TEXT,
  recruiters       TEXT,
  turnaround       TEXT,
  tech_areas       TEXT,
  current_clients  TEXT,
  contact_name     TEXT,
  designation      TEXT,
  email            TEXT NOT NULL,
  phone            TEXT,
  terms_read       INTEGER DEFAULT 0,
  ip               TEXT,
  user_agent       TEXT,
  created_at       TEXT NOT NULL
);

CREATE INDEX idx_vendor_created ON vendor_submissions (created_at DESC);
CREATE INDEX idx_vendor_email   ON vendor_submissions (email);
