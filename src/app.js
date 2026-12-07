import express from 'express';
import contactRoutes from './routes/contactRoutes.js';

const app = express();

app.use(express.json());
app.use('/contatos', contactRoutes);

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON' });
  }

  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

export default app;
