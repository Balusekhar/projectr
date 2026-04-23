import { mutation } from "./_generated/server";

export const seed = mutation({
  args: {},
  handler: async (ctx) => {
    // -- Cleanup existing jobs and join tables for a clean seed --
    const oldJobs = await ctx.db.query("jobs").collect();
    for (const job of oldJobs) await ctx.db.delete(job._id);

    const oldJobRoles = await ctx.db.query("job_job_roles").collect();
    for (const role of oldJobRoles) await ctx.db.delete(role._id);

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

    // -- Upsert logic to build maps (avoids duplicating rows if run multiple times) --

    const roleMap: Record<string, any> = {};
    for (const name of jobRoleNames) {
      const existing = await ctx.db
        .query("job_roles")
        .filter((q) => q.eq(q.field("jobRole"), name))
        .first();
      if (existing) {
        roleMap[name] = existing._id;
      } else {
        roleMap[name] = await ctx.db.insert("job_roles", { jobRole: name });
      }
    }

    const locMap: Record<string, any> = {};
    for (const name of workLocationNames) {
      const existing = await ctx.db
        .query("work_locations")
        .filter((q) => q.eq(q.field("workLocation"), name))
        .first();
      if (existing) {
        locMap[name] = existing._id;
      } else {
        locMap[name] = await ctx.db.insert("work_locations", { workLocation: name });
      }
    }

    const srcMap: Record<string, any> = {};
    for (const name of jobSourceNames) {
      const existing = await ctx.db
        .query("job_sources")
        .withIndex("by_sourceName", (q) => q.eq("sourceName", name))
        .first();
      if (existing) {
        srcMap[name] = existing._id;
      } else {
        srcMap[name] = await ctx.db.insert("job_sources", {
          sourceName: name,
          searchString: "",
        });
      }
    }

    const empMap: Record<string, any> = {};
    for (const name of employmentTypeNames) {
      const existing = await ctx.db
        .query("employment_types")
        .filter((q) => q.eq(q.field("employmentType"), name))
        .first();
      if (existing) {
        empMap[name] = existing._id;
      } else {
        empMap[name] = await ctx.db.insert("employment_types", { employmentType: name });
      }
    }

    const expMap: Record<string, any> = {};
    for (const name of experienceLevelNames) {
      const existing = await ctx.db
        .query("experience_levels")
        .filter((q) => q.eq(q.field("experienceLevel"), name))
        .first();
      if (existing) {
        expMap[name] = existing._id;
      } else {
        expMap[name] = await ctx.db.insert("experience_levels", { experienceLevel: name });
      }
    }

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
      // Create the job record
      const jobId = await ctx.db.insert("jobs", {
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
      });

      // Insert into explicit join table
      for (const r of job.roles) {
        const roleId = roleMap[r];
        if (roleId) {
          await ctx.db.insert("job_job_roles", {
            jobId: jobId,
            jobRoleId: roleId,
          });
        }
      }
    }

    return "Seed complete! Explicit join tables populated.";
  },
});
