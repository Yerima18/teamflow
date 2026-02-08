interface AvatarProps {
  name: string;
  color: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeMap = {
  sm: "w-5 h-5 text-[9px] rounded",
  md: "w-7 h-7 text-[11px] rounded-md",
  lg: "w-10 h-10 text-sm rounded-lg",
  xl: "w-14 h-14 text-lg rounded-xl",
};

export function Avatar({ name, color, size = "md", className = "" }: AvatarProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div
      className={`flex items-center justify-center font-bold text-white shrink-0 tracking-wide ${sizeMap[size]} ${className}`}
      style={{ backgroundColor: color }}
    >
      {initials}
    </div>
  );
}

export function StatusDot({ status }: { status: string }) {
  const colors: Record<string, string> = {
    online: "bg-green-500",
    away: "bg-orange-400",
    offline: "bg-gray-400",
  };

  return <div className={`w-2 h-2 rounded-full ${colors[status] || colors.offline}`} />;
}
