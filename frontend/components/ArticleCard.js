import Link from 'next/link';
import { formatDateUTC } from '../lib/date';

export default function ArticleCard({ article }) {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5 className="card-title">
          <Link href={`/articles/${article._id}`}>{article.title}</Link>
        </h5>
        <p className="card-text text-muted">By {article.createdBy?.name || 'Unknown'} • {formatDateUTC(article.createdAt)} UTC</p>
        {article.tags?.length ? (
          <div>
            {article.tags.map((t) => (
              <span key={t} className="badge text-bg-secondary me-1">{t}</span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}


