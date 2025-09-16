import { Router } from 'express';
import { authRequired } from '../middlewares/auth.js';
import { createComment, listComments, deleteComment } from '../controllers/commentController.js';

const router = Router();

router.get('/', listComments);
router.post('/', authRequired, createComment);
router.delete('/:id', authRequired, deleteComment);

export default router;


