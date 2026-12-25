'use client';
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Dropdown from "@/components/ui/Dropdown";
import { mockApplications } from "@/features/applications/mockData";
import Board from "@/features/board/Board";
import { useState } from "react";
import { useRouter } from "next/navigation";

// single source of truth: add or change a date range here only
const appliedWithinOptions=[
    {label:'Last 7 days',value:'7',days:7},
    {label:'Last 30 days',value:'30',days:30},
    {label:'Last 90 days',value:'90',days:90},
    {label:'All time',value:'all',days:null}
]

const jobLocationOptions=[
    {label:'Bengaluru',value:'Bengaluru'},
    {label:'Delhi',value:'Delhi'},
    {label:'Hyderabad',value:'Hyderabad'},
    {label:'Remote',value:'Remote'},
    {label:'All locations',value:'All locations'}
]

// reads the clock, so call it from an event handler and not during render
function getMinDate(value:string){
    const days = appliedWithinOptions.find(option=>option.value === value)?.days;
    return days
        ? new Date(Date.now() - days * 24 * 60 * 60 * 1000).toLocaleDateString('en-CA') // local YYYY-MM-DD
        : null;
}

export default function BoardsPage(){
    const router = useRouter();
    const [filters,setFilters] = useState({
        search:'',
        location:'All locations',
        appliedAt:'all',
        minDate:null as string | null
    })
    const search = filters.search.trim().toLowerCase();

    const filteredApplications = mockApplications.filter(application=>
        (application.company.toLowerCase().includes(search) || application.role.toLowerCase().includes(search)) &&
        (filters.location === 'All locations' || application.location.startsWith(filters.location)) &&
        (!filters.minDate || (application.appliedAt !== null && application.appliedAt >= filters.minDate))
    );

    return(
        <div className="space-y-2">
            <div className="flex justify-between">
                <h1 className="font-bold text-2xl">Board</h1>
                <div className="flex gap-2">
                    <Button variant="secondary">Undo</Button>
                    <Button variant="secondary">Redo</Button>
                    <Button onClick={()=>router.push('applications/new')}>Add Application</Button>
                </div>
            </div>

            <div className="flex gap-2">
                <div className="w-64">
                <Input label='Search' placeholder="Search company or role" value={filters.search}
                onChange={(e)=>setFilters({...filters,search:e.target.value})}/>
                </div>
                <div className="w-64">
                <Dropdown label='Location' value={filters.location} options={jobLocationOptions} 
                onChange={value=>setFilters({...filters,location:value})}/>
                </div>
                <div className="w-64">
                <Dropdown label='Applied within' options={appliedWithinOptions} value={filters.appliedAt} 
                onChange={value=>setFilters({...filters,appliedAt:value,minDate:getMinDate(value)})}/>
                </div>
            </div>

            <Board applications={filteredApplications}/>
        </div>
    )
}