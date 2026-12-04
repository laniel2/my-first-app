export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "find-it-app",
    name: "FindItApp",
    description: "A web app that helps people report and recover lost items.",
  },
  {
    slug: "lost-and-found-mater-dei",
    name: "LostAndFoundMaterdei",
    description: "A local lost-and-found platform for the Mater Dei community.",
  },
  {
    slug: "tailoring-management-system",
    name: "Tailoring Management System",
    description:
      "A management system for tracking tailoring orders, customers, and measurements.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
