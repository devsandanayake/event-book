import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import userRoutes from './routes/user.route.js';

const app: express.Application = express();

// Middleware
app.use(helmet());
app.use(morgan('combined'));
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);

app.get('/', (_req, res) => res.send('Hello, World!'));

export default app;