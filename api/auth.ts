import jwt from 'jsonwebtoken';

const {
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  JWT_SECRET,
  APP_URL = 'http://localhost:3000',
} = process.env;

export function getGoogleAuthURL(): string {
  const rootUrl = 'https://accounts.google.com/o/oauth2/v2/auth';
  const options = new URLSearchParams({
    redirect_uri: `${APP_URL}/api/auth/callback`,
    client_id: GOOGLE_CLIENT_ID!,
    access_type: 'offline',
    response_type: 'code',
    prompt: 'consent',
    scope: [
      'https://www.googleapis.com/auth/userinfo.profile',
      'https://www.googleapis.com/auth/userinfo.email',
    ].join(' '),
  });
  return `${rootUrl}?${options.toString()}`;
}

export async function getTokensFromCode(code: string) {
  const url = 'https://oauth2.googleapis.com/token';
  const values = {
    code,
    client_id: GOOGLE_CLIENT_ID!,
    client_secret: GOOGLE_CLIENT_SECRET!,
    redirect_uri: `${APP_URL}/api/auth/callback`,
    grant_type: 'authorization_code',
  };

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  });

  if (!res.ok) {
    const errorBody = await res.text();
    throw new Error(`Google token exchange failed: ${res.status} ${errorBody}`);
  }

  return res.json() as Promise<{
    access_token: string;
    id_token: string;
    expires_in: number;
    token_type: string;
  }>;
}

export async function getUserInfo(accessToken: string) {
  const res = await fetch(
    `https://www.googleapis.com/oauth2/v2/userinfo?access_token=${accessToken}`
  );

  if (!res.ok) {
    throw new Error(`Google userinfo failed: ${res.status}`);
  }

  return res.json() as Promise<{
    id: string;
    email: string;
    verified_email: boolean;
    name: string;
    given_name: string;
    family_name: string;
    picture: string;
  }>;
}

export function signJWT(payload: Record<string, unknown>): string {
  return jwt.sign(payload, JWT_SECRET!, { expiresIn: '7d' });
}

export function verifyJWT<T>(token: string): T | null {
  try {
    return jwt.verify(token, JWT_SECRET!) as T;
  } catch {
    return null;
  }
}