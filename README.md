# Node.js Serverless Function (Express + TypeScript)

Blank template of a Node.js application served by Express, written in TypeScript and ready to run as a Vercel Serverless Function or as a standalone HTTP server.

## Requirements

- Node.js `>= 18`
- npm `>= 10`
- Vercel CLI (installed as a dev dependency, no global install needed)

## Files

```
api/
  index.ts      Express app, exported for serverless and started when run directly
tsconfig.json   TypeScript configuration
package.json    scripts, dependencies and engine constraint
vercel.json     rewrites all routes to the api function
.gitignore
```

## Installation

```bash
npm install
```

## Running locally

```bash
npm run dev        # standalone server on http://localhost:3000
npm run vercel:dev # vercel dev (local mode) on http://localhost:3000
```

`PORT` overrides the standalone port:

```bash
$env:PORT=8080; npm run dev   # PowerShell
PORT=8080 npm run dev          # bash
```

## Available routes

| Method | Route          | Response                         |
| ------ | -------------- | -------------------------------- |
| GET    | `/`            | `200` service status message     |
| GET    | `/api/hello`   | `200` example function response  |
| *      | any other path | `404` `{ "error": "Not found" }` |

Example:

```bash
curl http://localhost:3000/api/hello
```

## Deployment

```bash
npm run deploy     # vercel --prod
```

`vercel.json` rewrites `/(.*)` to `/api`, so every request is handled by the function in `api/index.ts`.

## Type-checking

```bash
npm run typecheck  # tsc --noEmit
```

## Configuration

| Variable | Default | Description                        |
| -------- | ------- | ---------------------------------- |
| `PORT`   | `3000`  | Port used by the standalone server |

Environment variables can be stored in `.env` (ignored by git) and are read by the runtime.

## Adding a route

Edit `api/index.ts` and register the handler before the `404` middleware:

```ts
app.get('/api/example', (req: Request, res: Response) => {
  res.json({ ok: true });
});
```

The file is both the serverless entry point (`export default app`) and a runnable process (pass `serve` as argument), so no extra wiring is needed.