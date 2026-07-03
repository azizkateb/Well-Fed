type LogoSize = "sm" | "md" | "lg";

const SIZE = {
  sm: "h-14 w-auto",
  md: "h-20 w-auto",
  lg: "h-28 w-auto",
};

export default function Logo({
  size = "md",
  className = "",
}: {
  size?: LogoSize;
  className?: string;
}) {
  return (
    <img
      src="/logo.png"
      alt="إرادة"
      className={`${SIZE[size]} ${className}`}
    />
  );
}