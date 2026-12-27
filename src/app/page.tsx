import { pageMetadata, site } from "@/lib/site";
import Link from "next/link";
import { CuratedProjectCards } from "@/components/content/curated-project-cards";
import { ArrowUpRight, Code2, FlaskConical, Terminal } from "lucide-react";

export const metadata = {
  ...pageMetadata("/", site.title, site.description),
  title: { absolute: site.title },
};

const areas = [
  {
    href: "/projects",
    icon: Code2,
    title: "Projetos",
    description: "Produtos web e soluções técnicas com código, decisões e estágio documentados.",
  },
  {
    href: "/lab",
    icon: FlaskConical,
    title: "Lab",
    description: "Experimentos, estudos e ideias em construção.",
  },
  {
    href: "/journal",
    icon: Terminal,
    title: "Journal",
    description: "Notas técnicas, aprendizados e registros de engenharia.",
  },
];

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <div className="mx-auto flex w-full max-w-6xl flex-col px-6 py-8 sm:px-8 lg:px-10">
        <section className="flex flex-col justify-center py-16 lg:py-24">
          <div className="max-w-4xl">
            <p className="mb-5 font-mono text-sm text-accent">
              {"// thiago canali · full stack developer"}
            </p>
            <h1 className="max-w-4xl text-5xl font-semibold tracking-[-0.04em] text-text sm:text-6xl lg:text-7xl">
              Desenvolvimento Full Stack com atenção ao que acontece por trás da interface.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-text-muted sm:text-lg">
              Sou Thiago Canali, formado em Análise e Desenvolvimento de Sistemas.
              Minha experiência reúne desenvolvimento web e mobile e operações de TI.
              Hoje, meus projetos se concentram em Vue, TypeScript, Node.js e PostgreSQL,
              com foco em autorização, integridade dos dados, testes e experiência do usuário.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-5 py-3 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Ver projetos e código
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center rounded-md border border-border px-5 py-3 text-sm font-medium text-text transition-colors hover:border-accent/60 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Minha trajetória
              </Link>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap gap-x-6 gap-y-3 border-y border-border/70 py-5 font-mono text-xs text-text-muted sm:text-sm">
            <span>Vue</span>
            <span>TypeScript</span>
            <span>Node.js</span>
            <span>PostgreSQL</span>
            <span>Angular</span>
            <span>Flutter</span>
            <span>NOC · Observabilidade</span>
          </div>

          <div className="mt-12 grid gap-4 border-t border-border/70 pt-8 md:grid-cols-3">
            {areas.map(({ href, icon: Icon, title, description }) => (
              <Link
                key={href}
                href={href}
                className="group rounded-lg border border-border/70 bg-surface/60 p-5 transition-colors hover:border-accent/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <Icon aria-hidden="true" className="mb-8 size-5 text-accent" />
                <h2 className="text-lg font-medium">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-text-muted">
                  {description}
                </p>
                <span className="mt-6 inline-block font-mono text-xs text-text-muted transition-colors group-hover:text-accent">
                  /{href.replace("/", "")}
                </span>
              </Link>
            ))}
          </div>
        </section>
        <section aria-labelledby="featured-projects-heading" className="border-t border-border/70 py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-sm text-accent">/selected-work</p>
              <h2 id="featured-projects-heading" className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Projetos e evidências técnicas
              </h2>
              <p className="mt-3 max-w-2xl leading-7 text-text-muted">
                Uma seleção de repositórios públicos. Cada projeto indica seu estágio atual;
                código integrado, homologação e operação são coisas diferentes.
              </p>
            </div>
            <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 text-sm text-accent underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
              Todos os projetos <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <CuratedProjectCards />
        </section>
      </div>
    </main>
  );
}
