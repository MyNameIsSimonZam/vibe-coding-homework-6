import type { Album } from './api';

interface AlbumListProps {
  albums: Album[];
  searching: boolean;
}

export function AlbumList({ albums, searching }: AlbumListProps) {
  if (albums.length === 0) {
    return (
      <div className="notice" role="status">
        <strong>{searching ? 'Ничего не найдено' : 'Здесь пока нет альбомов'}</strong>
        <p>{searching ? 'Измените запрос или очистите поиск.' : 'Добавьте первый альбом с помощью формы выше.'}</p>
      </div>
    );
  }

  return (
    <ol aria-label="Альбомы">
      {albums.map(album => (
        <li key={album.id}>
          <span className="art" data-design={album.id % 4} aria-hidden="true" />
          <span className="name">{album.title}</span>
          <span className="number" aria-label={`Номер ${album.id}`}>№ {String(album.id).padStart(2, '0')}</span>
        </li>
      ))}
    </ol>
  );
}
