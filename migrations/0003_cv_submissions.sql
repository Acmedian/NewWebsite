-- Candidate CV submissions from /staffing/submit-cv.
-- Column names match the handler in src/pages/api/cv.ts.
-- The CV file itself lives in Supabase Storage; cv_key is its object path,
-- bucket included, so it appends directly to /storage/v1/object/.
-- An empty cv_key means the upload did not complete; the answers are still here.

CREATE TABLE IF NOT EXISTS cv_submissions (
  id                     INTEGER PRIMARY KEY AUTOINCREMENT,
  name                   TEXT NOT NULL,
  email                  TEXT NOT NULL,
  phone                  TEXT,
  location               TEXT,
  skill                  TEXT,
  experience             TEXT,
  tools                  TEXT,
  notice                 TEXT,
  openness               TEXT,
  current_ctc            TEXT,
  expected_ctc           TEXT,
  notes                  TEXT,
  consent                INTEGER DEFAULT 0,
  cv_key                 TEXT NOT NULL,
  cv_filename            TEXT,
  cv_bytes               INTEGER,
  -- 'created' or 'duplicate' when RecruitAI took the CV. 'skipped' when the
  -- RECRUITAI_ secrets are unset. Otherwise an error marker: 'auth_401',
  -- 'auth_unreachable', 'upload_unreachable', 'http_500', or one of the
  -- '*_no_file' variants, which mean RecruitAI has the CV but we do not.
  recruitai_status       TEXT DEFAULT 'pending',
  recruitai_candidate_id TEXT,
  ip                     TEXT,
  user_agent             TEXT,
  created_at             TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_cv_created  ON cv_submissions (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_cv_email    ON cv_submissions (email);
CREATE INDEX IF NOT EXISTS idx_cv_forward  ON cv_submissions (recruitai_status);
