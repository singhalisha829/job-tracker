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

// Sidebar calls usePathname() to highlight the active link, 
// and your app has cacheComponents: true in next.config.ts.

// With that setting, Next.js prerenders as much of each page 
// as it can at build time. That causes a problem on one of your routes:

// /applications/[id]: the id isn't known until someone requests the page,
//  and you have no generateStaticParams. 
// The pathname is therefore unknown at build time, and usePathname() suspends.