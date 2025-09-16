import { formatDateUTC } from '../lib/date';

export default function CommentList({ comments }) {
  if (!comments?.length) return <p className="text-muted">No comments yet.</p>;
  return (
    <ul className="list-group">
      {comments.map((c) => (
        <li key={c._id} className="list-group-item">
          <div className="d-flex justify-content-between">
            <div>
              <strong>{c.createdBy?.name || 'User'}</strong>
              <div>{c.content}</div>
            </div>
            <small className="text-muted">{formatDateUTC(c.createdAt)} UTC</small>
          </div>
        </li>
      ))}
    </ul>
  );
}


