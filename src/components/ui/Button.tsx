type ButtonVariant = "primary" | "secondary" | "danger";

// React.ButtonHTMLAttributes<HTMLButtonElement> is a built-in React TypeScript interface that provides 
// all standard HTML button attributes and event handlers.

// By extending it, we can build reusable custom Button components while retaining all native HTML 
// button functionality and adding our own custom props, such as variant, size, or loading.
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant
}

const variantStyles: Record<ButtonVariant,string> = {
    primary:"bg-blue-600 text-white hover:bg-blue-700",
    secondary:"bg-slate-200 text-slate-900 hover:bg-slate-300",
    danger:"bg-red-600 text-white hover:bg-red-700",
};

export default function Button({
    variant ="primary",
    disabled=false,
    className="",
    children,
    ...props
}: ButtonProps) {
    <button
      disabled={disabled}
      className={`
        inline-flex items-center justify-center
        rounded-md px-4 py-2
        text-sm font-medium
        transition-colors duration-200
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-blue-500
        disabled:cursor-not-allowed disabled:opacity-50
        ${variantStyles[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
}