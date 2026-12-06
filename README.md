# Node.js Serverless Function (Express)

Blank template of a Node.js application served by Express, ready to run as a Vercel Serverless Function or as a standalone HTTP server.

## Requirements

- Node.js `>= 18` (developed on Node `23.x`)
- npm `>= 10`
- Vercel CLI (installed as a dev dependency, no global install needed)

## Files

```
api/
  index.js      Express app, exported for serverless and started when run directly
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
PORT=8080 npm run dev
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

`vercel.json` rewrites `/(.*)` to `/api`, so every request is handled by the function in `api/index.js`.

## Configuration

| Variable | Default | Description                        |
| -------- | ------- | ---------------------------------- |
| `PORT`   | `3000`  | Port used by the standalone server |

Environment variables can be stored in `.env` (ignored by git) and are read by the runtime.

## Adding a route

Edit `api/index.js` and register the handler before the `404` middleware:

```js
app.get('/api/example', (req, res) => {
  res.json({ ok: true });
});
```

The file is both the serverless entry point (`module.exports = app`) and a runnable process (`require.main === module`), so no extra wiring is needed.