'use client';
import { TableHeader, TableRoot, TableRow, TableCell } from "@/components/ui/table";
import { Application } from "../types";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import { formatDate } from "@/utils/formatDate";
import { useState } from "react";
import StatusBadge from "./StatusBadge";

type SortKey = "company" | "role" | "status" | "location" | "appliedAt";

export default function ApplicationTable({ applications }: { applications: Application[] }){
    const router = useRouter();
    const [sort,setSort] = useState<{key: SortKey,ascending:boolean}>({
        key:"appliedAt",
        ascending:false
    });

    const sortedApplications = [...applications].sort((a,b)=>{
        const x = a[sort.key];
        const y = b[sort.key];
        if(x===y) return 0;
        if(x===null) return 1;
        if(y===null) return -1;
        return sort.ascending? x.localeCompare(y):y.localeCompare(x)
    })

    const toggleSort = (key:SortKey) => setSort({key,ascending: sort.key === key? !sort.ascending:true})
    
    return(
        <TableRoot>
            <TableHeader>
                <TableRow>
                    <TableCell isHeader>Select</TableCell>
                    <TableCell isHeader>
                        <button type="button" onClick={() => toggleSort("company")}>
                            Company {sort.key === "company" && (sort.ascending ? "↑" : "↓")}
                        </button>
                    </TableCell>
                    <TableCell isHeader>
                        <button type="button" onClick={() => toggleSort("role")}>
                            Role {sort.key === "role" && (sort.ascending ? "↑" : "↓")}
                        </button>
                    </TableCell>
                    <TableCell isHeader>
                        <button type="button" onClick={() => toggleSort("status")}>
                            Status {sort.key === "status" && (sort.ascending ? "↑" : "↓")}
                        </button>
                    </TableCell>
                    <TableCell isHeader>
                        <button type="button" onClick={() => toggleSort("location")}>
                            Location {sort.key === "location" && (sort.ascending ? "↑" : "↓")}
                        </button>
                    </TableCell>
                    <TableCell isHeader>
                        <button type="button" onClick={() => toggleSort("appliedAt")}>
                            Applied On {sort.key === "appliedAt" && (sort.ascending ? "↑" : "↓")}
                        </button>
                    </TableCell>
                </TableRow>
            </TableHeader>

            <tbody>
                {sortedApplications.length > 0?sortedApplications.map(application=>(
                    <TableRow key={application.id}>
                        <TableCell>
                            <Input type="checkbox" onChange={(e) =>{}}/>
                        </TableCell>
                        <TableCell>
                            <span onClick={()=>router.push(`applications/${application.id}`)}
                            className="text-indigo-700 dark:text-indigo-400 underline cursor-pointer">
                            {application.company}
                            </span>
                            </TableCell>
                        <TableCell>{application.role}</TableCell>
                        <TableCell><StatusBadge status={application.status}/></TableCell>
                        <TableCell>{application.location}</TableCell>
                        <TableCell>{formatDate(application.appliedAt)}</TableCell>
                    </TableRow>
                )):<TableRow>
                    <TableCell colSpan={6} align="center">No Results.</TableCell>
                    </TableRow>}
            </tbody>
        </TableRoot>
    )
}