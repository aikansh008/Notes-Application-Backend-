import { config } from './config/env.js';
import app from './app.js';

app.listen(config.port, () => {
  console.log(`API listening on http://localhost:${config.port}`);
});
