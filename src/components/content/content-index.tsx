import { Suspense } from "react";
import { ContentLoading } from "./content-loading";
import Link from "next/link";
import { listContent } from "@/lib/content/queries";
import { contentSections, type ContentKind } from "@/lib/content/types";
import { curatedProjects } from "@/lib/content/curated-projects";
import { CuratedProjectCards } from "./curated-project-cards";
import { ContentState } from "./content-state";

export async function ContentIndex({ kind }: { kind: ContentKind }) {
  const section = contentSections[kind];
  return (
    <main id="main-content" tabIndex={-1} className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-10">
      <p className="font-mono text-sm text-accent">{section.path}</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">{section.title}</h1>
      <Suspense fallback={<ContentLoading />}>
        <ContentCollection kind={kind} />
      </Suspense>
    </main>
  );
}

async function ContentCollection({ kind }: { kind: ContentKind }) {
  const section = contentSections[kind];
  const result = await listContent(kind);
  const published = result.status === "ready" ? result.data : [];
  const curated = kind === "project"
    ? curatedProjects.filter((project) => !published.some((entry) => entry.slug === project.slug))
    : [];

  return (
    <>
      {result.status === "unavailable" ? (
        <ContentState unavailable empty={section.empty} />
      ) : published.length > 0 ? (
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {published.map((entry) => (
            <li key={entry.id}>
              <Link href={`${section.path}/${entry.slug}`} className="block h-full rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                <h2 className="break-words text-xl font-medium">{entry.title}</h2>
                <p className="mt-3 break-words leading-7 text-text-muted">{entry.summary}</p>
                <span className="mt-5 inline-flex min-h-11 items-center text-sm text-accent">Ler {kind === "article" ? "nota" : "detalhes"} →</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : kind === "project" ? (
        <p className="mt-5 max-w-2xl leading-7 text-text-muted">
          O catálogo editorial ainda está sendo preparado. Conheça os projetos públicos selecionados abaixo.
        </p>
      ) : (
        <ContentState empty={section.empty} />
      )}

      {curated.length > 0 ? (
        <section aria-labelledby="curated-projects-heading" className="mt-12 border-t border-border pt-8">
          <p className="font-mono text-sm text-accent">/selected-work</p>
          <h2 id="curated-projects-heading" className="mt-3 text-2xl font-semibold tracking-tight">
            Projetos selecionados
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-text-muted">
            Repositórios públicos em evolução, com estágio identificado. Esta seleção não depende do catálogo editorial.
          </p>
          <CuratedProjectCards excludedSlugs={published.map((entry) => entry.slug)} />
        </section>
      ) : null}
    </>
  );
}
