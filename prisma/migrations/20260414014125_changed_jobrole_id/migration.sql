-- Previous version attempted INTEGER[] for "jobRoleId", which cannot reference job_roles(id).
-- Schema uses a single INTEGER FK. This migration is a no-op if the failed migration rolled back.
SELECT 1;
