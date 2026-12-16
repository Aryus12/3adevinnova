-- 3ADev Innovation — schéma PostgreSQL pour Supabase
-- L'application accède à PostgreSQL uniquement depuis les routes/serveurs Next.js via DATABASE_URL.
-- Ne jamais exposer cette chaîne dans une variable NEXT_PUBLIC_*.

BEGIN;

CREATE TABLE IF NOT EXISTS public.admins (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(190) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  last_login TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS public.testimonials (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  role VARCHAR(160),
  company VARCHAR(160),
  quote TEXT NOT NULL,
  avatar_url TEXT,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.projects (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  slug VARCHAR(220) UNIQUE NOT NULL,
  category VARCHAR(120),
  summary TEXT,
  description TEXT,
  image_url TEXT,
  project_url TEXT,
  technologies TEXT,
  is_featured BOOLEAN DEFAULT false,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.news (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(220) NOT NULL,
  slug VARCHAR(240) UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT,
  cover_url TEXT,
  published_at TIMESTAMPTZ,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.careers (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(220) NOT NULL,
  slug VARCHAR(240) UNIQUE NOT NULL,
  department VARCHAR(140),
  location VARCHAR(140),
  contract_type VARCHAR(100),
  description TEXT,
  requirements TEXT,
  is_published BOOLEAN DEFAULT false,
  expires_at DATE,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.messages (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  email VARCHAR(190) NOT NULL,
  subject VARCHAR(220),
  message TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'new',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.applications (
  id BIGSERIAL PRIMARY KEY,
  career_id BIGINT REFERENCES public.careers(id) ON DELETE SET NULL,
  full_name VARCHAR(180) NOT NULL,
  email VARCHAR(190) NOT NULL,
  phone VARCHAR(80),
  portfolio_url TEXT,
  cv_url TEXT,
  cover_letter TEXT,
  status VARCHAR(30) DEFAULT 'new',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.site_settings (
  key VARCHAR(120) PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_testimonials_published_created ON public.testimonials (is_published, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_projects_published_created ON public.projects (is_published, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_projects_slug ON public.projects (slug);
CREATE INDEX IF NOT EXISTS idx_news_published_created ON public.news (is_published, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_news_slug ON public.news (slug);
CREATE INDEX IF NOT EXISTS idx_careers_published_created ON public.careers (is_published, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_careers_slug ON public.careers (slug);
CREATE INDEX IF NOT EXISTS idx_messages_created ON public.messages (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_applications_created ON public.applications (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_applications_career_id ON public.applications (career_id);

-- Défense en profondeur : toutes les tables sont protégées par RLS.
-- Aucun accès direct n'est accordé aux rôles API anon/authenticated.
-- Le backend Next.js utilise DATABASE_URL côté serveur.
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.careers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.admins, public.testimonials, public.projects, public.news,
  public.careers, public.messages, public.applications, public.site_settings
FROM anon, authenticated;

COMMIT;
