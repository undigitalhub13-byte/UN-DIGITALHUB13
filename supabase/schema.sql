-- Stage 2 Supabase PostgreSQL Schema & Row Level Security (RLS)
-- Prepared for UN Digital Hub multi-service enquiries.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL CHECK (char_length(trim(full_name)) >= 2),
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  company_name TEXT,
  selected_services TEXT[] NOT NULL CHECK (cardinality(selected_services) >= 1),
  project_description TEXT NOT NULL,
  additional_requirements TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- Deny direct anonymous reads/writes from client keys;
-- Vercel Functions insert via service_role after Cloudflare Turnstile verification.
CREATE POLICY "Deny public read access to enquiries"
  ON public.enquiries
  FOR SELECT
  TO anon, authenticated
  USING (false);

CREATE POLICY "Deny direct anonymous inserts"
  ON public.enquiries
  FOR INSERT
  TO anon
  WITH CHECK (false);
