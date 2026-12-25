interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
    children: React.ReactNode
}

export default function TableRow({
    children,
    className='',
    ...props
}:TableRowProps) {
    return(
        <tr className={`border-b border-gray-500 transition-colors hover:bg-gray-100 ${className}`} {...props}>
            {children}
        </tr>
    )
}