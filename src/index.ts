import express, { Express, Request, Response, NextFunction } from 'express';
import bodyParser from 'body-parser';
import authRoutes from './routes/authRoutes';
const faceDetectionRoutes = require('./routes/faceDetectionRoutes')
import { logger } from './config/logger.config';

require('dotenv').config();
const app: Express = express();

app.use(bodyParser.json());
app.use('/api/auth', authRoutes);
app.use('/api', faceDetectionRoutes);

app.listen(3000, () => logger.info("Server running on port 3000"));
