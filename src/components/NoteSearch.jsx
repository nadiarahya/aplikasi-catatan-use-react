export default function NoteSearch({ keyword, onKeywordChange }) {
  return (
    <section className="note-search" data-testid="note-search">
      <label htmlFor="note-search-input">Cari Catatan</label>
      <input
        id="note-search-input"
        type="search"
        value={keyword}
        onChange={(event) => onKeywordChange(event.target.value)}
        placeholder="Cari berdasarkan judul atau isi catatan"
        data-testid="note-search-input"
      />
    </section>
  );
}
