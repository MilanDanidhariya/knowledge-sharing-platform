import { useState } from 'react';
import { apiFetch } from '../lib/api';

export default function CommentForm({ articleId, onAdded }) {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await apiFetch('/comments', { method: 'POST', body: { content, articleId } });
      setContent('');
      onAdded?.();
    } catch (e) {
      alert('Failed to add comment');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-3">
      <div className="mb-2">
        <textarea className="form-control" value={content} onChange={(e) => setContent(e.target.value)} required rows={3} placeholder="Add a comment..." />
      </div>
      <button disabled={loading} className="btn btn-primary">{loading ? 'Posting...' : 'Post Comment'}</button>
    </form>
  );
}


