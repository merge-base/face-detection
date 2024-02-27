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

const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(' ')[1];

    if (!token) {
       return  res.sendStatus(401);
        
    }
    
    const jwtSecretKey = process.env.JWT_SECRET_KEY;
    if (!jwtSecretKey) {
        logger.error("JWT secret key is not defined in .env file.");
        return res.sendStatus(500);

    }

    jwt.verify(token, jwtSecretKey, (err, user) => {
        if (err) {
            return res.sendStatus(403);
            
        }
    
        req.user = user as JwtPayload;
        next();
    });
    
};

module.exports = authenticateToken;
