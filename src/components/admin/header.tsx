
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '../ui/sheet';
import AdminSidebar from './sidebar';

const breadcrumbPaths: { [key: string]: { name: string, parent?: string, parentName?: string } } = {
    '/admin': { name: 'Dasbor' },
    '/admin/events': { name: 'Acara & Camp', parent: '/admin', parentName: 'Dasbor' },
    '/admin/add-event': { name: 'Tambah Acara Baru', parent: '/admin/events', parentName: 'Acara & Camp' },
    '/admin/edit-event/[id]': { name: 'Ubah Acara', parent: '/admin/events', parentName: 'Acara & Camp' },
    '/admin/event-types': { name: 'Jenis Acara', parent: '/admin', parentName: 'Dasbor' },
    '/admin/event-types/edit/[id]': { name: 'Ubah Jenis Acara', parent: '/admin/event-types', parentName: 'Jenis Acara' },
    '/admin/registrations': { name: 'Pendaftaran', parent: '/admin', parentName: 'Dasbor' },
    '/admin/registrations/[id]': { name: 'Liam Johnson', parent: '/admin/registrations', parentName: 'Pendaftaran' },
    '/admin/users': { name: 'Pengguna', parent: '/admin', parentName: 'Dasbor' },
    '/admin/blog': { name: 'Blog', parent: '/admin', parentName: 'Dasbor' },
    '/admin/blog/add': { name: 'Buat Postingan Baru', parent: '/admin/blog', parentName: 'Blog' },
    '/admin/blog/edit/[id]': { name: 'Ubah Postingan', parent: '/admin/blog', parentName: 'Blog' },
    '/admin/camp-stories': { name: 'Cerita Camp', parent: '/admin', parentName: 'Dasbor' },
    '/admin/camp-stories/add': { name: 'Tambah Cerita Camp', parent: '/admin/camp-stories', parentName: 'Cerita Camp' },
    '/admin/camp-stories/edit/[id]': { name: 'Ubah Cerita Camp', parent: '/admin/camp-stories', parentName: 'Cerita Camp' },
    '/admin/settings': { name: 'Pengaturan', parent: '/admin', parentName: 'Dasbor' },
};


export default function AdminHeader() {
    const pathname = usePathname();
    
    const renderBreadcrumbs = () => {
        const crumbs: {path: string, name: string}[] = [];
        let currentPathKey = pathname;
        
        if (pathname.startsWith('/admin/registrations/')) {
             currentPathKey = '/admin/registrations/[id]';
        }

        if (pathname.startsWith('/admin/edit-event/')) {
            currentPathKey = '/admin/edit-event/[id]';
        }
        
        if (pathname.startsWith('/admin/event-types/edit/')) {
            currentPathKey = '/admin/event-types/edit/[id]';
        }
        
         if (pathname.startsWith('/admin/blog/edit/')) {
            currentPathKey = '/admin/blog/edit/[id]';
        }

        if (pathname.startsWith('/admin/camp-stories/edit/')) {
            currentPathKey = '/admin/camp-stories/edit/[id]';
        }

        let currentConfig = breadcrumbPaths[currentPathKey];

        while (currentConfig) {
            crumbs.unshift({ path: currentPathKey, name: currentConfig.name });
            if (currentConfig.parent && currentConfig.parentName) {
                 crumbs.unshift({ path: currentConfig.parent, name: currentConfig.parentName });
                 currentConfig = breadcrumbPaths[currentConfig.parent];
                 if(currentConfig && currentConfig.parent) {
                    currentPathKey = currentConfig.parent;
                    currentConfig = breadcrumbPaths[currentConfig.parent];
                 } else {
                     break;
                 }
            } else {
                break;
            }
        }
        
        if (crumbs.length > 0 && crumbs[0].path !== '/admin' ) {
             crumbs.unshift({ path: '/admin', name: 'Admin' });
        } else if (crumbs.length === 0 && pathname.startsWith('/admin')) {
             crumbs.unshift({ path: '/admin', name: 'Admin' });
        }


        return (
             <div className="flex flex-wrap items-center gap-2 font-display">
                {crumbs.map((crumb, index) => {
                    const isLast = index === crumbs.length - 1;
                    return (
                        <span key={index} className="flex items-center gap-2">
                            {index > 0 && <span className="text-gray-400 dark:text-gray-500 text-sm">/</span>}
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
        <header className="sticky top-0 z-30 flex justify-between items-center gap-4 px-4 sm:px-8 py-4 bg-white dark:bg-background-dark border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-4">
                <div className="md:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <span className="material-symbols-outlined">menu</span>
                                <span className="sr-only">Buka menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="p-0 w-64 bg-primary text-white">
                             <AdminSidebar isMobile={true} />
                        </SheetContent>
                    </Sheet>
                </div>
                {pathname === '/admin' ? <h1 className="text-primary dark:text-white text-2xl sm:text-3xl font-extrabold leading-tight tracking-[-0.033em] font-display">Dasbor</h1> : renderBreadcrumbs()}
            </div>
            <div className="flex items-center gap-4">
                <button className="p-2 text-gray-500 dark:text-gray-400 hover:text-neutral dark:hover:text-white">
                    <span className="material-symbols-outlined">notifications</span>
                </button>
                 {pathname === '/admin/users' && (
                    <Button asChild className="bg-accent-1 text-primary gap-2 text-sm font-bold hover:opacity-90 transition-opacity hidden sm:flex">
                        <Link href="/admin/add-user">
                            <span className="material-symbols-outlined fill text-lg">add_circle</span>
                            <span className="truncate">Tambah Pengguna</span>
                        </Link>
                    </Button>
                )}
            </div>
        </header>
    );
}
