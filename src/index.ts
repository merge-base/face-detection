import express, { Express } from 'express';
import bodyParser from 'body-parser';
import { logger } from './config/logger.config';

const app: Express = express();

app.use(bodyParser.json());

app.listen(3000, () => logger.info("Server running on port 3000"));
