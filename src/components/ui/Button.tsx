type ButtonVariant = "primary" | "secondary" | "danger";

// React.ButtonHTMLAttributes<HTMLButtonElement> is a built-in React TypeScript interface that provides 
// all standard HTML button attributes and event handlers.

// By extending it, we can build reusable custom Button components while retaining all native HTML 
// button functionality and adding our own custom props, such as variant, size, or loading.
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant
}

const variantStyles: Record<ButtonVariant,string> = {
    primary:"bg-indigo-700 text-white hover:bg-indigo-900 dark:bg-indigo-600 dark:hover:bg-indigo-500",
    secondary:"bg-white text-gray-900 border border-gray-400 hover:bg-gray-300 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600 dark:hover:bg-gray-700",
    danger:"bg-red-600 text-white hover:bg-red-700",
};

export default function Button({
    variant ="primary",
    disabled=false,
    className="",
    children,
    ...props
}: ButtonProps) {
    return(
    <button
      disabled={disabled}
      className={`
        inline-flex items-center justify-center
        rounded-md px-4 py-2 cursor-pointer
        text-sm font-bold
        transition-colors duration-200
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-indigo-500
        disabled:cursor-not-allowed disabled:opacity-50
        ${variantStyles[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
    )
}

export function buttonClasses(variant: ButtonVariant = "primary", className = "") {
    return `inline-flex items-center justify-center rounded-md px-4 py-2 cursor-pointer
        text-sm font-bold transition-colors duration-200
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500
        disabled:cursor-not-allowed disabled:opacity-50
        ${variantStyles[variant]} ${className}`;
}