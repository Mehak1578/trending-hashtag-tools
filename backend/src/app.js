import express from 'express';
import cors from 'cors';

import bannedRouter from './routes/banned.js';
import storyRouter from './routes/story.js';

const app = express();

// Allow requests from the frontend dev server (any localhost port in dev)
app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ status: 'ok', message: 'Trending Hashtag Tools API' });
});

app.use('/api/banned', bannedRouter);
app.use('/api/story', storyRouter);

export default app;
