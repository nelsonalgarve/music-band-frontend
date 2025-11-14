'use client';
import { useEffect, useState } from 'react';
type Song = { id: string; title: string; artist?: string|null; key?: string|null; bpm?: number|null; durationSec?: number|null; };

export default function Home() {
  const api = process.env.NEXT_PUBLIC_API_URL!;
  const [songs, setSongs] = useState<Song[]>([]);
  const [title, setTitle] = useState('');
  const load = async () => setSongs(await (await fetch(`${api}/songs`)).json());
  const add  = async () => { if(!title.trim()) return;
    await fetch(`${api}/songs`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ title }) });
    setTitle(''); await load();
  };
  useEffect(() => { load(); }, []);
  return (
    <main style={{padding:24,maxWidth:720,margin:'0 auto'}}>
      <h1>Band — Songs</h1>
      <div style={{display:'flex',gap:8,margin:'12px 0'}}>
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="New song title…" style={{flex:1,padding:8}}/>
        <button onClick={add}>Add</button>
      </div>
      <ul>{songs.map(s=> <li key={s.id}>{s.title}</li>)}</ul>
    </main>
  );
}
