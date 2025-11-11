
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { usePathname, useRouter } from 'next/navigation';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '../ui/sheet';
import AdminSidebar from './sidebar';

const breadcrumbPaths: { [key: string]: { name: string, parent?: string, parentName?: string, dynamic?: boolean } } = {
    '/admin': { name: 'Dasbor' },
    '/admin/events': { name: 'Acara & Camp', parent: '/admin', parentName: 'Dasbor' },
    '/admin/add-event': { name: 'Tambah Acara Baru', parent: '/admin/events', parentName: 'Acara & Camp' },
    '/admin/edit-event/[id]': { name: 'Ubah Acara', parent: '/admin/events', parentName: 'Acara & Camp', dynamic: true },
    '/admin/event-types': { name: 'Jenis Acara', parent: '/admin', parentName: 'Dasbor' },
    '/admin/event-types/edit/[id]': { name: 'Ubah Jenis Acara', parent: '/admin/event-types', parentName: 'Jenis Acara', dynamic: true },
    '/admin/registrations': { name: 'Pendaftaran', parent: '/admin', parentName: 'Dasbor' },
    '/admin/registrations/[id]': { name: 'Detail Pendaftaran', parent: '/admin/registrations', parentName: 'Pendaftaran', dynamic: true },
    '/admin/payment/[id]': { name: 'Pembayaran', parent: '/admin/registrations', parentName: 'Pendaftaran', dynamic: true },
    '/admin/users': { name: 'Pengguna', parent: '/admin', parentName: 'Dasbor' },
    '/admin/users/add': { name: 'Tambah Pengguna', parent: '/admin/users', parentName: 'Pengguna' },
    '/admin/blog': { name: 'Blog', parent: '/admin', parentName: 'Dasbor' },
    '/admin/blog/add': { name: 'Buat Postingan Baru', parent: '/admin/blog', parentName: 'Blog' },
    '/admin/blog/edit/[id]': { name: 'Ubah Postingan', parent: '/admin/blog', parentName: 'Blog', dynamic: true },
    '/admin/camp-stories': { name: 'Cerita Camp', parent: '/admin', parentName: 'Dasbor' },
    '/admin/camp-stories/add': { name: 'Tambah Cerita Camp', parent: '/admin/camp-stories', parentName: 'Cerita Camp' },
    '/admin/camp-stories/edit/[id]': { name: 'Ubah Cerita Camp', parent: '/admin/camp-stories', parentName: 'Cerita Camp', dynamic: true },
    '/admin/testimonials': { name: 'Testimoni', parent: '/admin', parentName: 'Dasbor' },
    '/admin/testimonials/add': { name: 'Tambah Testimoni', parent: '/admin/testimonials', parentName: 'Testimoni' },
    '/admin/testimonials/edit/[id]': { name: 'Ubah Testimoni', parent: '/admin/testimonials', parentName: 'Testimoni', dynamic: true },
    '/admin/settings': { name: 'Pengaturan', parent: '/admin', parentName: 'Dasbor' },
};


export default function AdminHeader() {
    const pathname = usePathname();
    
    const renderBreadcrumbs = () => {
        let currentPathKey = pathname;
        let finalCrumbName = '';

        // Find the matching breadcrumb config, including dynamic routes
        const matchingKey = Object.keys(breadcrumbPaths).find(key => {
            if (breadcrumbPaths[key].dynamic) {
                const basePath = key.split('/[id]')[0];
                return pathname.startsWith(basePath) && pathname.split('/').length === key.split('/').length;
            }
            return key === pathname;
        });

        if (matchingKey) {
            currentPathKey = matchingKey;
            const config = breadcrumbPaths[matchingKey];
            if (config.dynamic) {
                 // For dynamic routes like /registrations/[id], we use a generic name
                 // or could fetch the actual name if needed.
                 // For now, using the config name is fine.
                 finalCrumbName = config.name;
            }
        }
        
        let crumbs: {path: string, name: string}[] = [];
        let currentConfig = breadcrumbPaths[currentPathKey];

        while (currentConfig) {
            let name = currentConfig.name;
            if(finalCrumbName && crumbs.length === 0){
                name = finalCrumbName;
            }
            crumbs.unshift({ path: currentPathKey.split('/[id]')[0], name: name });
            
            if (currentConfig.parent && breadcrumbPaths[currentConfig.parent]) {
                 currentPathKey = currentConfig.parent;
                 currentConfig = breadcrumbPaths[currentPathKey];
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
            </div>
        </header>
    );
}
