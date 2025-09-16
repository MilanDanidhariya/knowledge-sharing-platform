import { useEffect, useState } from 'react';
import { apiFetch, getCookieFromReq } from '../../../lib/api';

export default function EditArticle({ initial }) {
  const [title, setTitle] = useState(initial.title);
  const [content, setContent] = useState(initial.content);
  const [tags, setTags] = useState((initial.tags || []).join(', '));

  useEffect(() => {
    apiFetch('/auth/me').catch(() => (location.href = '/login'));
  }, []);

  async function submit(e) {
    e.preventDefault();
    try {
      const body = { title, content, tags: tags.split(',').map((t) => t.trim()).filter(Boolean) };
      const a = await apiFetch(`/articles/${initial._id}`, { method: 'PUT', body });
      location.href = `/articles/${a._id}`;
    } catch {
      alert('Update failed');
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <h2>Edit Article</h2>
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
          <button className="btn btn-primary">Save</button>
        </form>
      </div>
    </div>
  );
}

export async function getServerSideProps({ params, req }) {
  try {
    const cookie = getCookieFromReq(req);
    const initial = await apiFetch(`/articles/${params.id}`, { cookie });
    return { props: { initial } };
  } catch (e) {
    return { notFound: true };
  }
}


