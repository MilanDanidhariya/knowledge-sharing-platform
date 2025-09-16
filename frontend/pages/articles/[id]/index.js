import Link from 'next/link';
import { useEffect, useState } from 'react';
import { apiFetch, getCookieFromReq } from '../../../lib/api';
import CommentList from '../../../components/CommentList';
import CommentForm from '../../../components/CommentForm';
import { formatDateUTC } from '../../../lib/date';

export default function ArticleDetail({ article }) {
  const [comments, setComments] = useState([]);
  const [summary, setSummary] = useState(article.summary || '');

  async function loadComments() {
    const data = await apiFetch(`/comments?articleId=${article._id}`);
    setComments(data);
  }

  useEffect(() => {
    loadComments();
  }, []);

  async function summarize() {
    try {
      const res = await apiFetch(`/articles/${article._id}/summary`, { method: 'POST' });
      setSummary(res.summary);
    } catch {
      alert('Summary failed');
    }
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center">
        <h2>{article.title}</h2>
        <Link className="btn btn-outline-secondary" href={`/articles/${article._id}/edit`}>Edit</Link>
      </div>
      <p className="text-muted">By {article.createdBy?.name || 'Unknown'} • {formatDateUTC(article.createdAt)} UTC</p>
      <div className="mb-3">
        {article.tags?.map((t) => <span key={t} className="badge text-bg-secondary me-1">{t}</span>)}
      </div>
      <pre className="p-3 bg-light" style={{ whiteSpace: 'pre-wrap' }}>{article.content}</pre>

      <div className="my-3">
        <button className="btn btn-info" onClick={summarize}>Summarize with AI</button>
        {summary ? (
          <div className="alert alert-secondary mt-2"><div dangerouslySetInnerHTML={{ __html: summary.replace(/\n/g, '<br/>') }} /></div>
        ) : null}
      </div>

      <h4>Comments</h4>
      <CommentForm articleId={article._id} onAdded={loadComments} />
      <div className="mt-3">
        <CommentList comments={comments} />
      </div>
    </div>
  );
}

export async function getServerSideProps({ params, req, res }) {
  try {
    const cookie = getCookieFromReq(req);
    const article = await apiFetch(`/articles/${params.id}`, { cookie });
    return { props: { article } };
  } catch (e) {
    return { notFound: true };
  }
}


