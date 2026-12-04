import type { ReactNode } from "react";

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <header className="mb-6 border-b border-gray-200 pb-4">
        <h2 className="text-lg font-semibold">Project Portfolio</h2>
      </header>
      {children}
    </div>
  );
}
