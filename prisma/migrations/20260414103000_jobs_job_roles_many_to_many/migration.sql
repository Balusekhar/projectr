-- Implicit many-to-many between jobs and job_roles (replaces single jobRoleId FK).

-- Repair failed migration drift: column type INTEGER[] cannot FK; coerce back to INTEGER.
ALTER TABLE "jobs" DROP CONSTRAINT IF EXISTS "jobs_jobRoleId_fkey";

DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'jobs'
      AND column_name = 'jobRoleId'
      AND data_type = 'ARRAY'
  ) THEN
    ALTER TABLE "jobs"
      ALTER COLUMN "jobRoleId" TYPE INTEGER USING COALESCE("jobRoleId"[1], NULL::integer);
  END IF;
END $$;

CREATE TABLE "_job_rolesTojobs" (
    "A" INTEGER NOT NULL,
    "B" BIGINT NOT NULL,

    CONSTRAINT "_job_rolesTojobs_AB_pkey" PRIMARY KEY ("A","B")
);

CREATE INDEX "_job_rolesTojobs_B_index" ON "_job_rolesTojobs"("B");

ALTER TABLE "_job_rolesTojobs" ADD CONSTRAINT "_job_rolesTojobs_A_fkey" FOREIGN KEY ("A") REFERENCES "job_roles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "_job_rolesTojobs" ADD CONSTRAINT "_job_rolesTojobs_B_fkey" FOREIGN KEY ("B") REFERENCES "jobs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Preserve existing one-role-per-job rows
INSERT INTO "_job_rolesTojobs" ("A", "B")
SELECT j."jobRoleId", j."id"
FROM "jobs" j
WHERE j."jobRoleId" IS NOT NULL;

ALTER TABLE "jobs" DROP CONSTRAINT IF EXISTS "jobs_jobRoleId_fkey";

ALTER TABLE "jobs" DROP COLUMN "jobRoleId";
