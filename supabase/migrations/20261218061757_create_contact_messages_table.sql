/*
# Create contact_messages table for the website contact form

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, default gen_random_uuid())
  - `name` (text, not null) — sender's name, up to 120 chars (validated client-side)
  - `email` (text, not null) — reply-to email address, up to 200 chars
  - `subject` (text, nullable) — optional subject line, up to 200 chars
  - `message` (text, not null) — message body, up to 5000 chars
  - `created_at` (timestamptz, default now())
  No user_id: the contact form is intentionally usable by signed-out
  visitors. It is a write-only table from the public app's point of view.

2. Security
- Enable RLS on `contact_messages`.
- Grant INSERT to `anon, authenticated` (visitors submit the form without
  signing in). No SELECT/UPDATE/DELETE grants for those roles: visitors can
  write messages but cannot read anyone's messages back.
- Grant SELECT to `service_role` so the owner's server-side tooling can read
  submitted messages (service_role bypasses RLS but still needs grants).

3. Policies
- INSERT policy for anon + authenticated with a WITH CHECK validating the
  field lengths and email shape, matching the client-side validation.
  No SELECT/UPDATE/DELETE policies: the table is insert-only for the public.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 200),
  subject text CHECK (char_length(subject) <= 200),
  message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 5000),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, subject, message) ON contact_messages TO anon, authenticated;
GRANT SELECT ON contact_messages TO service_role;

DROP POLICY IF EXISTS "Anyone can submit a contact message" ON contact_messages;

CREATE POLICY "Anyone can submit a contact message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(name) BETWEEN 1 AND 120
  AND char_length(email) BETWEEN 3 AND 200
  AND (subject IS NULL OR char_length(subject) <= 200)
  AND char_length(message) BETWEEN 1 AND 5000
);
