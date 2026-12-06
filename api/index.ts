import express, { Request, Response } from 'express';

const app = express();

app.use(express.json());

app.get('/api/hello', (_req: Request, res: Response) => {
  res.json({ message: 'Hello from Express on Vercel!' });
});

app.get('/', (_req: Request, res: Response) => {
  res.json({ message: "insta-saves API is running" });
});

app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Not found' });
});

const port = process.env.PORT || 3000;

if (process.argv[2] === 'serve') {
  app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
  });
}

export default app;