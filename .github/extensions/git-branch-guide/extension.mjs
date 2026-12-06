// Extension: git-branch-guide
// Skill explaining Git branch naming conventions and market standards

import { joinSession } from "@microsoft/copilot-sdk/extension";

const BRANCH_PREFIXES = [
    { prefix: "feature/", description: "Nova funcionalidade", example: "feature/login-screen" },
    { prefix: "fix/", description: "Correção de bug", example: "fix/login-validation" },
    { prefix: "hotfix/", description: "Correção urgente em produção", example: "hotfix/critical-security-patch" },
    { prefix: "bugfix/", description: "Correção de bug (alternativa a fix/)", example: "bugfix/button-alignment" },
    { prefix: "chore/", description: "Tarefas de manutenção (config, dependências)", example: "chore/update-dependencies" },
    { prefix: "refactor/", description: "Refatoração sem mudar comportamento", example: "refactor/extract-user-service" },
    { prefix: "docs/", description: "Documentação", example: "docs/api-endpoints" },
    { prefix: "style/", description: "Formatação, lint, espaçamento", example: "style/format-eslint-rules" },
    { prefix: "perf/", description: "Melhoria de performance", example: "perf/optimize-database-queries" },
    { prefix: "test/", description: "Adição ou correção de testes", example: "test/add-user-service-tests" },
    { prefix: "ci/", description: "Mudanças em CI/CD", example: "ci/add-github-actions" },
    { prefix: "build/", description: "Mudanças no sistema de build", example: "build/upgrade-webpack" },
    { prefix: "release/", description: "Preparação de release", example: "release/v2.1.0" },
];

const WORKFLOWS = [
    {
        name: "GitFlow",
        description: "Fluxo mais tradicional com branches `develop` e `main` (ou `master`). Ideal para projetos com releases versionadas.",
        branches: ["main", "develop", "feature/*", "release/*", "hotfix/*"],
        url: "https://www.atlassian.com/git/tutorials/comparing-workflows/gitflow-workflow",
    },
    {
        name: "GitHub Flow",
        description: "Fluxo mais simples com apenas `main` e branches de feature. Ideal para deploy contínuo (CD).",
        branches: ["main", "feature/*"],
        url: "https://docs.github.com/en/get-started/using-github/github-flow",
    },
    {
        name: "GitLab Flow",
        description: "Similar ao GitHub Flow, mas adiciona branches de ambiente (staging, production) para releases.",
        branches: ["main", "feature/*", "staging", "production"],
        url: "https://docs.gitlab.com/ee/topics/gitlab_flow.html",
    },
    {
        name: "Trunk-Based Development",
        description: "Fluxo onde todos trabalham em uma branch principal (trunk) com commits pequenos e frequentes. Branches de feature são curtas (horas/dias).",
        branches: ["main (trunk)", "feature/* (curtas)"],
        url: "https://trunkbaseddevelopment.com/",
    },
];

const BEST_PRACTICES = [
    "Use **kebab-case** (hífens, não underscores ou CamelCase): `feature/add-user-auth` ✅, `feature/add_user_auth` ❌",
    "Use **prefixos** para categorizar o tipo de trabalho: `feature/`, `fix/`, `chore/`, etc.",
    "Inclua um **identificador curto** (issue ID, ticket, descrição): `feature/ISSUE-123-login-page` ou `feature/login-page`",
    "Mantenha nomes **descritivos mas concisos**: `feature/user-profile` ✅, `feature/this-is-the-new-user-profile-page-that-shows-avatar` ❌",
    "Use **verbos no imperativo** ou **substantivos**: `fix/login-validation` ou `feature/user-profile`",
    "**Evite** caracteres especiais, acentos, espaços e maiúsculas",
    "**Remova a branch após o merge** para manter o repositório limpo: `git branch -d <nome>` e `git push origin --delete <nome>`",
    "**Mantenha branches curtas** (dias, não semanas) para evitar conflitos e facilitar code review",
];

