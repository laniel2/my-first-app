"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectSearch({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div className="mt-4">
      <label htmlFor="project-search" className="sr-only">
        Search projects
      </label>
      <input
        id="project-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search projects..."
        className="w-full rounded-md border border-gray-300 px-3 py-2"
      />
      {filteredProjects.length > 0 ? (
        <ul className="mt-4 space-y-2">
          {filteredProjects.map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`} className="underline">
                {project.name}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-gray-700">No projects found.</p>
      )}
    </div>
  );
}
