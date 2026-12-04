export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "finditapp",
    name: "FindItApp",
    description: "A web app that helps people report and recover lost items.",
  },
  {
    slug: "lostandfoundmaterdei",
    name: "LostAndFoundMaterdei",
    description: "A local lost-and-found platform for the Mater Dei community.",
  },
  {
    slug: "tailoringmanagementsystem",
    name: "Tailoring Management System",
    description:
      "A management system for tracking tailoring orders, customers, and measurements.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
