import { useState } from 'react';
import { api } from './api';

export default function PostCard({ post, me, onChange }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [liking, setLiking] = useState(false);
  const liked = post.likes.includes(me);

  // Optimistic update: the UI changes first, then syncs with the server
  const like = async () => {
    setLiking(true); setError('');
    onChange({ ...post, likes: liked ? post.likes.filter(u => u !== me) : [...post.likes, me] });
    try { onChange(await api(`/posts/${post._id}/like`, {})); }
    catch (err) { onChange(post); setError(err.message); }
    setLiking(false);
  };
  const comment = async e => {
    e.preventDefault();
    if (!text.trim()) return;
    try { onChange(await api(`/posts/${post._id}/comment`, { text })); setText(''); setError(''); }
    catch (err) { setError(err.message); }
  };

  return (
    <article className="card">
      <div className="row">
        <span className="avatar">{post.username[0].toUpperCase()}</span>
        <div><strong>{post.username}</strong><small>{new Date(post.createdAt).toLocaleString()}</small></div>
      </div>
      {post.text && <p>{post.text}</p>}
      {post.image && <img src={post.image} alt={`Posted by ${post.username}`} />}
      <div className="row actions">
        <button className={liked ? 'liked' : ''} disabled={liking} onClick={like} aria-pressed={liked}>{liked ? '♥' : '♡'} {post.likes.length} likes</button>
        <button onClick={() => setOpen(!open)}>💬 {post.comments.length} comments</button>
      </div>
      {post.likes.length > 0 && <small>Liked by {post.likes.join(', ')}</small>}
      {open && <>
        {post.comments.map(c => <p key={c._id} className="comment"><strong>{c.username}</strong> {c.text}</p>)}
        <form className="row" onSubmit={comment}>
          <input placeholder="Write a comment" value={text} onChange={e => setText(e.target.value)} />
          <button className="primary">Send</button>
        </form>
      </>}
      {error && <p className="error">{error}</p>}
    </article>
  );
}
