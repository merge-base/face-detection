import { Response, Request } from 'express';
import db from '../models/db';
import { logger } from '../config/logger.config';

const cv = require('opencv4nodejs');
const faceClassifier = new cv.CascadeClassifier(cv.HAAR_FRONTALFACE_DEFAULT);

interface MyRequest extends Request {
  user: any;
  file: any;
  params: any;
}
export const createFaceDetectionRequest = async (req: MyRequest, res: Response) => {
  if (!req.file) {
    res.status(400).send('No file uploaded.');
    return;
  }

  try {
    const userId: number | undefined = req.user.id;
    const imagePath: string = req.file.path;
    const image = await cv.imreadAsync(imagePath);
    const grayImage = await image.bgrToGrayAsync();

    const faces = await faceClassifier.detectMultiScaleAsync(grayImage);
    const numFaces = faces.objects.length;

    const insert = 'INSERT INTO face_detection_requests (status, result, user_id) VALUES (?, ?, ?)';
    db.run(insert, ['completed', numFaces, userId], function (err) {
      if (err) {
        logger.error('Error inserting into database', err.message);
        res.status(500).json({ error: 'Error inserting new request' });
        return;
      }
      res.json({ requestId: this.lastID, status: 'completed', facesDetected: numFaces });
    });
  } catch (error) {
    logger.error('Error processing image', error);
    res.status(500).send('Error processing image');
  }
};

export const getFaceDetectionRequests = (req: MyRequest, res: Response) => {
  const userId: number | undefined = req.user?.id;
  const query = 'SELECT * FROM face_detection_requests WHERE user_id = ?';

  db.all(query, [userId], (err, rows) => {
    if (err) {
      logger.error('Error reading from the database', err.message);
      res.status(500).json({ error: 'Error reading requests' });
      return;
    }
    res.json(rows);
  });
};

export const deleteFaceDetectionRequest = (req: MyRequest, res: Response): void => {
  const { id } = req.params;
  const userId: number | undefined = req.user.id;
  
  const deleteQuery = 'DELETE FROM face_detection_requests WHERE id = ? AND user_id = ?';

  db.run(deleteQuery, [req.params.id, userId], function (err) {
    if (err) {
      logger.error('Error deleting from database', err.message);
      res.status(500).json({ error: 'Error deleting request' });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ message: 'Request not found or user not authorized to delete this request' });
    } else {
      res.json({ message: `Request ${id} deleted` });
    }
  });
};

