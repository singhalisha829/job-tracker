'use client';
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { X, Menu, LayoutDashboard, Settings, KanbanSquare, BriefcaseBusiness, PlusCircle, Code2, LogOut} from "lucide-react";
import Link from "next/link";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout } from "@/features/auth/api";

const navigationItems = [
    {
        name:'Dashboard',
        href:'/dashboard',
        icon:LayoutDashboard
    },
    {
        name:'Board',
        href:'/board',
        icon:KanbanSquare
    },
    {
        name:'Applications',
        href:'/applications',
        icon:BriefcaseBusiness
    },
    {
        name:'Add Applications',
        href:'/applications/new',
        icon:PlusCircle
    },
    {
        name:'Settings',
        href:'/settings',
        icon:Settings
    },
    {
        name:'Under The Hood',
        href:'/under-the-hood',
        icon:Code2
    }
];


export default function Sidebar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();
    const queryClient = useQueryClient();
    const { mutate:logoutUser, isPending, error} = useMutation({
        mutationFn:logout,
        onSuccess:() =>{
            queryClient.clear();
            router.replace("/login");
        }
    })
    // several items can match (/applications and /applications/new), so the longest href wins
    const activeHref = navigationItems
        .map((item)=>item.href)
        .filter((href)=>pathname === href || pathname.startsWith(`${href}/`))
        .sort((a,b)=>b.length - a.length)[0];

    return(
        <>
        {/* Mobile toggle */}
        <button 
            className="fixed top-4 left-4 z-60 md:hidden bg-slate-900 text-white dark:bg-slate-700"
            onClick={()=>setIsOpen(!isOpen)}> 
            {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Mobile Overlay */}
        {isOpen && (
            <div onClick={() => setIsOpen(false)} className="fixed inset-0 z-40 bg-black/40 md:hidden"/>
        )}

        {/* Sidebar */}
        <aside className={`fixed inset-y-0 left-0 z-50 flex flex-col h-screen w-64 bg-white dark:bg-gray-900 border-r border-slate-600 dark:border-gray-700 transition-transform duration-300 
        md:translate-x-0 md:static ${isOpen?"translate-x-0":"-translate-x-full"}`}>
            {/* Logo */}
            <div className="flex h-16 border-b dark:border-gray-700 items-center pl-16 pr-6 md:pl-6">
                <h1 className="text-xl font-bold text-slate-600 dark:text-slate-200">
                    Job Tracker
                </h1>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-2 p-4">
                {navigationItems.map((item)=>{
                    const Icon = item.icon;

                    const isActive = item.href === activeHref;

                    return(
                        <Link
                        key = {item.href}
                        href={item.href}
                        onClick={()=>setIsOpen(false)}
                        className={`
                            flex items-center gap-3 rounded-lg px-4 py-3
                            text-sm font-medium transition-colors
                            ${
                                isActive
                                ? "bg-slate-900 text-white dark:bg-indigo-700"
                                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-gray-800"
                            }
                            `}
                        >
                            <Icon size={20} />
                            <span>{item.name}</span>
                        </Link>
                    )
                })}

                {/* Logout */}
                <div className="border-t dark:border-gray-700 p-4">
                    <button 
                        className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950"
                        type="button"
                        disabled={isPending}
                        onClick={() => logoutUser()}
                        >
                        <LogOut size={20}/>
                        {isPending ? "Logging out..." : "Logout"}
                    </button>
                    {error && <p role="alert" className="px-4 text-sm text-red-500">{error.message}</p>}
                </div>
            </nav>
        </aside>
        </>
    )
}