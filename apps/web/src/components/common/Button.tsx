type ButtonProps = {
  children: React.ReactNode;
  bgColor?: "dark" | "light";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
};

export function Button({
  children,
  bgColor = "dark",
  className = "",
  type = "button",
  onClick,
}: ButtonProps) {
  const palette =
    bgColor === "dark"
      ? "bg-black text-white hover:bg-neutral-800"
      : "bg-white text-black border border-black/10 hover:bg-grey-100";

  return (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-full font-medium px-14 py-4 transition-colors ${palette} ${className}`}
    >
      {children}
    </button>
  );
}
