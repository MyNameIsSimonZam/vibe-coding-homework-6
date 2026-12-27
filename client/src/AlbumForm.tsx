import { useState, type FormEvent } from 'react';

interface AlbumFormProps {
  disabled: boolean;
  onAdd: (title: string) => Promise<void>;
}

export function AlbumForm({ disabled, onAdd }: AlbumFormProps) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (disabled || saving) return;
    if (!title.trim()) {
      setError('Укажите название альбома');
      return;
    }

    setSaving(true);
    setError('');
    try {
      await onAdd(title.trim());
      setTitle('');
    } catch {
      setError('Не удалось добавить альбом. Попробуйте ещё раз.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit}>
      <label htmlFor="title">Название альбома</label>
      <div className="entry">
        <input id="title" value={title} readOnly={saving} placeholder="Например, Parachutes"
          aria-invalid={Boolean(error)} aria-describedby={error ? 'form-error' : undefined}
          onChange={e => { setTitle(e.target.value); setError(''); }} />
        <button type="submit" disabled={saving || disabled}>
          <span aria-hidden="true">+</span> {saving ? 'Добавляем...' : 'Добавить'}
        </button>
      </div>
      {error && <p id="form-error" role="alert">{error}</p>}
    </form>
  );
}
