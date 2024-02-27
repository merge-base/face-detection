import express, { Express } from 'express';
import bodyParser from 'body-parser';
import authRoutes from './routes/authRoutes';
import { logger } from './config/logger.config';

require('dotenv').config();

const app: Express = express();

app.use(bodyParser.json());
app.use('/api/auth', authRoutes);

app.listen(3000, () => logger.info("Server running on port 3000"));
