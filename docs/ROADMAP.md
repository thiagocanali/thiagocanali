# Roadmap

Status revisado em 2026-11-15. Fases incrementais.

| Fase | Prioridade | Dependências | Estado |
|---|---|---|---|
| 0. Fundação documental e inspeção do repo | P0 | Nenhuma | Concluída |
| 1. Stack, arquitetura e design tokens | P0 | Fase 0 | Concluída |
| 2. Base da aplicação e shell público responsivo | P1 | Fase 1 | Concluída |
| 3. Conteúdo público: Home, About, projetos, Lab, Journal e contato | P1 | Fase 2; conteúdo factual confirmado | **Em andamento** |
| 4. Persistência e publicação de conteúdo | P2 | Modelo de dados e integração aprovada | **Em andamento; Neon isolado provisionado** |
| 5. Autenticação e Control Center | P2 | Fase 4; estratégia de auth e políticas revisadas | Planejada |
| 6. Qualidade, segurança, SEO e lançamento | P1 contínua | Fases anteriores | **Em andamento** |

## Fase 2 — estado

### Concluído nesta branch
- [x] package manifest criado com versões fixadas.
- [x] Next.js/App Router/TypeScript configurados.
- [x] Tailwind CSS 4 configurado.
- [x] shadcn/ui preparado via `components.json`.
- [x] Lucide e Geist integrados.
- [x] Tokens visuais materializados.
- [x] Metadata base.
- [x] Home estrutural.
- [x] Rotas públicas estruturais: Projects, Lab, Journal, About e Contact.
- [x] Página 404.
- [x] ESLint e typecheck configurados.

### Ainda necessário para concluir a Fase 2
- [x] Gerar e versionar `package-lock.json`.
- [x] Executar `npm install`, `npm run typecheck`, `npm run lint` e `npm run build` em ambiente com acesso ao npm.
- [x] Confirmar Preview Vercel em estado READY.
- [x] Revisar visualmente desktop/mobile.
- [x] Ajustar acessibilidade/contraste após renderização real.
- [x] Registrar resultado final no changelog.

A Fase 2 não deve criar Supabase, Auth ou painel administrativo ainda.

## Fase 3 — próximo ciclo

- [x] Navegação global responsiva e estados vazios acessíveis.
- [x] Contato pelos canais já documentados.
- [x] Publicar apresentação profissional introdutória e seleção inicial de três repositórios públicos na Home, com estados explicitados.
- [ ] Revisar biografia e projetos em profundidade com evidências e mídia, sem dados inventados.
- [ ] Publicar conteúdo editorial após definir persistência e fluxo editorial.

Validação local: lint, typecheck, build e navegação em Chromium nas larguras 360, 768 e 1440 px. Registro detalhado em `docs/QUALITY.md`. A integração Vercel anterior está READY; o Preview desta entrega também foi confirmado READY no commit c4cb7dc (ver DEPLOYMENT.md).

## Fase 4 — persistência editorial

- [x] Schema comum para projetos, experimentos e artigos, com constraints e índice.
- [x] Migration e configuração local versionadas.
- [x] RLS de leitura pública e bloqueio de mutações de clientes testados em PostgreSQL 17.
- [x] Listagens e detalhes server-only, com estados vazio/indisponível e 404 para conteúdo privado.
- [x] Testes de consultas, banco e fluxo completo local; CI ampliado.
- [ ] Liberar capacidade Supabase: criação recusada por limite de dois projetos gratuitos ativos.
- [ ] Provisionar projeto dedicado, aplicar migration, executar advisors e gerar tipos hospedados.
- [ ] Configurar URL/publishable key por ambiente e validar Preview com Data API hospedada.
- [ ] Implementar autorização administrativa explícita antes de qualquer CRUD pelo site.

A base editorial foi entregue no PR #6, com origem no PR #5 (CI run 43066751242 aprovado). O PR #7 reúne essa entrega para main. Conteúdo factual continua pendente e não foi substituído por fixtures públicos.

## Fase 6 — preparo público

- [x] Metadados canônicos por página com domínio de produção verificado.
- [x] Open Graph, Twitter Card, imagem de compartilhamento e ícone.
- [x] Robots e sitemap das seis áreas públicas; Previews/desenvolvimento sem indexação.
- [x] Cabeçalhos HTTP para framing, MIME, referrer e permissões de dispositivos.
- [x] Carregamento nas listagens e recuperação de erros inesperados.
- [x] Teste HTTP do build no CI para metadados reais e preservação de 404.
- [ ] Confirmar conteúdo factual, ativar persistência hospedada e validar fluxo administrativo antes do lançamento completo.
- [ ] Monitoramento e auditoria completa de acessibilidade; CSP de scripts/estilos conforme evolução.

O PR #6 foi integrado na branch feat/public-experience-quality, não em main. Esta revisão inclui essa integração no PR direto para main; a persistência hospedada continua bloqueada por capacidade Supabase.

## Perfil GitHub — curadoria inicial

