# Changelog

## 2026-12-23 — Posicionamento profissional e portfólio ampliado

- Home e página Sobre passam a comunicar o foco em desenvolvimento Full Stack e a trajetória factual em web, mobile e operações de TI.
- Metadados do site passam a descrever o portfólio profissional, em vez de um hub genérico.
- Catálogo estático ampliado de três para cinco repositórios públicos: Me Aprovaê, taskDesk, MonsYs, AcolheMente e Pagino.
- Cada projeto mantém estágio e limitações explícitos; nenhum é apresentado como produto concluído.
- Testes garantem a seleção, unicidade de slugs e segurança dos links públicos.
- Alterações propostas em branch/PR; sem merge, deploy manual, banco ou configuração externa.

## 2026-12-04 — Curadoria profissional baseada em evidências

- Perfil prioriza desenvolvimento Full Stack e contextualiza a experiência anterior em web/mobile e a atuação em NOC.
- Adicionadas referências diretas a implementação e testes de cinco projetos públicos, com estados e limites separados.
- Apresentação de Peregrino atualizada sem fixar o perfil à narrativa de uma versão anterior; código privado preservado.
- Ideia futura THIAGO AI permanece identificada e recolhível; documentação técnica existente preservada.
- Nenhum código da aplicação, banco, autenticação ou configuração de produção foi alterado.

## 2026-11-29 — Projetos navegáveis sem banco editorial

- Home e /projects usam uma única seleção factual de três repositórios públicos existentes.
- /projects exibe cartões navegáveis e páginas de detalhes próprias mesmo quando o banco editorial está sem configuração.
- Conteúdo publicado no banco continua prioritário; a seleção estática evita duplicações por slug.
- Indisponibilidade do provedor permanece explícita; nenhum dado TEST ONLY ou projeto fictício é publicado.
- Testes de dados, URLs seguras, listagem/detalhes via HTTP e 404s incluídos; sem novas dependências.

## 2026-11-15 — Início da migração Neon

- Projeto Neon dedicado criado em São Paulo; documentação do inventário e critérios de migração em `docs/NEON_MIGRATION.md`.
- Leitor Supabase preservado até que o substituto PostgreSQL passe pelos testes e seja configurado por ambiente; nenhuma alteração de produção.

## 2026-11-13 — Controle de segurança das dependências

- CI passa a executar `npm audit --omit=dev --audit-level=high` após instalação limpa, bloqueando avisos altos e críticos em dependências de produção.
- Avisos moderados e dependências de desenvolvimento exigem triagem separada; este gate não equivale a auditoria completa nem corrige pacotes automaticamente.
- O resultado efetivo depende da execução do novo workflow na PR.

## 2026-11-13 — Projetos selecionados na Home

- Home apresenta três repositórios públicos já documentados no README, com tecnologia e estado de evolução explícitos.
- Links externos acessíveis direcionam ao código-fonte, sem depender de Supabase hospedado.
- O conteúdo editorial persistido permanece independente e não foi simulado.

## 2026-11-13 — Apresentação profissional pública

- Página Sobre ampliada com introdução profissional baseada em informações já documentadas, sem métricas ou experiências inventadas.
- Adicionadas áreas de interesse, links de navegação interna e canais profissionais públicos.
- Mantida a distinção entre projetos em evolução e produtos finalizados; não há publicação editorial fictícia.
- CI Quality e status Vercel da PR #10 aprovados; PR #10 integrada à main no commit 0988ffa.

Mudanças significativas do projeto, em ordem cronológica reversa.
