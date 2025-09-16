import Article from '../models/Article.js';
import { generateSummary } from '../utils/gemini.js';

export async function createArticle(req, res) {
  try {
    const { title, content, tags } = req.body;
    const article = await Article.create({ title, content, tags: tags || [], createdBy: req.user.id });
    res.status(201).json(article);
  } catch (err) {
    res.status(500).json({ message: 'Create failed' });
  }
}

export async function listArticles(req, res) {
  try {
    const articles = await Article.find().sort({ createdAt: -1 }).populate('createdBy', 'name');
    res.json(articles);
  } catch (err) {
    res.status(500).json({ message: 'List failed' });
  }
}

export async function getArticle(req, res) {
  try {
    const article = await Article.findById(req.params.id).populate('createdBy', 'name');
    if (!article) return res.status(404).json({ message: 'Not found' });
    res.json(article);
  } catch (err) {
    res.status(500).json({ message: 'Get failed' });
  }
}

export async function updateArticle(req, res) {
  try {
    const { title, content, tags } = req.body;
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ message: 'Not found' });
    if (String(article.createdBy) !== String(req.user.id) && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    const originalContent = article.content;
    article.revisions.push({ title: article.title, content: article.content, tags: article.tags, updatedAt: new Date() });
    article.title = typeof title === 'string' ? title : article.title;
    article.content = typeof content === 'string' ? content : article.content;
    article.tags = Array.isArray(tags) ? tags : article.tags;
    // invalidate summary when content changes
    if (typeof content === 'string' && content !== originalContent) {
      article.summary = undefined;
    }
    await article.save();
    res.json(article);
  } catch (err) {
    res.status(500).json({ message: 'Update failed' });
  }
}

export async function deleteArticle(req, res) {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ message: 'Not found' });
    if (String(article.createdBy) !== String(req.user.id) && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    await article.deleteOne();
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Delete failed' });
  }
}

export async function summarizeArticle(req, res) {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ message: 'Not found' });
    if (article.summary) return res.json({ summary: article.summary, cached: true });
    const summary = await generateSummary(article.content);
    article.summary = summary;
    await article.save();
    res.json({ summary, cached: false });
  } catch (err) {
    res.status(500).json({ message: 'Summary failed' });
  }
}


