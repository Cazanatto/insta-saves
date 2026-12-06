import express, { Request, Response, NextFunction } from "express";
import {
  getGoogleAuthURL,
  getTokensFromCode,
  getUserInfo,
  signJWT,
  verifyJWT,
} from "./auth.js";

const app = express();

app.use(express.json());

// ─── Cookie parser manual (evita dependência extra) ───
function parseCookies(req: Request) {
  const cookie = req.headers.cookie;
  if (!cookie) return {};
  return Object.fromEntries(
    cookie.split(";").map((c) => {
      const [key, ...rest] = c.trim().split("=");
      return [key, rest.join("=")];
    }),
  );
}

// ─── Middleware: injeta req.user se JWT cookie for válido ───
function getUser(req: Request, _res: Response, next: NextFunction) {
  const cookies = parseCookies(req);
  const token = cookies["token"];
  if (token) {
    const payload = verifyJWT<{
      id: string;
      name: string;
      email: string;
      picture: string;
    }>(token);
    if (payload) {
      (req as any).user = payload;
    }
  }
  next();
}

app.use(getUser);

// ─── Página principal ───
app.get("/", (req: Request, res: Response) => {
  const user = (req as any).user;

  if (user) {
    res.send(`
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Insta Saves</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: #0a0a0b;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #e4e4e7;
          }
          .card {
            background: #141416;
            border-radius: 12px;
            padding: 40px;
            text-align: center;
            border: 1px solid #1f1f23;
            max-width: 360px;
            width: 90%;
          }
          .avatar {
            width: 64px;
            height: 64px;
            border-radius: 50%;
            margin-bottom: 20px;
          }
          h1 { font-size: 20px; font-weight: 600; color: #fafafa; margin-bottom: 4px; }
          .email { font-size: 13px; color: #71717a; margin-bottom: 28px; }
          .stats { display: flex; gap: 24px; justify-content: center; margin-bottom: 28px; }
          .stat { text-align: center; }
          .stat-value { font-size: 18px; font-weight: 700; color: #fafafa; }
          .stat-label { font-size: 11px; color: #52525b; margin-top: 2px; }
          .btn {
            display: inline-block;
            padding: 10px 20px;
            border-radius: 8px;
            text-decoration: none;
            font-weight: 500;
            font-size: 13px;
            transition: all 0.2s;
            border: 1px solid #27272a;
          }
          .btn-logout {
            background: transparent;
            color: #a1a1aa;
          }
          .btn-logout:hover { background: #1f1f23; color: #fafafa; }
        </style>
      </head>
      <body>
        <div class="card">
          <img class="avatar" src="${user.picture}" alt="Avatar" />
          <h1>${user.name}</h1>
          <p class="email">${user.email}</p>
          <a class="btn btn-logout" href="/api/auth/logout">Sair</a>
        </div>
      </body>
      </html>
    `);
  } else {
    res.send(`
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Insta Saves</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: #0a0a0b;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #e4e4e7;
          }
          .card {
            background: #141416;
            border-radius: 12px;
            padding: 40px;
            text-align: center;
            border: 1px solid #1f1f23;
            max-width: 360px;
            width: 90%;
          }
          .icon {
            width: 48px;
            height: 48px;
            margin: 0 auto 20px;
            color: #52525b;
          }
          h1 { font-size: 20px; font-weight: 600; color: #fafafa; margin-bottom: 6px; }
          p { font-size: 13px; color: #71717a; margin-bottom: 28px; }
          .btn-google {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            padding: 10px 24px;
            background: #fafafa;
            color: #0a0a0b;
            border: none;
            border-radius: 8px;
            text-decoration: none;
            font-weight: 500;
            font-size: 13px;
            transition: all 0.2s;
            width: 100%;
          }
          .btn-google:hover {
            background: #e4e4e7;
          }
        </style>
      </head>
      <body>
        <div class="card">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
          </svg>
          <h1>Insta Saves</h1>
          <p>Salve seus posts, vídeos e reels favoritos do Instagram</p>
          <a class="btn-google" href="/api/auth/google">
            <svg width="18" height="18" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
              <path fill="#FBBC05" d="M10.53 28.59A14.5 14.5 0 0 1 9.5 24c0-1.59.28-3.14.76-4.59l-7.98-6.19A23.99 23.99 0 0 0 0 24c0 3.77.87 7.35 2.56 10.56l7.97-5.97z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 5.97C6.51 42.62 14.62 48 24 48z"/>
            </svg>
            Entrar com Google
          </a>
        </div>
      </body>
      </html>
    `);
  }
});

// ─── Iniciar OAuth com Google ───
app.get("/api/auth/google", (_req: Request, res: Response) => {
  res.redirect(getGoogleAuthURL());
});

// ─── Callback do Google ───
app.get("/api/auth/callback", async (req: Request, res: Response) => {
  const { code } = req.query;

  if (typeof code !== "string") {
    res.status(400).send("Missing authorization code");
    return;
  }

  try {
    const tokens = await getTokensFromCode(code);
    const userInfo = await getUserInfo(tokens.access_token);

    const token = signJWT({
      id: userInfo.id,
      name: userInfo.name,
      email: userInfo.email,
      picture: userInfo.picture,
    });

    res
      .cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 dias
        path: "/",
      })
      .redirect("/");
  } catch (err) {
    console.error("Auth callback error:", err);
    res.status(500).send("Authentication failed");
  }
});

// ─── Logout ───
app.get("/api/auth/logout", (_req: Request, res: Response) => {
  res.clearCookie("token", { path: "/" }).redirect("/");
});

// ─── 404 ───
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: "Not found" });
});

const port = process.env.PORT || 3000;

if (process.argv[2] === "serve") {
  app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
  });
}

export default app;
