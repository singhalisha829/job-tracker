'use client';
import Button from "@/components/ui/Button";
import Dropdown from "@/components/ui/Dropdown";
import Input from "@/components/ui/Input";
import ApplicationTable from "@/features/applications/components/ApplicationTable";
import { mockApplications } from "@/features/applications/mockData";
import { STATUSES } from "@/features/applications/types";
import { useRouter } from "next/navigation";
import { useState } from "react";

const statusOptions = [
    {label:'All Statuses',value:'All Statuses'},
    ...STATUSES.map((status)=>({
        label:status.charAt(0).toUpperCase() + status.slice(1),
        value:status
    }))
]

export default function ApplicationsPage(){
    const router = useRouter();
    const [filters,setFilters] = useState({
        search:'',
        status:'All Statuses'
    });


    const search = filters.search.trim().toLowerCase();
    const applications = mockApplications.filter(application=>(
        (application.company.toLowerCase().includes(search) || application.role.toLowerCase().includes(search)) &&
        (filters.status === 'All Statuses' || application.status === filters.status)
    ))


    return(
        <div className="space-y-4">
            <div className="flex justify-between">
                <h1 className="text-2xl font-bold">Applications</h1>
                <div className="flex gap-2">
                    <Button variant="secondary">Export CSV</Button>
                    <Button variant="secondary">Delete Selected</Button>
                    <Button onClick={()=>router.push('applications/new')}>Add Application</Button>
                </div>
            </div>

            <div className="flex gap-2">
                <div className="w-64">
                    <Input label='Search' value={filters.search} placeholder="Search company or role"
                    onChange={(e)=>setFilters({...filters,search:e.target.value})}/>
                </div>
                <div className="w-64">
                    <Dropdown label="Status" options={statusOptions} value={filters.status}
                    onChange={(value)=>setFilters({...filters,status:value})}/>
                </div>
            </div>
            <ApplicationTable applications={applications}/>
        </div>
    )
}