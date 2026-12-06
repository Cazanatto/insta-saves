# Insta Saves

Aplicação para salvar posts, vídeos e reels favoritos do Instagram. Construída com Express + TypeScript como Serverless Function para Vercel.

## Funcionalidades

- **Autenticação Google OAuth 2.0** — login social via Google
- **JWT stateless** — sessão em cookie httpOnly (ideal para serverless, sem banco de dados)
- **Página HTML dinâmica** — servida pela própria server function (sem SPA)
- **Tema dark minimalista**

## Fluxo de Autenticação

```
Browser                          Server (Vercel)
  │                                    │
  │  GET /                             │
  │──────────────────────────────────► │  Lê cookie JWT
  │◄────────────────────────────────── │  Se não logado → botão "Entrar com Google"
  │                                    │  Se logado → "Bem-vindo, {nome}!"
  │                                    │
  │  (clica "Entrar com Google")       │
  │  GET /api/auth/google              │
  │──────────────────────────────────► │  Redireciona para o Google
  │◄────────────────────────────────── │
  │                                    │
  │  (autoriza no Google)              │
  │  GET /api/auth/callback?code=...   │
  │──────────────────────────────────► │  Troca code por tokens
  │                                    │  Gera JWT e seta cookie httpOnly
  │◄────────────────────────────────── │  Redireciona para /
  │                                    │
  │  GET / (agora com cookie)          │
  │──────────────────────────────────► │  Lê cookie JWT
  │◄────────────────────────────────── │  "Bem-vindo, {nome}!" + stats
```

## Rotas

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/` | Página principal — HTML com login ou boas-vindas |
| GET | `/api/auth/google` | Redireciona para tela de login do Google |
| GET | `/api/auth/callback` | Callback OAuth — troca code por JWT e seta cookie |
| GET | `/api/auth/logout` | Limpa o cookie JWT e redireciona para `/` |

## Requisitos

- Node.js `>= 18`
- npm `>= 10`
- Vercel CLI (instalado como dev dependency)

## Instalação

```bash
npm install
```

## Configuração

### 1. Google Cloud Console

1. Acesse [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um projeto ou selecione um existente
3. Vá em **APIs & Services → Credentials**
4. Clique em **Create Credentials → OAuth 2.0 Client ID**
5. Em **Authorized redirect URIs**, adicione:
   - `http://localhost:3000/api/auth/callback` (desenvolvimento)
   - `https://seu-dominio.vercel.app/api/auth/callback` (produção)
6. Copie o **Client ID** e **Client Secret**

### 2. Variáveis de Ambiente

Copie o arquivo de exemplo e preencha com seus dados:

```bash
cp .env.example .env
```

Edite o `.env`:

```env
# Google OAuth
GOOGLE_CLIENT_ID=seu_client_id_aqui
GOOGLE_CLIENT_SECRET=seu_client_secret_aqui

# JWT — gere uma chave segura (veja dica abaixo)
JWT_SECRET=uma_chave_secreta_muito_forte_aqui

# URL base da aplicação
APP_URL=http://localhost:3000
```

> **Dica:** Para gerar uma chave JWT segura com caracteres especiais, use:
> ```bash
> node -e "const crypto=require('crypto');const c='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#\$%^&*()-_=+[]{}|;:,.<>?/~';const b=crypto.randomBytes(64);let r='';for(let i=0;i<64;i++){r+=c[b[i]%c.length]};console.log(r)"
> ```

### 3. Executar Localmente

```bash
npm run dev        # http://localhost:3000
npm run vercel:dev # vercel dev (local mode)
```

## Deploy

```bash
npm run deploy     # vercel --prod
```

No dashboard da Vercel, adicione as mesmas variáveis de ambiente em **Project Settings → Environment Variables**:

| Variável | Descrição |
|----------|-----------|
| `GOOGLE_CLIENT_ID` | Client ID do Google OAuth |
| `GOOGLE_CLIENT_SECRET` | Client Secret do Google OAuth |
| `JWT_SECRET` | Chave secreta para assinar os JWTs |
| `APP_URL` | URL do seu deploy (ex: `https://insta-saves.vercel.app`) |
| `NODE_ENV` | `production` |

## Type-checking

```bash
npm run typecheck  # tsc --noEmit
```

## Estrutura

```
api/
  index.ts      Express app com rotas e página HTML
  auth.ts       Lógica OAuth + JWT (getGoogleAuthURL, getTokensFromCode, getUserInfo, signJWT, verifyJWT)
.env.example    Template de variáveis de ambiente
.env            Variáveis de ambiente (ignorado pelo git)
tsconfig.json   Configuração TypeScript
package.json    Scripts e dependências
vercel.json     Rewrites para serverless
```