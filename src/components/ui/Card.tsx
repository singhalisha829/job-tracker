interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={`
        rounded-xl border border-slate-200 dark:border-gray-700
        bg-white p-6 shadow-sm dark:bg-gray-800
        ${className}
      `}
    >
      {children}
    </div>
  );
}
