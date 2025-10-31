
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';

const breadcrumbPaths: { [key: string]: { name: string, parent?: string } } = {
    '/admin': { name: 'Events & Camps' },
    '/admin/add-event': { name: 'Add New Event', parent: '/admin' },
    '/admin/registrations': { name: 'Registrations' },
};


export default function AdminHeader() {
    const pathname = usePathname();
    const currentPath = breadcrumbPaths[pathname];

    const renderBreadcrumbs = () => {
        const crumbs = [];
        let path = pathname;
        
        while (path && breadcrumbPaths[path]) {
            crumbs.unshift({ path: path, name: breadcrumbPaths[path].name });
            path = breadcrumbPaths[path].parent || '';
        }

        return (
             <div className="flex flex-wrap items-center gap-2 font-display">
                <Link href="/admin" className="text-gray-500 dark:text-gray-400 text-sm font-medium leading-normal">Admin</Link>
                {crumbs.map((crumb, index) => (
                    <span key={index} className="flex items-center gap-2">
                        <span className="text-gray-400 dark:text-gray-500 text-sm">/</span>
                        {index === crumbs.length - 1 ? (
                             <span className="text-neutral dark:text-white text-sm font-medium leading-normal">{crumb.name}</span>
                        ) : (
                            <Link href={crumb.path} className="text-gray-500 dark:text-gray-400 text-sm font-medium leading-normal">
                                {crumb.name}
                            </Link>
                        )}
                    </span>
                ))}
            </div>
        )
    };

    return (
        <header className="flex justify-between items-center gap-4 px-8 py-4 bg-white dark:bg-background-dark border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-4">
                {renderBreadcrumbs()}
            </div>
            <div className="flex items-center gap-4">
                <button className="p-2 text-gray-500 dark:text-gray-400 hover:text-neutral dark:hover:text-white">
                    <span className="material-symbols-outlined">notifications</span>
                </button>
                {pathname === '/admin' && (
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
