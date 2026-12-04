export function AuthPageSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="w-full max-w-[420px] mx-auto border border-black/10 rounded-[20px] p-6 sm:p-8 bg-white animate-pulse space-y-4"
    >
      <div className="h-8 w-2/3 bg-grey-100 rounded" />
      <div className="h-4 w-full bg-grey-100 rounded" />
      <div className="h-11 w-full bg-grey-100 rounded-xl" />
      <div className="h-11 w-full bg-grey-100 rounded-xl" />
      <div className="h-11 w-full bg-grey-100 rounded-full" />
    </div>
  );
}
