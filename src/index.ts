import express, { Express, Request, Response, NextFunction } from 'express';
import bodyParser from 'body-parser';
import authRoutes from './routes/authRoutes';
import { logger } from './config/logger.config';
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const swaggerDocument = YAML.load('/app/docs/swagger.yaml');
const faceDetectionRoutes = require('./routes/faceDetectionRoutes')

require('dotenv').config();
const app: Express = express();
app.get('/api/health-check', (req: Request, res: Response) => {
    res.send('I am alive');
});
app.use(bodyParser.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use('/api/auth', authRoutes);
app.use('/api', faceDetectionRoutes);

app.listen(3000, () => logger.info("Server running on port 3000"));
