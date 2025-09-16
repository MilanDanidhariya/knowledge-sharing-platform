import { Router } from 'express';
import { authRequired } from '../middlewares/auth.js';
import { createArticle, listArticles, getArticle, updateArticle, deleteArticle, summarizeArticle } from '../controllers/articleController.js';

const router = Router();

router.get('/', listArticles);
router.get('/:id', getArticle);
router.post('/', authRequired, createArticle);
router.put('/:id', authRequired, updateArticle);
router.delete('/:id', authRequired, deleteArticle);
router.post('/:id/summary', authRequired, summarizeArticle);

export default router;


