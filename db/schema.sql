CREATE TABLE IF NOT EXISTS enquiries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 created_at timestamptz NOT NULL DEFAULT now(),
 kind text NOT NULL,
 payload jsonb NOT NULL,
 resume_base64 text,
 notified boolean NOT NULL DEFAULT false
);
CREATE TABLE IF NOT EXISTS enquiry_limits (
 bucket text PRIMARY KEY,
 hits int NOT NULL,
 expires_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS limit_expiry ON enquiry_limits(expires_at);
REVOKE ALL ON enquiries, enquiry_limits FROM PUBLIC;