const multer = require('multer');
const upload = multer({ dest: 'uploads/' });
const express = require('express');
const authenticateToken = require('../middleware/authenticateToken');
const router = express.Router();
const faceControllers = require('../controllers/faceDetectionController')

router.get('/face-detection', authenticateToken, faceControllers.getFaceDetectionRequests);
router.post('/face-detection', upload.single('picture'),authenticateToken, faceControllers.createFaceDetectionRequest);
router.delete('/face-detection/:id',authenticateToken, faceControllers.deleteFaceDetectionRequest);

module.exports = router
