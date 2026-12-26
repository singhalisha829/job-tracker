interface TableCellProps {
    children:React.ReactNode;
    isHeader?:boolean;
    className?:string;
    colSpan?:number;
    rowSpan?:number;
    align?: "left" | "center" | "right";
}

const alignStyles = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
};

export default function TableCell({
    children,
    isHeader=false,
    className='',
    colSpan,
    rowSpan,
    align="left"
}:TableCellProps) {
    const sharedStyles = 'px-4 py-3';

    if(isHeader){
        return(
        <th 
        scope="col"
        colSpan={colSpan}
        rowSpan={rowSpan}
        className={`${sharedStyles} ${alignStyles[align]} font-semibold text-gray-700 dark:text-gray-300 ${className}`}>
            {children}
        </th>
        )
    }

    return(
        <td 
        colSpan={colSpan}
        rowSpan={rowSpan}
        className={`${sharedStyles} ${alignStyles[align]} font-semibold text-gray-700 dark:text-gray-300 ${className}`}>
            {children}
        </td>
    )
}