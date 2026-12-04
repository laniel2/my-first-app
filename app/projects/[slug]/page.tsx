import { getProject, projects } from "@/lib/projects";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">{project.name}</h1>
      <p className="mt-4 text-gray-700">{project.description}</p>
      <Link href="/projects" className="underline">
        Back to Projects
      </Link>
    </main>
  );
}
