import { useState } from 'react';

const TITLE_LIMIT = 50;
const MIN_BODY_LENGTH = 10;

export default function NoteInput({ onAdd }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const remainingTitleCharacters = TITLE_LIMIT - title.length;
  const isBodyTooShort = body.length > 0 && body.length < MIN_BODY_LENGTH;
  const showBodyError = isSubmitted && isBodyTooShort;

  function handleTitleChange(event) {
    const nextTitle = event.target.value;

    if (nextTitle.length <= TITLE_LIMIT) {
      setTitle(nextTitle);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);

    const trimmedTitle = title.trim();
    const trimmedBody = body.trim();

    if (!trimmedTitle || trimmedBody.length < MIN_BODY_LENGTH) return;

    onAdd({ title: trimmedTitle, body: trimmedBody });
    setTitle('');
    setBody('');
    setIsSubmitted(false);
  }

  return (
    <section className="note-input" data-testid="note-input">
      <h2>Tambah Catatan</h2>
      <form className="note-input__form" data-testid="note-input-form" onSubmit={handleSubmit}>
        <label htmlFor="note-title">Judul</label>
        <input
          id="note-title"
          type="text"
          value={title}
          onChange={handleTitleChange}
          placeholder="Masukkan judul catatan"
          data-testid="note-input-title-field"
        />
        <span
          data-testid="note-input-title-remaining"
          className="note-input__title__char-limit"
        >
          {remainingTitleCharacters} karakter tersisa
        </span>

        <label htmlFor="note-body">Isi Catatan</label>
        <textarea
          id="note-body"
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="Tulis isi catatan minimal 10 karakter"
          rows="5"
          data-testid="note-input-body-field"
        />
        {showBodyError && (
          <p className="note-input__feedback--error">
            Isi catatan minimal harus 10 karakter
          </p>
        )}

        <button type="submit" data-testid="note-input-submit-button">
          Tambah Catatan
        </button>
      </form>
    </section>
  );
}
