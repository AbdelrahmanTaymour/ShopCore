import { StarRating } from "./StarRating";

type ReviewCardProps = {
  name: string;
  rating: number;
  comment: string;
  date?: string;
  verified?: boolean;
  className?: string;
};

export function ReviewCard({
  name,
  rating,
  comment,
  date,
  verified = true,
  className = "",
}: ReviewCardProps) {
  return (
    <div
      className={`border border-black/10 rounded-20 p-6 flex flex-col gap-3 bg-white ${className}`}
    >
      <StarRating rating={rating} size="base" showLabel={false} />

      <div className="flex items-center gap-1.5">
        <span className="font-bold md:text-lg text-black">{name}</span>
        {verified && (
          <span className="w-4 h-4 bg-emerald-500 text-white rounded-full flex items-center justify-center text-[9px] shrink-0">
            ✓
          </span>
        )}
      </div>

      <p className=" text-black/80 leading-relaxed">&quot;{comment}&quot;</p>

      {date && (
        <p className="text-sm text-black/60 mt-1">
          Posted on{" "}
          {new Date(date).toLocaleDateString(undefined, {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      )}
    </div>
  );
}
