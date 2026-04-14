-- Idempotent migration: handles partially-applied state from earlier failed run.
-- FKs, _job_rolesTousers, and jobs changes already applied; users changes + all FKs remain.

-- 1. Drop FKs (IF EXISTS — safe if already dropped)
ALTER TABLE "_job_rolesTousers" DROP CONSTRAINT IF EXISTS "_job_rolesTousers_B_fkey";
ALTER TABLE "jobs" DROP CONSTRAINT IF EXISTS "jobs_source_id_fkey";
ALTER TABLE "users" DROP CONSTRAINT IF EXISTS "users_employment_type_id_fkey";
ALTER TABLE "users" DROP CONSTRAINT IF EXISTS "users_experience_id_fkey";
ALTER TABLE "users" DROP CONSTRAINT IF EXISTS "users_work_location_id_fkey";

-- 2. _job_rolesTousers — already applied, but safe to re-run with IF EXISTS guard
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema='public' AND table_name='_job_rolesTousers'
      AND column_name='B' AND udt_name='int8'
  ) THEN
    ALTER TABLE "_job_rolesTousers" DROP CONSTRAINT "_job_rolesTousers_AB_pkey";
    ALTER TABLE "_job_rolesTousers" ALTER COLUMN "B" SET DATA TYPE INTEGER;
    ALTER TABLE "_job_rolesTousers" ADD CONSTRAINT "_job_rolesTousers_AB_pkey" PRIMARY KEY ("A", "B");
  END IF;
END $$;

-- 3. jobs — already applied, but safe with IF NOT EXISTS / IF EXISTS guards
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema='public' AND table_name='jobs' AND column_name='created_at'
  ) THEN
    ALTER TABLE "jobs" DROP COLUMN "created_at";
    ALTER TABLE "jobs" DROP COLUMN "source_id";
    ALTER TABLE "jobs" DROP COLUMN "updated_at";
    ALTER TABLE "jobs" ADD COLUMN "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP;
    ALTER TABLE "jobs" ADD COLUMN "employmentTypeId" INTEGER NOT NULL;
    ALTER TABLE "jobs" ADD COLUMN "sourceId" INTEGER NOT NULL;
    ALTER TABLE "jobs" ADD COLUMN "updatedAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP;
    ALTER TABLE "jobs" ADD COLUMN "workLocationId" INTEGER NOT NULL;
    ALTER TABLE "jobs" ALTER COLUMN "description" SET DATA TYPE TEXT;
    ALTER TABLE "jobs" ALTER COLUMN "company" SET DATA TYPE VARCHAR(255);
    ALTER TABLE "jobs" ALTER COLUMN "jobSkills" SET DATA TYPE TEXT[];
  END IF;
END $$;

-- 4. users — the part that failed; use INTEGER (not SERIAL)
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema='public' AND table_name='users' AND column_name='created_at'
  ) THEN
    ALTER TABLE "users" DROP CONSTRAINT IF EXISTS "users_pkey";
    ALTER TABLE "users"
      DROP COLUMN "created_at",
      DROP COLUMN "employment_type_id",
      DROP COLUMN "experience_id",
      DROP COLUMN "work_location_id",
      ADD COLUMN "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      ADD COLUMN "employmentTypeId" INTEGER NOT NULL DEFAULT 1,
      ADD COLUMN "experienceId" INTEGER NOT NULL DEFAULT 1,
      ADD COLUMN "updatedAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      ADD COLUMN "workLocationId" INTEGER NOT NULL DEFAULT 1,
      ALTER COLUMN "id" SET DATA TYPE INTEGER;
    ALTER TABLE "users" ADD CONSTRAINT "users_pkey" PRIMARY KEY ("id");
    -- Remove defaults added for migration safety
    ALTER TABLE "users" ALTER COLUMN "employmentTypeId" DROP DEFAULT;
    ALTER TABLE "users" ALTER COLUMN "experienceId" DROP DEFAULT;
    ALTER TABLE "users" ALTER COLUMN "workLocationId" DROP DEFAULT;
    ALTER TABLE "users" ALTER COLUMN "updatedAt" DROP DEFAULT;
  END IF;
END $$;

-- 5. Re-add all foreign keys
ALTER TABLE "users" ADD CONSTRAINT "users_employmentTypeId_fkey" FOREIGN KEY ("employmentTypeId") REFERENCES "employment_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "users" ADD CONSTRAINT "users_experienceId_fkey" FOREIGN KEY ("experienceId") REFERENCES "experience_levels"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "users" ADD CONSTRAINT "users_workLocationId_fkey" FOREIGN KEY ("workLocationId") REFERENCES "work_locations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "jobs" ADD CONSTRAINT "jobs_workLocationId_fkey" FOREIGN KEY ("workLocationId") REFERENCES "work_locations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "jobs" ADD CONSTRAINT "jobs_employmentTypeId_fkey" FOREIGN KEY ("employmentTypeId") REFERENCES "employment_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "jobs" ADD CONSTRAINT "jobs_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "job_sources"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "_job_rolesTousers" ADD CONSTRAINT "_job_rolesTousers_B_fkey" FOREIGN KEY ("B") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
