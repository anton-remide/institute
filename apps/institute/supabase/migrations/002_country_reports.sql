-- Country Monthly Reports
-- Per-jurisdiction monthly digest with 30-day cadence (varying per country)

CREATE TABLE IF NOT EXISTS country_reports (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  jurisdiction_code text NOT NULL,
  slug              text UNIQUE NOT NULL,
  title             text NOT NULL,
  summary           text NOT NULL,
  body              text NOT NULL,
  highlights        jsonb NOT NULL DEFAULT '[]',
  period_start      date NOT NULL,
  period_end        date NOT NULL,
  sources           jsonb NOT NULL DEFAULT '[]',
  tags              text[] DEFAULT '{}',
  published_at      timestamptz,
  status            text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  metadata          jsonb NOT NULL DEFAULT '{}',
  created_at        timestamptz DEFAULT now(),
  updated_at        timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_country_reports_jurisdiction
  ON country_reports (jurisdiction_code, period_end DESC)
  WHERE status = 'published';

CREATE INDEX IF NOT EXISTS idx_country_reports_slug
  ON country_reports (slug);

CREATE INDEX IF NOT EXISTS idx_country_reports_published
  ON country_reports (published_at DESC)
  WHERE status = 'published';

CREATE INDEX IF NOT EXISTS idx_country_reports_tags
  ON country_reports USING GIN (tags);

ALTER TABLE country_reports ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE policyname = 'Public read published country reports'
      AND tablename = 'country_reports'
  ) THEN
    CREATE POLICY "Public read published country reports"
      ON country_reports FOR SELECT
      USING (status = 'published');
  END IF;
END $$;
