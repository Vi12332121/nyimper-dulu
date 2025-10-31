
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';

const breadcrumbPaths: { [key: string]: { name: string, parent?: string } } = {
    '/admin': { name: 'Events & Camps' },
    '/admin/add-event': { name: 'Add New Event', parent: '/admin' },
    '/admin/registrations': { name: 'Registrations' },
    '/admin/registrations/[id]': { name: 'Liam Johnson', parent: '/admin/registrations' },
};


export default function AdminHeader() {
    const pathname = usePathname();
    
    const renderBreadcrumbs = () => {
        const crumbs = [];
        let currentPath = pathname;

        // Handle dynamic path
        const dynamicMatch = /^\/admin\/registrations\/\[id\]$/.exec(Object.keys(breadcrumbPaths).find(key => key.includes('[id]')) || '');
        if (dynamicMatch && pathname.startsWith('/admin/registrations/')) {
            const id = pathname.split('/').pop();
            // In a real app, you'd fetch the registrant name here based on the ID.
            // For now, we'll use a placeholder or the static name from the config.
            const dynamicPathConfig = breadcrumbPaths['/admin/registrations/[id]'];
             if (dynamicPathConfig) {
                crumbs.unshift({ path: pathname, name: dynamicPathConfig.name });
                currentPath = dynamicPathConfig.parent || '';
            }
        }
        
        let path = currentPath;
        while (path && breadcrumbPaths[path]) {
            crumbs.unshift({ path: path, name: breadcrumbPaths[path].name });
            path = breadcrumbPaths[path].parent || '';
        }
        
        // Add Admin base breadcrumb if not already present
        if (crumbs.length === 0 || crumbs[0].path !== '/admin') {
            const adminCrumb = { path: '/admin', name: 'Admin' };
            if(pathname !== '/admin') {
                 crumbs.unshift({ path: '/admin', name: 'Events & Camps' });
            }
        }


        return (
             <div className="flex flex-wrap items-center gap-2 font-display">
                <Link href="/admin" className="text-gray-500 dark:text-gray-400 text-sm font-medium leading-normal">Admin</Link>
                {crumbs.map((crumb, index) => {
                    const isLast = index === crumbs.length - 1;
                    return (
                        <span key={index} className="flex items-center gap-2">
                            <span className="text-gray-400 dark:text-gray-500 text-sm">/</span>
                            {isLast ? (
                                 <span className="text-neutral dark:text-white text-sm font-medium leading-normal">{crumb.name}</span>
                            ) : (
                                <Link href={crumb.path} className="text-gray-500 dark:text-gray-400 text-sm font-medium leading-normal">
                                    {crumb.name}
                                </Link>
                            )}
                        </span>
                    )
                })}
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

