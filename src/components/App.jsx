import { useEffect, useMemo, useState } from 'react';
import NoteInput from './NoteInput.jsx';
import NoteSearch from './NoteSearch.jsx';
import NotesList from './NotesList.jsx';

const STORAGE_KEY = 'dicoding-personal-notes-v2';

const initialNotes = [
  {
    id: 1,
    title: 'Belajar React',
    body: 'Memahami component, props, state, event handling, dan controlled form pada React.',
    createdAt: '2026-01-14T09:00:00.000Z',
    archived: false,
  },
  {
    id: 2,
    title: 'Submission Catatan',
    body: 'Pastikan seluruh data-testid wajib tetap ada agar pengujian otomatis berjalan lancar.',
    createdAt: '2026-02-02T12:30:00.000Z',
    archived: false,
  },
  {
    id: 3,
    title: 'Ide Lama',
    body: 'Catatan ini menjadi contoh data yang berada di bagian arsip aplikasi.',
    createdAt: '2025-12-20T17:15:00.000Z',
    archived: true,
  },
];

function getStoredNotes() {
  const rawNotes = localStorage.getItem(STORAGE_KEY);
  if (!rawNotes) return initialNotes;

  try {
    const parsedNotes = JSON.parse(rawNotes);
    return Array.isArray(parsedNotes) ? parsedNotes : initialNotes;
  } catch {
    return initialNotes;
  }
}

export default function App() {
  const [notes, setNotes] = useState(getStoredNotes);
  const [searchKeyword, setSearchKeyword] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  function handleAddNote({ title, body }) {
    const newNote = {
      id: Date.now(),
      title,
      body,
      createdAt: new Date().toISOString(),
      archived: false,
    };

    setNotes((currentNotes) => [newNote, ...currentNotes]);
  }

  function handleDeleteNote(id) {
    setNotes((currentNotes) => currentNotes.filter((note) => note.id !== id));
  }

  function handleArchiveNote(id) {
    setNotes((currentNotes) =>
      currentNotes.map((note) =>
        note.id === id ? { ...note, archived: !note.archived } : note,
      ),
    );
  }

  const filteredNotes = useMemo(() => {
    const normalizedKeyword = searchKeyword.trim().toLowerCase();

    if (!normalizedKeyword) return notes;

    return notes.filter((note) => {
      const title = note.title.toLowerCase();
      const body = note.body.toLowerCase();
      return title.includes(normalizedKeyword) || body.includes(normalizedKeyword);
    });
  }, [notes, searchKeyword]);

  const activeNotes = filteredNotes.filter((note) => !note.archived);
  const archivedNotes = filteredNotes.filter((note) => note.archived);

  return (
    <div className="note-app" data-testid="note-app">
      <header className="note-app__header" data-testid="note-app-header">
        <h1>Aplikasi Catatan Pribadi</h1>
        <p>Kelola catatan aktif dan arsip dengan mudah menggunakan React.</p>
      </header>

      <main className="note-app__body" data-testid="note-app-body">
        <NoteInput onAdd={handleAddNote} />
        <NoteSearch keyword={searchKeyword} onKeywordChange={setSearchKeyword} />

        <NotesList
          title="Catatan Aktif"
          notes={activeNotes}
          listTestId="active-notes-list"
          emptyMessage="Tidak ada catatan aktif"
          searchKeyword={searchKeyword}
          onDelete={handleDeleteNote}
          onArchive={handleArchiveNote}
        />

        <section className="archived-notes-section" data-testid="archived-notes-section">
          <NotesList
            title="Arsip"
            notes={archivedNotes}
            listTestId="archived-notes-list"
            emptyMessage="Tidak ada catatan arsip"
            searchKeyword={searchKeyword}
            onDelete={handleDeleteNote}
            onArchive={handleArchiveNote}
          />
        </section>
      </main>
    </div>
  );
}
