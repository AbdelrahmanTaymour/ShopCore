type CloseButtonProps = {
  onClick: () => void;
  className?: string;
};

export function CloseButton({ onClick, className = "" }: CloseButtonProps) {
  return (
    <button aria-label="Close" onClick={onClick} type="button" className={className}>
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
      </svg>
    </button>
  );
}
