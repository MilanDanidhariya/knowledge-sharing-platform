import { useState, useEffect } from 'react';
import { apiFetch } from '../../lib/api';

export default function NewArticle() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [me, setMe] = useState(null);

  useEffect(() => {
    apiFetch('/auth/me').then(setMe).catch(() => (location.href = '/login'));
  }, []);

  async function submit(e) {
    e.preventDefault();
    try {
      const body = { title, content, tags: tags.split(',').map((t) => t.trim()).filter(Boolean) };
      const article = await apiFetch('/articles', { method: 'POST', body });
      location.href = `/articles/${article._id}`;
    } catch {
      alert('Create failed');
    }
  }

  if (!me) return null;

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <h2>New Article</h2>
        <form onSubmit={submit}>
          <div className="mb-3">
            <label className="form-label">Title</label>
            <input className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Content</label>
            <textarea className="form-control" rows={10} value={content} onChange={(e) => setContent(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Tags (comma separated)</label>
            <input className="form-control" value={tags} onChange={(e) => setTags(e.target.value)} />
          </div>
          <button className="btn btn-primary">Create</button>
        </form>
      </div>
    </div>
  );
}


