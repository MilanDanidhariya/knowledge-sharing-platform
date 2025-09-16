import ArticleCard from '../../components/ArticleCard';
import { apiFetch, getCookieFromReq } from '../../lib/api';

export default function ArticlesPage({ articles }) {
  return (
    <div>
      <h2>Articles</h2>
      <div className="mt-3">
        {articles.map((a) => (<ArticleCard key={a._id} article={a} />))}
      </div>
    </div>
  );
}

export async function getServerSideProps({ req }) {
  try {
    const cookie = getCookieFromReq(req);
    const articles = await apiFetch('/articles', { cookie });
    return { props: { articles } };
  } catch {
    return { props: { articles: [] } };
  }
}


