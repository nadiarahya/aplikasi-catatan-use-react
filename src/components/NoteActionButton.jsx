export default function NoteActionButton({ children, variant, onClick, dataTestId }) {
  return (
    <button
      type="button"
      className={`note-action-button note-action-button--${variant}`}
      onClick={onClick}
      data-testid={dataTestId}
    >
      {children}
    </button>
  );
}
