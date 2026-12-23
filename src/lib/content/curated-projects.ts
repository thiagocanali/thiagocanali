// Public repositories selected for the portfolio, with status grounded in their READMEs.
// This curated presentation is not a replacement for published database entries.
export const curatedProjects = [
  {
    slug: "me-aprovae",
    title: "Me Aprovaê",
    description: "Plataforma de estudos para concursos, com questões, revisão e acompanhamento de desempenho. Núcleo em validação e conteúdo em revisão.",
    stack: "Nuxt · Vue · TypeScript · PostgreSQL",
    stage: "Núcleo em validação",
    href: "https://github.com/thiagocanali/MeAprovae",
  },
  {
    slug: "taskdesk",
    title: "taskDesk",
    description: "Gestão de tarefas com histórico transacional e isolamento por usuário. A ativação hospedada e integrações de e-mail ainda estão pendentes.",
    stack: "Vue · TypeScript · Node.js · Express · Prisma · PostgreSQL",
    stage: "Em desenvolvimento",
    href: "https://github.com/thiagocanali/taskDesk",
  },
  {
    slug: "monsys",
    title: "MonsYs",
    description: "Console de monitoramento multiempresa com autorização por organização, incidentes e timeline. Homologação hospedada pendente.",
    stack: "React · TypeScript · Node.js · PostgreSQL",
    stage: "Em desenvolvimento",
    href: "https://github.com/thiagocanali/MonsYs",
  },
  {
    slug: "acolhemente",
    title: "AcolheMente",
    description: "Projeto para aproximar pessoas e profissionais de Psicologia, começando pela apresentação profissional. Administração em preparação.",
    stack: "Vue · TypeScript · Vite",
    stage: "Site institucional",
    href: "https://github.com/thiagocanali/AcolheMente",
  },
  {
    slug: "pagino",
    title: "Pagino",
    description: "Fundação de SaaS multiempresa para criação e administração de sites institucionais. Produto ainda em construção.",
    stack: "Nuxt · TypeScript · PostgreSQL · Drizzle · Better Auth",
    stage: "Fundação técnica",
    href: "https://github.com/thiagocanali/pagino",
  },
] as const;

export function getCuratedProject(slug: string) {
  return curatedProjects.find((project) => project.slug === slug);
}
