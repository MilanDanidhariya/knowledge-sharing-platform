import Link from 'next/link';
import { useEffect, useState } from 'react';
import { apiFetch } from '../lib/api';

export default function Header() {
  const [me, setMe] = useState(null);
  useEffect(() => {
    apiFetch('/auth/me').then(setMe).catch(() => setMe(null));
  }, []);

  async function handleLogout() {
    try {
      await apiFetch('/auth/logout', { method: 'POST' });
      location.href = '/login';
    } catch {}
  }

  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" href="/articles">Knowledge</Link>
        <div className="navbar-nav ms-auto">
          {me ? (
            <>
              <span className="navbar-text me-3">Hello, {me.name}</span>
              <Link className="nav-link" href="/articles/new">New Article</Link>
              <button className="btn btn-outline-light ms-2" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link className="nav-link" href="/login">Login</Link>
              <Link className="nav-link" href="/signup">Signup</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}


