-- CreateTable
CREATE TABLE "employment_types" (
    "id" SERIAL NOT NULL,
    "employmentType" VARCHAR(255) NOT NULL,

    CONSTRAINT "employment_types_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "experience_levels" (
    "id" SERIAL NOT NULL,
    "experienceLevel" VARCHAR(255) NOT NULL,

    CONSTRAINT "experience_levels_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "job_roles" (
    "id" SERIAL NOT NULL,
    "jobRole" VARCHAR(255) NOT NULL,

    CONSTRAINT "job_roles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "email" VARCHAR NOT NULL,
    "firstname" TEXT,
    "lastname" TEXT,
    "resumeUrl" TEXT,
    "onboardingStatus" BOOLEAN,
    "linkedinUrl" TEXT,
    "visaSponsorship" BOOLEAN NOT NULL DEFAULT false,
    "employment_type_id" INTEGER NOT NULL,
    "experience_id" INTEGER NOT NULL,
    "work_location_id" INTEGER NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "work_locations" (
    "id" SERIAL NOT NULL,
    "workLocation" VARCHAR(255) NOT NULL,

    CONSTRAINT "work_locations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "job_sources" (
    "id" SERIAL NOT NULL,
    "sourceName" VARCHAR(100) NOT NULL,

    CONSTRAINT "job_sources_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "jobs" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "description" JSONB NOT NULL,
    "location" VARCHAR(255) NOT NULL,
    "visaSponsorship" BOOLEAN NOT NULL DEFAULT false,
    "jobRoleId" INTEGER NOT NULL,
    "source_id" INTEGER NOT NULL,
    "applicationUrl" VARCHAR(1000),
    "company" TEXT NOT NULL,

    CONSTRAINT "jobs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_job_rolesTousers" (
    "A" INTEGER NOT NULL,
    "B" BIGINT NOT NULL,

    CONSTRAINT "_job_rolesTousers_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "job_sources_sourceName_key" ON "job_sources"("sourceName");

-- CreateIndex
CREATE INDEX "_job_rolesTousers_B_index" ON "_job_rolesTousers"("B");

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_employment_type_id_fkey" FOREIGN KEY ("employment_type_id") REFERENCES "employment_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_experience_id_fkey" FOREIGN KEY ("experience_id") REFERENCES "experience_levels"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_work_location_id_fkey" FOREIGN KEY ("work_location_id") REFERENCES "work_locations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "jobs" ADD CONSTRAINT "jobs_jobRoleId_fkey" FOREIGN KEY ("jobRoleId") REFERENCES "job_roles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "jobs" ADD CONSTRAINT "jobs_source_id_fkey" FOREIGN KEY ("source_id") REFERENCES "job_sources"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_job_rolesTousers" ADD CONSTRAINT "_job_rolesTousers_A_fkey" FOREIGN KEY ("A") REFERENCES "job_roles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_job_rolesTousers" ADD CONSTRAINT "_job_rolesTousers_B_fkey" FOREIGN KEY ("B") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
