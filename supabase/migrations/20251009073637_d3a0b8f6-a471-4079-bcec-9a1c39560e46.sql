-- Create enum for request types
CREATE TYPE public.demande_type AS ENUM ('visite', 'mission');

-- Create table for visit and mission requests
CREATE TABLE public.demandes_visite_mission (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  nom TEXT NOT NULL,
  email TEXT NOT NULL,
  telephone TEXT NOT NULL,
  type_demande demande_type NOT NULL,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.demandes_visite_mission ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can submit a request
CREATE POLICY "Anyone can submit requests"
ON public.demandes_visite_mission
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Policy: Service role can read all requests
CREATE POLICY "Service role can read all requests"
ON public.demandes_visite_mission
FOR SELECT
TO authenticated
USING (false);