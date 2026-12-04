export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div
        aria-label="Loading"
        role="status"
        className="w-10 h-10 rounded-full border-4 border-black/10 border-t-black animate-spin"
      />
    </div>
  );
}
