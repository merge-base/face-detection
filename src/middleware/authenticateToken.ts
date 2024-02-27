import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { logger } from '../config/logger.config';

// Load environment variables
dotenv.config();

interface JwtPayload {
    id: number;
}

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

const authenticateToken = (req: Request, res: Response, next: NextFunction): void => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(' ')[1];

    if (!token) {
        res.sendStatus(401);
        return;
    }
    
    const jwtSecretKey = process.env.JWT_SECRET_KEY;
    if (!jwtSecretKey) {
        logger.error("JWT secret key is not defined in .env file.");
        res.sendStatus(500);
        return;
    }

    jwt.verify(token, jwtSecretKey, (err, user) => {
        if (err) {
            res.sendStatus(403);
            return;
        }
    
        req.user = user as JwtPayload;
        next();
    });
    
};

export default authenticateToken;
