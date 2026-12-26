interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
    children: React.ReactNode
}

export default function TableRow({
    children,
    className='',
    ...props
}:TableRowProps) {
    return(
        <tr className={`border-b border-gray-500 transition-colors hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800 ${className}`} {...props}>
            {children}
        </tr>
    )
}