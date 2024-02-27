import express from 'express';
const router = express.Router();

const { signup, login } = require('../controllers/authController');

router.post('/signup', signup);
router.post('/login', login);

export default router;
