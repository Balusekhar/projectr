const ROLE_SEARCH_TERMS: Record<string, string[]> = {
  "Software Engineer": [
    "software engineer",
    "software developer",
    "backend engineer",
    "fullstack engineer",
    "frontend Developer",
    "Java",
    "JavaScript",
    "TypeScript",
    "React",
    "Angular",
    "Node.js",
    "Python",
  ],
  "Data Scientist": [
    "data scientist",
    "machine learning engineer",
    "ML engineer",
    "applied scientist",
  ],
  // ... for each of your 47 roles
};

// Maps every DB job_role name to its search group key in ROLE_SEARCH_TERMS.
// Multiple DB roles that share the same search terms point to the same group.
export const ROLE_TO_GROUP: Record<string, string> = {
  "Software Engineer": "Software Engineer",
  "Backend Developer": "Software Engineer",
  "Full Stack Developer": "Software Engineer",
  "Frontend Developer": "Software Engineer",
  "Data Scientist": "Data Scientist",
  // ... map all 47 DB roles to their search group
};

function buildSearchQuery(terms: string[], searchString: string): string {
  const orTerms = terms
    .map((term) => (term.includes(" ") ? `"${term}"` : term))
    .join(" OR ");
  return `(${orTerms}) ${searchString} USA`;
}

export function generateSearchUrls(
  activeRoles: { id: number; jobRole: string }[],
  searchString: string,
): { jobRole: string; urlToBeScraped: string }[] {
  const uniqueGroups = [
    ...new Set(
      activeRoles
        .map((role) => ROLE_TO_GROUP[role.jobRole])
        .filter(Boolean),
    ),
  ];

  return uniqueGroups.map((group) => {
    const query = buildSearchQuery(ROLE_SEARCH_TERMS[group], searchString);
    return {
      jobRole: group,
      urlToBeScraped: `https://www.google.com/search?q=${encodeURIComponent(query)}&tbs=qdr:h8`,
    };
  });
}