import Sidebar from "@/components/layout/Sidebar";
import { Suspense } from "react";

export default function DashboardLayout({children}: {children: React.ReactNode}){
    return(
        <div className="flex h-screen overflow-hidden bg-white dark:bg-gray-900">
            {/* usePathname is unknown while prerendering dynamic routes such as /applications/[id] */}
            <Suspense fallback={<div className="hidden md:block w-64 shrink-0 border-r border-slate-600 dark:border-gray-700"/>}>
                <Sidebar/>
            </Suspense>
            <main className="p-4 pt-16 md:pt-4 flex-1 overflow-scroll">{children}</main>
        </div>
    )
}