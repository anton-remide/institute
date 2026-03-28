-- Institute Content & Library tables
-- Per IA v3.2 Section 2.6

CREATE TABLE IF NOT EXISTS institute_content (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind           text NOT NULL CHECK (kind IN ('research', 'perspective', 'explains')),
  slug           text UNIQUE NOT NULL,
  title          text NOT NULL,
  subtitle       text,
  excerpt        text NOT NULL,
  body           text NOT NULL,
  author_id      uuid REFERENCES profiles(id),
  tags           text[] NOT NULL DEFAULT '{}',
  jurisdictions  text[] DEFAULT '{}',
  entities       text[] DEFAULT '{}',
  sources        jsonb NOT NULL DEFAULT '[]',
  published_at   timestamptz,
  updated_at     timestamptz DEFAULT now(),
  status         text NOT NULL DEFAULT 'draft',
  featured       boolean DEFAULT false,
  format         text NOT NULL DEFAULT 'standard' CHECK (format IN ('standard', 'long-form')),
  canonical_url  text,
  substack_url   text,
  og_image       text,
  read_time_min  int,
  metadata       jsonb NOT NULL DEFAULT '{}'
);

CREATE INDEX IF NOT EXISTS idx_content_tags ON institute_content USING GIN (tags);
CREATE INDEX IF NOT EXISTS idx_content_kind ON institute_content (kind) WHERE status = 'published';
CREATE INDEX IF NOT EXISTS idx_content_published ON institute_content (published_at DESC) WHERE status = 'published';
CREATE INDEX IF NOT EXISTS idx_content_slug ON institute_content (slug);
CREATE INDEX IF NOT EXISTS idx_content_jurisdictions ON institute_content USING GIN (jurisdictions);
CREATE INDEX IF NOT EXISTS idx_content_entities ON institute_content USING GIN (entities);

CREATE TABLE IF NOT EXISTS library_items (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug           text UNIQUE NOT NULL,
  title          text NOT NULL,
  organization   text NOT NULL,
  external_url   text NOT NULL,
  curator_note   text NOT NULL,
  key_findings   text[] DEFAULT '{}',
  tags           text[] DEFAULT '{}',
  jurisdictions  text[] DEFAULT '{}',
  entities       text[] DEFAULT '{}',
  related_slugs  text[] DEFAULT '{}',
  published_at   timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_library_jurisdictions ON library_items USING GIN (jurisdictions);
CREATE INDEX IF NOT EXISTS idx_library_entities ON library_items USING GIN (entities);
CREATE INDEX IF NOT EXISTS idx_library_tags ON library_items USING GIN (tags);
CREATE INDEX IF NOT EXISTS idx_library_slug ON library_items (slug);

-- RLS: public read access for published content
ALTER TABLE institute_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE library_items ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public read published content' AND tablename = 'institute_content') THEN
    CREATE POLICY "Public read published content" ON institute_content FOR SELECT USING (status = 'published');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public read library items' AND tablename = 'library_items') THEN
    CREATE POLICY "Public read library items" ON library_items FOR SELECT USING (true);
  END IF;
END $$;
