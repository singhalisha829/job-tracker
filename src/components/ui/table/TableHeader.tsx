interface TableHeaderProps extends React.HTMLAttributes<HTMLTableSectionElement> {
    children: React.ReactNode;
}

export default function TableHeader({
    children,
    className = '',
    ...props
}:TableHeaderProps) {
    return(
        <thead className={`bg-gray-200 dark:bg-gray-800 ${className}`} {...props}>
            {children}
        </thead>
    )
}