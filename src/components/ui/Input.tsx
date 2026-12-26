import { useId } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement>{
    label?:string;
    error?:string;
}

export default function Input({
    label,
    error,
    id,
    className='',
    ...props
}:InputProps) {
      const generatedId = useId();
      const inputId = id ?? generatedId;

      return(
        <div className="flex flex-col gap-2">
            {label && <label htmlFor={inputId} className="block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>}
            <input
            id={inputId}
            aria-invalid={!!error} //- First ! converts the value to a boolean and reverses it. - Second ! reverses it again, giving you the original truthiness as a boolean.
            aria-describedby={error ? `${inputId}-error` : undefined} //It connects an input field to its error message so that screen readers can understand and announce the error when the user focuses on the input.
            className={`
            w-full rounded-md border px-3 py-2
            text-sm outline-none transition-colors
            bg-white dark:bg-gray-800
            placeholder:text-slate-400 dark:placeholder:text-slate-500
            focus:ring-2 focus:ring-blue-500/20
            ${
                error
                ? "border-red-500 focus:border-red-500"
                : "border-slate-300 focus:border-blue-500 dark:border-gray-600 dark:focus:border-blue-400"
            }
            disabled:cursor-not-allowed disabled:bg-slate-100 dark:disabled:bg-gray-700
            ${className}
            `}
            {...props}
            />

        {error && (
            <p
            id={`${inputId}-error`}
            role="alert"
            className="text-xs text-red-600 dark:text-red-400"
            >
            {error}
            </p>
        )}
        </div>
      );
    }