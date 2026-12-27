import { useEffect, useState } from 'react';
import { api } from './api';
import Auth from './Auth';
import CreatePost from './CreatePost';
import PostCard from './PostCard';

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'));
  const [posts, setPosts] = useState([]);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const load = async before => {
    setLoading(true); setError('');
    try {
      const data = await api(`/posts${before ? `?before=${before}` : ''}`);
      setPosts(old => before ? [...old, ...data.posts] : data.posts);
      setHasMore(data.hasMore);
    } catch (err) { setError(err.message); }
    setLoading(false);
  };
  useEffect(() => { if (user) load(); }, [user]);

  const login = u => { localStorage.setItem('user', JSON.stringify(u)); setUser(u); };
  const logout = () => { localStorage.removeItem('user'); setUser(null); setPosts([]); };

  if (!user) return <Auth onLogin={login} />;
  return (
    <>
      <header><h1>Social</h1><button onClick={logout}>Log out @{user.username}</button></header>
      <main>
        <CreatePost onCreated={p => setPosts(old => [p, ...old])} />
        {posts.map(p => <PostCard key={p._id} post={p} me={user.username}
          onChange={next => setPosts(old => old.map(x => x._id === next._id ? next : x))} />)}
        {loading && <p className="status">Loading posts…</p>}
        {error && <p className="status error">{error} <button className="link" onClick={() => load()}>Retry</button></p>}
        {!loading && !error && !posts.length && <p className="status">No posts yet. Write the first one.</p>}
        {hasMore && !loading && <button className="primary" onClick={() => load(posts.at(-1)._id)}>Load more</button>}
      </main>
    </>
  );
}
