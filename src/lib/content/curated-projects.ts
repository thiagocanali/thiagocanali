// Public repositories explicitly selected in the site's existing README/Home.
// This curated presentation is not a replacement for published database entries.
export const curatedProjects = [
  {
    slug: "me-aprovae",
    title: "Me Aprovaê",
    description: "Plataforma de estudos para concursos públicos; núcleo de estudos em validação.",
    stack: "Nuxt · Vue · TypeScript · PostgreSQL",
    stage: "Em validação",
    href: "https://github.com/thiagocanali/MeAprovae",
  },
  {
    slug: "taskdesk",
    title: "taskDesk",
    description: "Organização de tarefas; ativação hospedada e integrações ainda pendentes.",
    stack: "Vue · TypeScript · Node.js · Prisma",
    stage: "Em desenvolvimento",
    href: "https://github.com/thiagocanali/taskDesk",
  },
  {
    slug: "acolhemente",
    title: "AcolheMente",
    description: "Projeto para presença profissional em Psicologia; administração em preparação.",
    stack: "Vue · TypeScript · Vite",
    stage: "Em desenvolvimento",
    href: "https://github.com/thiagocanali/AcolheMente",
  },
] as const;

export function getCuratedProject(slug: string) {
  return curatedProjects.find((project) => project.slug === slug);
}
