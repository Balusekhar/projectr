import "dotenv/config";
import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  // -- Lookup tables --

  const jobRoleNames = [
    "Software Engineer",
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "DevOps Engineer",
    "QA Engineer",
    "Data Engineer",
    "Mobile Developer",
    "Cloud Engineer",
    "Security Engineer",
    "Product Manager",
    "Product Owner",
    "UX Designer",
    "UI Designer",
    "UX Researcher",
    "Product Designer",
    "Graphic Designer",
    "Data Scientist",
    "Data Analyst",
    "Business Analyst",
    "BI Analyst",
    "ML Engineer",
    "AI Engineer",
    "Growth Manager",
    "Digital Marketing Manager",
    "SEO Specialist",
    "Content Strategist",
    "Performance Marketing Manager",
    "Brand Manager",
    "Social Media Manager",
    "Sales Representative",
    "Account Executive",
    "Sales Manager",
    "Account Manager",
    "HR Manager",
    "Recruiter",
    "Talent Acquisition",
    "People Operations",
    "HR Business Partner",
    "Financial Analyst",
    "Accountant",
    "Finance Manager",
    "Operations Manager",
    "Business Operations",
    "Project Manager",
    "Scrum Master",
    "Technical Writer",
  ];

  const workLocationNames = [
    "United States",
    "India",
    "Canada",
    "United Kingdom",
  ];

  const jobSourceNames = ["Greenhouse", "Lever", "Ashby"];

  const employmentTypeNames = [
    "Full-Time",
    "Part-Time",
    "Internship",
    "Contract",
  ];

  const experienceLevelNames = [
    "Junior (0 - 2)",
    "Mid-Level (3 - 5)",
    "Senior (6 - 10)",
    "Lead (10+)",
  ];

  // Upsert-style: skip duplicates
  for (const name of jobRoleNames) {
    await prisma.job_roles.upsert({
      where: { id: 0 }, // won't match — forces create path
      update: {},
      create: { jobRole: name },
    }).catch(() =>
      // if unique constraint, skip
      prisma.job_roles.findFirst({ where: { jobRole: name } })
    );
  }

  for (const name of workLocationNames) {
    await prisma.work_locations.upsert({
      where: { id: 0 },
      update: {},
      create: { workLocation: name },
    }).catch(() => null);
  }

  for (const name of jobSourceNames) {
    await prisma.job_sources.upsert({
      where: { sourceName: name },
      update: {},
      create: { sourceName: name },
    });
  }

  for (const name of employmentTypeNames) {
    await prisma.employment_types.upsert({
      where: { id: 0 },
      update: {},
      create: { employmentType: name },
    }).catch(() => null);
  }

  for (const name of experienceLevelNames) {
    await prisma.experience_levels.upsert({
      where: { id: 0 },
      update: {},
      create: { experienceLevel: name },
    }).catch(() => null);
  }

  // Fetch IDs for FK references
  const allRoles = await prisma.job_roles.findMany();
  const allLocations = await prisma.work_locations.findMany();
  const allSources = await prisma.job_sources.findMany();
  const allEmploymentTypes = await prisma.employment_types.findMany();

  const roleMap = Object.fromEntries(allRoles.map((r) => [r.jobRole, r.id]));
  const locMap = Object.fromEntries(allLocations.map((l) => [l.workLocation, l.id]));
  const srcMap = Object.fromEntries(allSources.map((s) => [s.sourceName, s.id]));
  const empMap = Object.fromEntries(allEmploymentTypes.map((e) => [e.employmentType, e.id]));

  // -- Jobs --

  const jobsData = [
    {
      title: "Backend Software Engineer",
      description:
        "As a backend software engineer, you will contribute to the Automation Platform, a large-scale conversational AI platform. You will automate provisioning for internal human and AI agents, contribute to company-wide initiatives like multi-region resiliency, and partner with cross-functional teams to drive metrics like NPS and CSAT.",
      location: "US - Remote Eligible",
      visaSponsorship: false,
      jobSkills: [
        "Backend Development",
        "Service-Oriented Architectures",
        "Scalable Architecture",
        "AI/ML Collaboration",
        "System Optimization",
      ],
      roles: ["Backend Developer", "Software Engineer"],
      workLocation: "United States",
      employmentType: "Full-Time",
      source: "Greenhouse",
      applicationUrl: "https://careers.example.com/positions/1001",
      company: "Airbnb",
    },
    {
      title: "Senior Software Engineer, Supply Chain",
      description:
        "Lead the execution of critical platform migrations and shape automated systems for core dependencies. Modernize core platforms, standardize frontend architecture using automated codemods, scale automated governance, and optimize build performance.",
      location: "Argentina Remote",
      visaSponsorship: false,
      jobSkills: [
        "Node.js",
        "TypeScript",
        "React",
        "Nx",
        "Vite",
        "Webpack",
        "Playwright",
      ],
      roles: ["Full Stack Developer", "Software Engineer"],
      workLocation: "United States",
      employmentType: "Full-Time",
      source: "Greenhouse",
      applicationUrl: "https://job-boards.example.com/webflow/jobs/1002",
      company: "Webflow",
    },
    {
      title: "Frontend Developer",
      description:
        "Build and maintain performant, accessible user interfaces using React and TypeScript. Collaborate closely with design and product teams to ship polished features across web and mobile platforms.",
      location: "Bangalore, India",
      visaSponsorship: false,
      jobSkills: ["React", "TypeScript", "CSS", "Accessibility", "Testing"],
      roles: ["Frontend Developer"],
      workLocation: "India",
      employmentType: "Full-Time",
      source: "Lever",
      applicationUrl: "https://jobs.lever.co/example/1003",
      company: "Razorpay",
    },
    {
      title: "DevOps Engineer",
      description:
        "Design and maintain CI/CD pipelines, manage cloud infrastructure on AWS and GCP, implement monitoring and alerting, and drive infrastructure-as-code adoption across engineering teams.",
      location: "Toronto, Canada",
      visaSponsorship: true,
      jobSkills: [
        "AWS",
        "GCP",
        "Terraform",
        "Docker",
        "Kubernetes",
        "CI/CD",
      ],
      roles: ["DevOps Engineer", "Cloud Engineer"],
      workLocation: "Canada",
      employmentType: "Full-Time",
      source: "Ashby",
      applicationUrl: "https://jobs.ashby.io/example/1004",
      company: "Shopify",
    },
    {
      title: "Data Scientist",
      description:
        "Apply statistical modelling and machine learning to large-scale datasets. Develop predictive models, design experiments, and communicate actionable insights to product and business stakeholders.",
      location: "London, UK",
      visaSponsorship: true,
      jobSkills: [
        "Python",
        "SQL",
        "Machine Learning",
        "Statistics",
        "TensorFlow",
      ],
      roles: ["Data Scientist", "ML Engineer"],
      workLocation: "United Kingdom",
      employmentType: "Full-Time",
      source: "Greenhouse",
      applicationUrl: "https://boards.greenhouse.io/example/1005",
      company: "DeepMind",
    },
    {
      title: "Product Manager - Growth",
      description:
        "Own the growth roadmap for user acquisition and activation. Run experiments, analyze funnel metrics, and collaborate with engineering and marketing to scale the product.",
      location: "San Francisco, US",
      visaSponsorship: false,
      jobSkills: [
        "Product Strategy",
        "A/B Testing",
        "Analytics",
        "SQL",
        "Growth",
      ],
      roles: ["Product Manager"],
      workLocation: "United States",
      employmentType: "Full-Time",
      source: "Lever",
      applicationUrl: "https://jobs.lever.co/example/1006",
      company: "Stripe",
    },
    {
      title: "UX Designer",
      description:
        "Create intuitive, delightful user experiences through research-informed design. Produce wireframes, prototypes, and high-fidelity mockups while collaborating with engineers and PMs.",
      location: "Remote - India",
      visaSponsorship: false,
      jobSkills: ["Figma", "User Research", "Prototyping", "Design Systems"],
      roles: ["UX Designer", "Product Designer"],
      workLocation: "India",
      employmentType: "Full-Time",
      source: "Ashby",
      applicationUrl: "https://jobs.ashby.io/example/1007",
      company: "Flipkart",
    },
    {
      title: "Mobile Developer (iOS)",
      description:
        "Build and ship features for the iOS app using Swift and SwiftUI. Ensure smooth performance, work with backend teams on API contracts, and contribute to the mobile architecture roadmap.",
      location: "Vancouver, Canada",
      visaSponsorship: true,
      jobSkills: ["Swift", "SwiftUI", "iOS", "REST APIs", "CI/CD"],
      roles: ["Mobile Developer"],
      workLocation: "Canada",
      employmentType: "Contract",
      source: "Greenhouse",
      applicationUrl: "https://boards.greenhouse.io/example/1008",
      company: "Slack",
    },
    {
      title: "QA Engineer",
      description:
        "Design and execute test plans, automate regression suites, and partner with developers to maintain high quality across releases. Strong focus on API testing and end-to-end browser automation.",
      location: "London, UK",
      visaSponsorship: false,
      jobSkills: [
        "Selenium",
        "Playwright",
        "API Testing",
        "Test Automation",
        "JIRA",
      ],
      roles: ["QA Engineer"],
      workLocation: "United Kingdom",
      employmentType: "Full-Time",
      source: "Lever",
      applicationUrl: "https://jobs.lever.co/example/1009",
      company: "Monzo",
    },
    {
      title: "Data Engineering Intern",
      description:
        "Assist the data team in building ETL pipelines, maintaining data warehouses, and writing SQL for reporting dashboards. Great opportunity to learn modern data tooling in a fast-paced environment.",
      location: "Hyderabad, India",
      visaSponsorship: false,
      jobSkills: ["Python", "SQL", "ETL", "Airflow", "BigQuery"],
      roles: ["Data Engineer"],
      workLocation: "India",
      employmentType: "Internship",
      source: "Ashby",
      applicationUrl: "https://jobs.ashby.io/example/1010",
      company: "Zoho",
    },
  ];

  for (const job of jobsData) {
    await prisma.jobs.create({
      data: {
        title: job.title,
        description: job.description,
        location: job.location,
        visaSponsorship: job.visaSponsorship,
        jobSkills: job.jobSkills,
        workLocationId: locMap[job.workLocation],
        employmentTypeId: empMap[job.employmentType],
        sourceId: srcMap[job.source],
        applicationUrl: job.applicationUrl,
        company: job.company,
        jobRoles: {
          connect: job.roles.map((r) => ({ id: roleMap[r] })),
        },
      },
    });
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
