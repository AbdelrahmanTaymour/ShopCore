type StarRatingProps = {
  rating: number; // 0-5, can be fractional
  reviewCount?: number;
  size?: "sm" | "base";
  showLabel?: boolean;
};

function Star({ fillPercent }: { fillPercent: number }) {
  return (
    <span className="relative inline-block text-gray-200 leading-none">
      ★
      <span
        className="absolute inset-0 overflow-hidden text-[#FFC633]"
        style={{ width: `${fillPercent * 100}%` }}
      >
        ★
      </span>
    </span>
  );
}

export function StarRating({
  rating,
  reviewCount,
  size = "sm",
  showLabel = true,
}: StarRatingProps) {
  const stars = [0, 1, 2, 3, 4].map((i) => {
    const fill = Math.min(1, Math.max(0, rating - i));
    return fill;
  });

  const textSize = size === "sm" ? "text-xs" : "text-sm";

  return (
    <div className={`flex items-center gap-1.5 ${textSize}`}>
      <div className="flex gap-0.5">
        {stars.map((fill, i) => (
          <Star key={i} fillPercent={fill} />
        ))}
      </div>
      {showLabel && (
        <span className="font-normal text-black">
          {rating.toFixed(1)}/<span className="text-gray-600">5</span>
          {reviewCount !== undefined && (
            <span className="text-gray-600"> ({reviewCount})</span>
          )}
        </span>
      )}
    </div>
  );
}
