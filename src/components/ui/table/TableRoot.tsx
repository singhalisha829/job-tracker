interface TableRootProps extends React.TableHTMLAttributes<HTMLTableElement> {
    children: React.ReactNode;
}

export default function TableRoot({
    children,
    className='',
    ...props
}:TableRootProps) {
    return(
        <div className="w-full overflow-x-auto rounded-lg border bordr-gray-500 dark:border-gray-700">
            <table className={`w-full border-collapse text-left text-sm ${className}`} {...props}>
                {children}
            </table>
        </div>
    )
}