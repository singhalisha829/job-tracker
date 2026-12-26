import Link from "next/link";
import type { Application } from "@/features/applications/types";
import { formatDate } from "@/utils/formatDate";

export default function ApplicationCard({ application }: { application: Application }) {
    return (
        <Link
            href={`/applications/${application.id}`}
            className="block min-h-20 w-full wrap-break-word bg-white dark:bg-gray-900 rounded-md border border-gray-300 dark:border-gray-700 p-2"
        >
            <p><strong>{application.company}</strong></p>
            <p className="text-sm">{application.role} | {application.location}</p>
            <p className="text-sm">{formatDate(application.appliedAt)}</p>
        </Link>
    );
}
