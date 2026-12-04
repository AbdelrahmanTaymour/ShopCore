export function CartSkeleton() {
  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start animate-pulse"
      aria-hidden="true"
    >
      <div className="lg:col-span-7 border border-black/10 rounded-[20px] p-3.5 sm:p-6 bg-white space-y-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex gap-3.5 sm:gap-4 py-2">
            <div className="w-[98px] h-[98px] sm:w-[124px] sm:h-[124px] rounded-xl sm:rounded-[10px] bg-grey-100 shrink-0" />
            <div className="flex-1 space-y-3 py-1">
              <div className="h-4 w-2/3 bg-grey-100 rounded" />
              <div className="h-3 w-1/3 bg-grey-100 rounded" />
              <div className="h-3 w-1/4 bg-grey-100 rounded" />
            </div>
          </div>
        ))}
      </div>
      <div className="lg:col-span-5 border border-black/10 rounded-[20px] p-5 sm:p-6 bg-white space-y-4">
        <div className="h-6 w-1/2 bg-grey-100 rounded" />
        <div className="h-4 w-full bg-grey-100 rounded" />
        <div className="h-4 w-full bg-grey-100 rounded" />
        <div className="h-10 w-full bg-grey-100 rounded-full" />
      </div>
    </div>
  );
}