O README apresenta o perfil pessoal e uma seleção inicial de Me Aprovaê, taskDesk e AcolheMente, com base na documentação pública dos projetos. A documentação técnica do hub permanece em uma seção recolhível. Esta curadoria não publica conteúdo no banco do site nem encerra a confirmação editorial da Fase 3.

Próxima revisão: avaliar os destaques fixados do perfil e padronizar descrições dos projetos escolhidos. Arquivamento, renomeação e alteração de visibilidade de repositórios precisam de avaliação específica.

## Migração Neon — planejamento verificável (2026-11-15)

| Prioridade | Tarefa | Estado | Dependência | Evidência / próxima ação |
|---|---|---|---|---|
| P0 | Garantir CI de schema PostgreSQL 18 e segurança da role | Em andamento | PR #18 | CI `43750879194` passou em `46a41d4`; confirmar novamente no HEAD após novos testes |
| P0 | Preservar Supabase e produção durante transição | Validada | Nenhuma | Leitor original continua no Next.js; sem merge/deploy ou remoção de dados |
| P1 | Provisionar schema editorial no Neon isolado | Validada | Migration e CI | Projeto `shiny-term-36917717`; tabela e view vazias e sem leitura pública da base |
| P1 | Criar role login separada e testar conexão com privilégio mínimo | Pendente | Schema Neon | Criar credencial fora do Git, testar grants e confirmar isolamento hospedado |
| P1 | Implementar consultas PostgreSQL server-only e atualizar lockfile | Pendente | Role de leitura, dependências | Preservar contrato `ContentResult` e os filtros; testar CI |
| P1 | Validar páginas com dados de teste no Preview | Bloqueada | Leitor Neon e segredos Preview | Não usar `READY` como prova funcional; respeitar cota Vercel |
| P2 | Auditar dependências Supabase restantes e planejar cutover | Pendente | Paridade de integração | Remover cliente antigo apenas após testes e rollback documentado |
| P2 | Curadoria factual dos projetos e artigos | Pendente | Confirmação de conteúdo | Evitar conteúdo fictício publicado |

**Próximo ciclo:** confirmar CI do HEAD, implementar reader server-only e role de runtime em ambiente isolado; sem modificar configuração de produção.

## Catálogo público — incremento 2026-11-29

- [x] Repositórios públicos selecionados (Me Aprovaê, taskDesk, AcolheMente) agora possuem fonte estática compartilhada.
- [x] Projetos selecionados aparecem em `/projects` sem depender de configuração do banco.
- [x] Rotas `/projects/[slug]` desses três projetos apresentam informações verificáveis e link para o repositório, priorizando conteúdo editorial publicado quando existir.
- [x] Não duplicar cartões quando um slug já estiver publicado; preservar estados de falha do provedor.
- [ ] Validar execução completa do CI e o Preview desta PR antes de considerar o incremento validado.
- [ ] Prosseguir com driver Neon server-only, credenciais runtime de privilégio mínimo, testes de integração e migração sem afetar produção.
- [ ] Revisar curadoria e enriquecer projetos com fatos conferidos, screenshots autorizadas e descrições detalhadas.

## Curadoria profissional — 2026-12-04

- [x] Proposta documental de perfil com especialidade explícita, contexto profissional e links para código/testes existentes.
- [x] Separação entre implementação integrada, PR, demonstração e recursos futuros.
- [ ] Revisar e integrar a PR documental antes de considerar o novo README publicado na main.
- [ ] Concluir demonstração autenticada verificável dos projetos destacados e ampliar estudos de caso com resultados observados.

Esta curadoria não altera o catálogo da aplicação, não publica conteúdo no banco e não conclui as fases de homologação.

## Atualização de estado — 2026-12-23

Esta atualização prevalece sobre linhas de status anteriores quando houver divergência:

- Fase 3 — conteúdo público: a apresentação profissional e a curadoria estática foram ampliadas na PR #24; conteúdo editorial persistido, revisão factual aprofundada e mídia autorizada continuam pendentes.
- Fase 4 — persistência: schema Neon isolado hospedado e migrations versionadas existem, mas a aplicação continua usando Supabase Data API. Não marcar migração como concluída.
- Fase 5 — autenticação/Control Center: permanece planejada; não há login editorial nem painel administrativo operacional.
- Fase 6 — qualidade: Quality CI da PR #24 passou integralmente no run 51362343889; deployment Vercel do HEAD está READY. Isso não substitui revisão visual/funcional no navegador nem prova integração Neon hospedada.

### Próximas tarefas técnicas

1. Implementar leitor Neon server-only com consultas parametrizadas, timeout, validação de retorno e contrato ContentResult preservado.
2. Provisionar login de runtime com privilégio mínimo fora do Git; a role hospedada atual é NOLOGIN.
3. Adicionar testes de integração reais no Preview, sem inserir fixtures no banco de produção.
4. Manter Supabase até paridade comprovada, rollback documentado e aceite explícito para cutover.
5. Só então remover dependência e configuração Supabase, se nenhuma outra referência exigir sua permanência.

Nenhuma dessas tarefas foi executada nesta atualização documental.
