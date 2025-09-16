import Comment from '../models/Comment.js';

export async function createComment(req, res) {
  try {
    const { content, articleId } = req.body;
    const comment = await Comment.create({ content, articleId, createdBy: req.user.id });
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ message: 'Create failed' });
  }
}

export async function listComments(req, res) {
  try {
    const { articleId } = req.query;
    const filter = articleId ? { articleId } : {};
    const comments = await Comment.find(filter).sort({ createdAt: -1 }).populate('createdBy', 'name');
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: 'List failed' });
  }
}

export async function deleteComment(req, res) {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Not found' });
    if (String(comment.createdBy) !== String(req.user.id) && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    await comment.deleteOne();
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Delete failed' });
  }
}


