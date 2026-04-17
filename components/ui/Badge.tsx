type BadgeVariant = "blue" | "purple" | "mint" | "lavender";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  blue: "bg-basym-sky text-basym-blue-dark border border-basym-blue/20",
  purple: "bg-basym-lavender text-basym-purple-dark border border-basym-purple/20",
  mint: "bg-basym-mint text-emerald-700 border border-emerald-200",
  lavender: "bg-purple-50 text-purple-700 border border-purple-100",
};

export default function Badge({
  children,
  variant = "blue",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold
        tracking-wide uppercase
        ${variantStyles[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
