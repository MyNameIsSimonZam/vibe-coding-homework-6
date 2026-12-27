export interface Album {
  id: number;
  title: string;
}

const url = '/api/items';

export async function getAlbums(): Promise<Album[]> {
  const response = await fetch(url);
  if (!response.ok) throw new Error('Не удалось загрузить альбомы');
  return response.json();
}

export async function createAlbum(title: string): Promise<Album> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  if (!response.ok) throw new Error('Не удалось добавить альбом');
  return response.json();
}
