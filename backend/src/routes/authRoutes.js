import { Router } from 'express';
import { signup, login, me, logout } from '../controllers/authController.js';
import { authRequired } from '../middlewares/auth.js';

const router = Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/me', authRequired, me);
router.post('/logout', authRequired, logout);

export default router;


