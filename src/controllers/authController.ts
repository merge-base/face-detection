import { Request, Response } from 'express';
import db from '../models/db';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { logger } from '../config/logger.config';

const saltRounds = 10;

interface User {
    id: number;
    username: string;
    password: string;
  }

export const signup = (req: Request, res: Response) => {
    const { username, password } = req.body;
    logger.info(`Attempting to create user: ${username}`);
    bcrypt.hash(password, saltRounds, (err, hash) => {
      if (err) {
        logger.error(`Error hashing password for user ${username}: ${err.message}`);
        return res.status(500).json({ error: 'Error hashing password' });
      }
      const insert = 'INSERT INTO users (username, password) VALUES (?,?)';
      db.run(insert, [username, hash], (err: Error | null) => {
        if (err) {
          logger.error(`Error registering new user ${username}: ${err.message}`);
          return res.status(500).json({ error: 'Error registering new user' });
        }
        logger.info(`User created successfully: ${username}`);
        res.json({ message: 'User created successfully' });
      });
    });
};

export const login = (req: Request, res: Response) => {
    const { username, password } = req.body;
    logger.info(`Login attempt for user: ${username}`);
    const query = 'SELECT * FROM users WHERE username = ?';
    db.get(query, [username], (err: Error | null, user: User) => {
      if (err || !user) {
        logger.error(`Login failed for user ${username}: Invalid username or password`);
        return res.status(401).json({ error: 'Invalid username or password' });
      }
      bcrypt.compare(password, user.password, (err, result) => {
        if (result) {
            logger.info(`User authenticated successfully: ${username}`);
            const jwtSecretKey = process.env.JWT_SECRET_KEY;
            if (!jwtSecretKey) {
              logger.error('JWT secret key is not defined in .env file.');
              return res.sendStatus(500);
            }
          const token = jwt.sign({ id: user.id }, jwtSecretKey, { expiresIn: '1h' });
          res.json({ token });
        } else {
          logger.error(`Invalid login attempt for user ${username}`);
          res.status(401).json({ error: 'Invalid username or password' });
        }
      });
    });
};

