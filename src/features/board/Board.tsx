import { STATUSES, type Application } from "@/features/applications/types";
import BoardColumn from "./BoardColumn";

export default function Board({ applications }: { applications: Application[] }) {
    return (
        <div className="flex flex-wrap gap-2">
            {STATUSES.map((status) => (
                <BoardColumn
                    key={status}
                    status={status}
                    applications={applications.filter((application) => application.status === status)}
                />
            ))}
        </div>
    );
}
