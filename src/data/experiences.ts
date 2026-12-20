interface Experience {
  title: string;
  company: string;
  link: string;
  years: string;
  description: string;
}

export const experiences: Experience[] = [
  {
    title: "senior software engineer",
    company: "hubspot",
    link: "https://www.hubspot.com/",
    years: "2025–now",
    description: "working on ai that builds web pages.",
  },
  {
    title: "software engineer intern",
    company: "perpetua",
    link: "https://perpetua.io/",
    years: "2023–24",
    description: "built tools for amazon advertisers, first on the frontend, then fullstack.",
  },
  {
    title: "software engineer intern",
    company: "greencube analytics",
    link: "https://www.crunchbase.com/organization/greencube",
    years: "2022",
    description: "backend work on an ai-powered b2b marketing platform.",
  },
];
