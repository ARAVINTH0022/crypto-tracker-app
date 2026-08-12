function CustomButton({ text, onClick, outline = false, customClass = '' }) {
  return (
    <button
      class={`custom-btn ${outline ? 'btn-outline' : 'btn-basic'} ${customClass}`}
      onClick={onClick}
    >
      {text}
    </button>
  );
}
