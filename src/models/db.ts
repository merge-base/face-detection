import sqlite3 from 'sqlite3';
import {logger} from '../config/logger.config';

const sqlite = sqlite3.verbose();

// Connect to the SQLite database
const db = new sqlite.Database('./face_detection.db', (err: Error | null) => {
  if (err) {
    logger.error('Error opening database', err.message);
  } else {
    logger.info('Connected to the SQLite database.');
    
    db.run(`CREATE TABLE IF NOT EXISTS face_detection_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      status TEXT NOT NULL,
      user_id INTEGER,
      result INTEGER
    )`, (err: Error | null) => {
      if (err) {
        logger.error('Error creating face_detection_requests table', err.message);
      } else {
        logger.info('Successfully created/verified face_detection_requests table');
      }
    });

    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      token TEXT
    )`, (err: Error | null) => {
      if (err) {
        logger.error('Error creating users table', err.message);
      } else {
        logger.info('Successfully created/verified users table');
      }
    });
  }
});

export default db;
