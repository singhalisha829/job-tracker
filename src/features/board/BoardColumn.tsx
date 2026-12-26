import type { Application, Status } from "@/features/applications/types";
import ApplicationCard from "./ApplicationCard";

interface BoardColumnProps {
    status: Status;
    applications: Application[];
}

export default function BoardColumn({ status, applications }: BoardColumnProps) {
    return (
        <div className="w-64 bg-gray-200 dark:bg-gray-800 rounded-md p-4 space-y-2">
            <div className="flex justify-between text-sm font-bold text-gray-700 dark:text-gray-300">
                <h2 className="capitalize">{status}</h2>
                <span>{applications.length}</span>
            </div>

            {applications.length > 0 ? (
                applications.map((application) => (
                    <ApplicationCard key={application.id} application={application} />
                ))
            ) : (
                <p className="text-sm">No results.</p>
            )}
        </div>
    );
}
