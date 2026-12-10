import { projects } from "./projects.js";

const project = (slug) => projects.find((entry) => entry.slug === slug);
const client = ["Client project"];
const collaborative = "Collaborative project";

function withShowcase(slug, screenshot) {
  const entry = project(slug);
  return {
    ...entry,
    showcase: { screenshot, alt: entry.screenshotDescriptions[0] },
  };
}

export const conceptProjects = [
  {
    slug: "chivita-juice-experience",
    title: "Chivita Juice Experience",
    result: "An interactive showcase that makes Chivita’s juice ranges easy to explore.",
    labels: ["Concept redesign · Not affiliated with Chivita", collaborative],
    liveUrl: "https://chivita-juice-experience.vercel.app",
    secondDirection: "https://chivita-juice-experience.vercel.app/second-direction",
    showcase: {
      screenshot: "/work/chivita-juice-concept.webp",
      alt: "Chivita Juice Experience desktop hero with an orange juice carton and flavour selector",
    },
    external: true,
  },
  {
    slug: "air-peace-concept",
    title: "Air Peace",
    result: "A travel concept that puts flight search and destination discovery up front.",
    labels: ["Concept redesign · Not affiliated with Air Peace", collaborative],
    liveUrl: "https://airpeace-sandy.vercel.app/",
    showcase: {
      screenshot: "/work/air-peace-concept.webp",
      alt: "Air Peace concept desktop homepage with an airplane and flight search form",
    },
    external: true,
  },
];

export const selectedWork = [
  { ...project("eleven-b-site-sense"), labels: client },
  { ...project("luxehair"), labels: client },
  { ...project("carbreezy"), labels: [collaborative] },
  ...conceptProjects,
  withShowcase("scamcheck", "/screenshots/scamcheck/slide-1.webp"),
  withShowcase("secuscan", "/screenshots/secuscan/slide-1.webp"),
];

export const portfolioLabels = new Map(selectedWork.map(({ slug, labels }) => [slug, labels]));
