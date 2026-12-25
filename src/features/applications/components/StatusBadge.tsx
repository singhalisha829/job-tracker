import { Status, STATUS_STYLES } from "../types";

export default function StatusBadge({
    status
}: {status: Status}){
    return(
        <span className={`inline-block w-fit px-4 py-2 rounded-full capitalize ${STATUS_STYLES[status]}`}>
            {status}
        </span>
    )
}