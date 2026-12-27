import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/about",
  "Sobre",
  "Trajetória profissional de Thiago Canali em desenvolvimento Full Stack, aplicações web e mobile e operações de TI.",
);

const focusAreas = [
  {
    title: "Desenvolvimento web",
    description: "Experiência com Angular e Node.js; nos projetos atuais, foco em Vue, TypeScript, APIs e PostgreSQL.",
  },
  {
    title: "Desenvolvimento mobile",
    description: "Experiência com Flutter e tecnologias híbridas, conectando interfaces, serviços e dados.",
  },
  {
    title: "Engenharia e operação",
    description: "Atuação em NOC 24x7 e interesse em observabilidade, confiabilidade e na conexão entre desenvolvimento e infraestrutura.",
  },
] as const;

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1} className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-10">
      <p className="font-mono text-sm text-accent">/about</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">Sobre</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <section aria-labelledby="intro-heading" className="max-w-2xl">
          <h2 id="intro-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Construir software e entender o sistema por inteiro.
          </h2>
          <p className="mt-5 leading-8 text-text-muted">
            Sou Thiago Canali, formado em Análise e Desenvolvimento de Sistemas.
            Minha trajetória profissional combina desenvolvimento de aplicações web
            com Angular e Node.js, desenvolvimento mobile com Flutter e experiência
            em operações de TI em ambiente NOC 24x7.
          </p>
          <p className="mt-4 leading-8 text-text-muted">
            Essa combinação influencia a forma como desenvolvo: além da interface,
            procuro entender APIs, dados, permissões, observabilidade e o comportamento
            da aplicação quando algo falha. Nos projetos próprios, trabalho principalmente
            com Vue, TypeScript, Node.js e PostgreSQL.
          </p>
          <p className="mt-4 leading-8 text-text-muted">
            Uso ferramentas de IA como apoio à implementação, depuração e documentação,
            mantendo revisão técnica e validação como parte do processo. Os projetos
            apresentados aqui identificam o que está implementado e o que ainda depende
            de homologação ou ativação hospedada.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-accent bg-accent px-4 py-2 text-sm font-semibold text-background hover:opacity-90">
              Explorar projetos <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
            <Link href="/contact" className="inline-flex min-h-11 items-center rounded-md border border-border px-4 py-2 text-sm font-medium hover:border-accent">
              Entrar em contato
            </Link>
          </div>
        </section>
        <section aria-labelledby="focus-heading" className="rounded-lg border border-border bg-surface p-6 sm:p-8">
          <h2 id="focus-heading" className="text-xl font-semibold">Experiência e foco técnico</h2>
          <ul className="mt-5 space-y-5">
            {focusAreas.map((area) => (
              <li key={area.title}>
                <h3 className="font-medium text-text">{area.title}</h3>
                <p className="mt-1 text-sm leading-6 text-text-muted">{area.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <section aria-labelledby="links-heading" className="mt-12 border-t border-border pt-8">
        <h2 id="links-heading" className="text-xl font-semibold">Outros canais</h2>
        <div className="mt-4 flex flex-wrap gap-5">
          <a href="https://github.com/thiagocanali" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-accent underline underline-offset-4">
            GitHub <ArrowUpRight aria-hidden="true" className="size-4" /> <span className="sr-only">(abre em nova aba)</span>
          </a>
          <a href="https://www.linkedin.com/in/thiagocanali" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-accent underline underline-offset-4">
            LinkedIn <ArrowUpRight aria-hidden="true" className="size-4" /> <span className="sr-only">(abre em nova aba)</span>
          </a>
        </div>
      </section>
    </main>
  );
}
