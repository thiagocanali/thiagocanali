import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { curatedProjects } from "@/lib/content/curated-projects";

// A visible, source-backed catalog when the editorial database is not populated.
export function CuratedProjectCards({ excludedSlugs = [] }: { excludedSlugs?: readonly string[] }) {
  const projects = curatedProjects.filter((project) => !excludedSlugs.includes(project.slug));
  if (projects.length === 0) return null;

  return (
    <ul className="mt-8 grid gap-4 md:grid-cols-3">
      {projects.map((project) => (
        <li key={project.slug} className="flex flex-col rounded-lg border border-border bg-surface p-6">
          <span className="font-mono text-xs text-accent">{project.stage}</span>
          <h3 className="mt-3 text-xl font-medium">{project.title}</h3>
          <p className="mt-3 flex-1 text-sm leading-6 text-text-muted">{project.description}</p>
          <p className="mt-5 font-mono text-xs leading-5 text-text-muted">{project.stack}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex min-h-11 items-center gap-1 text-sm text-accent underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Ver detalhes <ArrowUpRight aria-hidden="true" className="size-4" />
              <span className="sr-only">de {project.title}</span>
            </Link>
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-sm text-text-muted underline underline-offset-4 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Código-fonte <span className="sr-only">de {project.title} (abre em nova aba)</span>
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}