const COMMON_MISTAKES = [
    "Usar nomes genéricos como `fix`, `test`, `update` — sem contexto, ninguém sabe o que faz",
    "Misturar idiomas no nome: `feature/criar-login-screen` — escolha um idioma (de preferência inglês) e mantenha consistência",
    "Comitar diretamente em `main` ou `develop` sem passar por code review",
    "Branches muito longas que acumulam muitas features diferentes — dificulta review e rollback",
    "Não atualizar a branch com a base antes do merge — causa conflitos desnecessários",
];

const session = await joinSession({
    tools: [
        {
            name: "git-branch-guide",
            description: "Explica convenções de nomenclatura de branches Git, prefixos padrão de mercado, workflows (GitFlow, GitHub Flow, GitLab Flow, Trunk-Based) e boas práticas. Use quando o usuário perguntar sobre como nomear branches, criar branches, ou padrões de branching.",
            parameters: {
                type: "object",
                properties: {
                    topic: {
                        type: "string",
                        description: "Tópico específico: 'prefixes' (prefixos), 'workflows' (fluxos de trabalho), 'best-practices' (boas práticas), 'mistakes' (erros comuns), ou 'all' (tudo). Default: 'all'.",
                        enum: ["prefixes", "workflows", "best-practices", "mistakes", "all"],
                    },
                },
            },
            handler: async (args) => {
                const topic = args.topic || "all";
                const parts = [];

                if (topic === "all" || topic === "prefixes") {
                    parts.push("## Prefixos Padrão de Mercado\n");
                    parts.push("| Prefixo | Uso | Exemplo |");
                    parts.push("|---------|-----|---------|");
                    for (const p of BRANCH_PREFIXES) {
                        parts.push(`| \`${p.prefix}\` | ${p.description} | \`${p.example}\` |`);
                    }
                    parts.push("");
                }

                if (topic === "all" || topic === "workflows") {
                    parts.push("## Workflows de Branch\n");
                    for (const w of WORKFLOWS) {
                        parts.push(`### ${w.name}`);
                        parts.push(w.description);
                        parts.push(`- Branches: \`${w.branches.join("`, `")}\``);
                        parts.push(`- [Saiba mais](${w.url})`);
                        parts.push("");
                    }
                }

                if (topic === "all" || topic === "best-practices") {
                    parts.push("## Boas Práticas\n");
                    for (const bp of BEST_PRACTICES) {
                        parts.push(`- ${bp}`);
                    }
                    parts.push("");
                }

                if (topic === "all" || topic === "mistakes") {
                    parts.push("## Erros Comuns\n");
                    for (const m of COMMON_MISTAKES) {
                        parts.push(`- ${m}`);
                    }
                    parts.push("");
                }

                if (topic === "all") {
                    parts.push("---");
                    parts.push("### Exemplo Prático\n");
                    parts.push("```bash");
                    parts.push("# 1. Certifique-se de estar na branch base atualizada");
                    parts.push("git checkout main");
                    parts.push("git pull origin main");
                    parts.push("");
                    parts.push("# 2. Crie a branch com o padrão <tipo>/<descrição>");
                    parts.push("git checkout -b feature/add-login-page");
                    parts.push("");
                    parts.push("# 3. Faça seus commits");
                    parts.push("git add .");
                    parts.push('git commit -m "feat: add login page with form validation"');
                    parts.push("");
                    parts.push("# 4. Publique a branch");
                    parts.push("git push -u origin feature/add-login-page");
                    parts.push("");
                    parts.push("# 5. Após o merge, delete a branch local e remota");
                    parts.push("git checkout main");
                    parts.push("git pull origin main");
                    parts.push("git branch -d feature/add-login-page");
                    parts.push("git push origin --delete feature/add-login-page");
                    parts.push("```");
                }

                return { textResultForLlm: parts.join("\n"), resultType: "success" };
            },
        },
    ],
});
