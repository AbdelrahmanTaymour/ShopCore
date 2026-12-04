export function OrdersSkeleton() {
  return (
    <div className="space-y-5 animate-pulse" aria-hidden="true">
      {[0, 1].map((i) => (
        <div
          key={i}
          className="border border-black/10 rounded-[20px] p-4 sm:p-6 bg-white space-y-4"
        >
          <div className="flex justify-between">
            <div className="h-4 w-32 bg-grey-100 rounded" />
            <div className="h-6 w-20 bg-grey-100 rounded-full" />
          </div>
          <div className="flex items-center gap-3.5">
            <div className="w-16 h-16 rounded-xl bg-grey-100 shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-2/3 bg-grey-100 rounded" />
              <div className="h-3 w-1/4 bg-grey-100 rounded" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
