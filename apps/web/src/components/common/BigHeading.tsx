type BigHeadingProps = {
  title: string;
  tag?: "h1" | "h2" | "h3";
  className?: string;
};

export function BigHeading({
  title,
  tag = "h2",
  className = "",
}: BigHeadingProps) {
  const Tag = tag;
  return (
    <Tag
      className={`font-integralCF font-black uppercase leading-[1.05] tracking-tight text-black ${className}`}
    >
      {title}
    </Tag>
  );
}
