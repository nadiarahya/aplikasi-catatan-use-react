import NoteActionButton from './NoteActionButton.jsx';

function formatDate(dateString) {
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(dateString));
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function highlightText(text, keyword) {
  const normalizedKeyword = keyword.trim();

  if (!normalizedKeyword) return text;

  const pattern = new RegExp(`(${escapeRegExp(normalizedKeyword)})`, 'gi');
  const parts = text.split(pattern);

  return parts.map((part, index) => {
    const isMatch = part.toLowerCase() === normalizedKeyword.toLowerCase();

    return isMatch ? <mark key={`${part}-${index}`}>{part}</mark> : part;
  });
}

export default function NoteItem({ note, searchKeyword, onDelete, onArchive }) {
  return (
    <article className="note-item" data-testid="note-item">
      <div className="note-item__content" data-testid="note-item-content">
        <h3 className="note-item__title" data-testid="note-item-title">
          {highlightText(note.title, searchKeyword)}
        </h3>
        <p className="note-item__date" data-testid="note-item-date">
          {formatDate(note.createdAt)}
        </p>
        <p className="note-item__body" data-testid="note-item-body">
          {highlightText(note.body, searchKeyword)}
        </p>
      </div>

      <div className="note-item__action" data-testid="note-item-action">
        <NoteActionButton
          variant="danger"
          onClick={() => onDelete(note.id)}
          dataTestId="note-item-delete-button"
        >
          Hapus
        </NoteActionButton>
        <NoteActionButton
          variant="secondary"
          onClick={() => onArchive(note.id)}
          dataTestId="note-item-archive-button"
        >
          {note.archived ? 'Pindahkan' : 'Arsipkan'}
        </NoteActionButton>
      </div>
    </article>
  );
}
