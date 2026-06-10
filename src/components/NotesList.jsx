import NoteItem from './NoteItem.jsx';

function getGroupKey(createdAt) {
  const date = new Date(createdAt);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

function formatGroupHeader(groupKey) {
  const [year, month] = groupKey.split('-');
  const date = new Date(Number(year), Number(month) - 1, 1);

  return new Intl.DateTimeFormat('id-ID', {
    month: 'long',
    year: 'numeric',
  }).format(date);
}

function groupNotes(notes) {
  return notes.reduce((groups, note) => {
    const groupKey = getGroupKey(note.createdAt);

    if (!groups[groupKey]) {
      groups[groupKey] = [];
    }

    groups[groupKey].push(note);
    return groups;
  }, {});
}

export default function NotesList({
  title,
  notes,
  listTestId,
  emptyMessage,
  searchKeyword,
  onDelete,
  onArchive,
}) {
  const groupedNotes = groupNotes(notes);
  const sortedGroups = Object.entries(groupedNotes).sort(([firstKey], [secondKey]) =>
    secondKey.localeCompare(firstKey),
  );

  return (
    <section className="notes-section">
      <h2>{title}</h2>

      <div className="notes-list" data-testid={listTestId}>
        {notes.length === 0 ? (
          <div
            data-testid={`${listTestId}-empty`}
            className="notes-list__empty-message"
          >
            {emptyMessage}
          </div>
        ) : (
          sortedGroups.map(([groupKey, groupNotes]) => (
            <section key={groupKey} data-testid={`${groupKey}-group`} className="notes-group">
              <div className="notes-group__header">
                <h3>{formatGroupHeader(groupKey)}</h3>
                <span data-testid={`${groupKey}-group-count`}>
                  {groupNotes.length} catatan
                </span>
              </div>

              <div className="notes-group__items">
                {groupNotes.map((note) => (
                  <NoteItem
                    key={note.id}
                    note={note}
                    searchKeyword={searchKeyword}
                    onDelete={onDelete}
                    onArchive={onArchive}
                  />
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </section>
  );
}
