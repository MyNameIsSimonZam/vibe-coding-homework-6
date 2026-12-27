import { useEffect, useState } from 'react';
import { createAlbum, getAlbums, type Album } from './api';
import { AlbumForm } from './AlbumForm';
import { AlbumList } from './AlbumList';
import cover from './sleeve.svg';

export default function App() {
  const [albums, setAlbums] = useState<Album[]>([]);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  async function load() {
    setStatus('loading');
    try {
      setAlbums(await getAlbums());
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function addAlbum(title: string) {
    const created = await createAlbum(title);
    setAlbums(prev => [...prev, created]);
    setQuery('');
  }

  const search = query.toLowerCase().match(/\S+/g) ?? [];
  const visible = search.length === 0
    ? albums
    : albums.filter(({ title }) => {
        const name = title.toLowerCase();
        return search.every(word => name.includes(word));
      });
  const searching = search.length > 0;

  return (
    <main>
      <header>
        <div>
          <h1>Фонотека</h1>
          <p>Альбомы, которые хочется послушать.</p>
        </div>
        <img src={cover} alt="" />
      </header>

      <AlbumForm onAdd={addAlbum} disabled={status !== 'ready'} />

      <section aria-labelledby="shelf">
        <div className="toolbar">
          <h2 id="shelf">
            Мои альбомы
            {status === 'ready' && (
              <span className="count" aria-live="polite" aria-atomic="true">
                {searching ? `${visible.length} из ${albums.length}` : albums.length}
              </span>
            )}
          </h2>
          <label className="search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="10" cy="10" r="7" />
              <path d="m15 15 6 6" />
            </svg>
            <input type="search" aria-label="Поиск по названию" placeholder="Поиск по названию"
              disabled={status !== 'ready'} value={query} onChange={e => setQuery(e.target.value)} />
          </label>
        </div>
        {status === 'loading' && <p className="notice" role="status">Загрузка альбомов...</p>}
        {status === 'error' && (
          <div className="notice" role="alert">
            <p>Не удалось загрузить альбомы. Проверьте подключение к серверу.</p>
            <button type="button" onClick={load}>Повторить загрузку</button>
          </div>
        )}
        {status === 'ready' && <AlbumList albums={visible} searching={searching} />}
      </section>
    </main>
  );
}
