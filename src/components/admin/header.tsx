
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';

export default function AdminHeader() {
    const pathname = usePathname();
    const isAddEventPage = pathname === '/admin/add-event';

    return (
        <header className="flex justify-between items-center gap-4 px-8 py-4 bg-white dark:bg-background-dark border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-4">
                <div className="flex flex-wrap items-center gap-2 font-display">
                    <Link href="/admin" className="text-gray-500 dark:text-gray-400 text-sm font-medium leading-normal">Admin</Link>
                    <span className="text-gray-400 dark:text-gray-500 text-sm">/</span>
                    {isAddEventPage ? (
                        <>
                            <Link href="/admin" className="text-gray-500 dark:text-gray-400 text-sm font-medium leading-normal">Events &amp; Camps</Link>
                            <span className="text-gray-400 dark:text-gray-500 text-sm">/</span>
                            <span className="text-neutral dark:text-white text-sm font-medium leading-normal">Add New Event</span>
                        </>
                    ) : (
                        <span className="text-neutral dark:text-white text-sm font-medium leading-normal">Events &amp; Camps</span>
                    )}
                </div>
            </div>
            <div className="flex items-center gap-4">
                {!isAddEventPage && (
                    <div className="relative">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                        <input className="h-10 w-64 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary focus:border-transparent dark:text-white" placeholder="Search events..." type="search" />
                    </div>
                )}
                <button className="p-2 text-gray-500 dark:text-gray-400 hover:text-neutral dark:hover:text-white">
                    <span className="material-symbols-outlined">notifications</span>
                </button>
                {!isAddEventPage && (
                    <Button asChild className="bg-accent-1 text-primary gap-2 text-sm font-bold hover:opacity-90 transition-opacity">
                        <Link href="/admin/add-event">
                            <span className="material-symbols-outlined fill text-lg">add_circle</span>
                            <span className="truncate">Add New Event/Camp</span>
                        </Link>
                    </Button>
                )}
            </div>
        </header>
    );
}
