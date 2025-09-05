import express from 'express';
import cors from 'cors';
import api from './routes/index.js';
import { errorHandler } from './middleware/error.js';

const app = express();
app.use(cors()); 
app.use(express.json());

app.get('/', (_req, res) => res.json({ ok: true }));
app.use(api);
app.use(errorHandler);

export default app;
