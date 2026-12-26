import { ChevronDown } from "lucide-react";
import { useId } from "react";

interface DropdownOption {
    label:string;
    value:string;
}

interface DropdownProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>,'onChange'> {
    label?: string;
    error?: string;
    placeholder?: string;
    options: DropdownOption[];
    value:string;
    onChange:(value: string) => void;
}

export default function Dropdown({
    label,
    error,
    id,
    placeholder='Select an option',
    options,
    value,
    disabled,
    className,
    onChange,
    ...props
}:DropdownProps){
    const generatedId = useId();
    const dropdownId = id ?? generatedId;

    return(
        <div className="w-full space-y-2">
            {label && (
                <label htmlFor={dropdownId} className="text-sm text-gray-700 dark:text-gray-300">{label}</label>
            )}

            <div className="relative">
                <select
                    id={dropdownId}
                    value={value}
                    disabled={disabled}
                    onChange={(e) =>onChange(e.target.value)}
                    aria-invalid={!!error}
                    aria-describedby={error ? `${dropdownId}-error`:undefined}
                    className={`
                        w-full appearance-none rounded-md border
                        bg-white dark:bg-gray-800 px-3 py-2.5 pr-10 text-sm
                        outline-none transition-colors
                        focus:ring-2 focus:ring-blue-500/20
                        ${
                        error
                            ? "border-red-500 focus:border-red-500"
                            : "border-slate-300 focus:border-gray-500 dark:border-gray-600 dark:focus:border-gray-400"
                        }
                        disabled:cursor-not-allowed disabled:bg-slate-100 dark:disabled:bg-gray-700
                        ${className}
                    `}
                    {...props}
                    >
                        <option value="" disabled>{placeholder}</option>
                        {options.map(option=>(
                            <option value={option.value} key={option.value}>{option.label}</option>
                        ))}
                    </select>

                    <ChevronDown
                        size={18}
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400"
                        />
            </div>

            {error && (
                <div id={`${dropdownId}-error`} role='alert' className="text-sm text-red-600 dark:text-red-400">{error}</div>
            )}
        </div>
    )
}