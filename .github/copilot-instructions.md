# Instruções do Repositório — insta-saves

## Padrão de Commits (Conventional Commits)

Use o formato **Conventional Commits** para todas as mensagens de commit:

```
<tipo>(<escopo opcional>): <descrição>

<corpo opcional>
<rodapé opcional>
```

### Tipos permitidos

| Tipo       | Uso                                              |
|------------|--------------------------------------------------|
| `feat`     | Nova funcionalidade                              |
| `fix`      | Correção de bug                                  |
| `chore`    | Tarefas de manutenção (config, dependências etc) |
| `docs`     | Documentação                                     |
| `refactor` | Refatoração de código (sem mudar comportamento)  |
| `test`     | Adição ou correção de testes                     |
| `style`    | Formatação, espaçamento, lint (sem mudar lógica) |
| `perf`     | Melhoria de performance                          |
| `ci`       | Mudanças em CI/CD                                |
| `build`    | Mudanças no sistema de build                     |

### Exemplos

```
feat: adicionar cálculo de juros compostos
fix(auth): corrigir validação de token expirado
chore: atualizar dependências do projeto
docs: adicionar instruções de setup no README
refactor: extrair lógica de cálculo para serviço separado
```

## Regra de Commit — Apenas Alterações da Sessão Atual

**Importante:** Ao realizar um commit, você **deve comitar exclusivamente as alterações feitas na sessão atual do agente**.

Se houver arquivos com alterações em outros pontos do repositório (fora do escopo da sessão), você deve:

1. **Comitar apenas a parte referente à sessão atual** — use `git add -p` (patch mode) para selecionar apenas os trechos/hunks relevantes, ou adicione arquivos específicos com `git add <arquivo>`.
2. **Não incluir alterações não relacionadas** — alterações em outros arquivos ou trechos que não fazem parte do objetivo da sessão não devem ser commitadas.
3. **Se houver alterações indesejadas não rastreadas**, use `git checkout -- <arquivo>` ou `git restore <arquivo>` para descartá-las antes do commit.

### Fluxo recomendado

1. Verifique o estado atual: `git status`
2. Revise as diferenças: `git diff`
3. Adicione apenas os arquivos da sessão: `git add <arquivos-da-sessao>`
4. Commit: `git commit -m "<tipo>: <descrição>"`
5. Se houver hunks mistos em um mesmo arquivo, use `git add -p <arquivo>` para selecionar apenas os trechos relevantes

## Perguntar ao Usuário Quando Não Entender a Alteração

**Importante:** Ao gerar a mensagem de commit, se o agente **não conseguir entender claramente o propósito ou a motivação de uma alteração** (ex: mudança em lógica de negócio, regra específica, ajuste solicitado externamente), ele **deve perguntar ao usuário** qual o motivo daquela alteração antes de finalizar o commit.

- Use uma pergunta direta e objetiva para o usuário explicar o motivo.
- Inclua a explicação fornecida pelo usuário no **corpo da mensagem de commit** (após a linha de título), para que o histórico fique documentado com contexto.
- Se o usuário não responder ou disser que não é necessário, omita o corpo e faça apenas o título.

### Exemplo

```
Usuário fez uma alteração em src/calculadora.ts que modifica a fórmula de juros.

Agente não entende o motivo → pergunta ao usuário.
Usuário responde: "O banco central alterou a taxa Selic para 13.75%"

Commit gerado:
──────────────────────────────────────────────
fix: atualizar cálculo de juros para Selic 13.75%

O banco central alterou a taxa Selic para 13.75%, exigindo
atualização na fórmula de cálculo dos juros compostos.
──────────────────────────────────────────────
```