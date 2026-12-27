import { useState } from 'react';
import { api } from './api';

export default function CreatePost({ onCreated }) {
  const [text, setText] = useState('');
  const [image, setImage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const pick = e => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) return setError('Choose an image under 2 MB');
    const reader = new FileReader();
    reader.onload = () => { setImage(reader.result); setError(''); };
    reader.readAsDataURL(file);
  };
  const submit = async () => {
    setBusy(true); setError('');
    try { onCreated(await api('/posts', { text, image })); setText(''); setImage(''); }
    catch (err) { setError(err.message); }
    setBusy(false);
  };

  return (
    <section className="card">
      <h2>Create post</h2>
      <textarea rows="3" maxLength="1000" placeholder="What's on your mind?" value={text} onChange={e => setText(e.target.value)} />
      {image && <><img src={image} alt="Selected" /><button className="link" onClick={() => setImage('')}>Remove image</button></>}
      {error && <p className="error">{error}</p>}
      <div className="row between">
        <label className="link">📷 Photo<input type="file" accept="image/*" hidden onChange={pick} /></label>
        <button className="primary" disabled={busy || (!text.trim() && !image)} onClick={submit}>{busy ? 'Posting…' : 'Post'}</button>
      </div>
    </section>
  );
}
