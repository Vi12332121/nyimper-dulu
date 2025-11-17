'use client';

import { useEffect } from 'react';
import AdminHeader from '@/components/admin/header';
import AdminSidebar from '@/components/admin/sidebar';
import type { Metadata } from 'next';
import { useUser } from '@/firebase';
import { useRouter, usePathname } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';

// Metadata is now static as it cannot be used in a client component
// export const metadata: Metadata = {
//     title: 'Admin - FutureSkills Camp',
//     description: 'Kelola aplikasi FutureSkills Camp Anda.',
// };

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, isUserLoading } = useUser();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (!isUserLoading) {
            // If not loading and no user, redirect to admin login
            // Allow access to the login page itself
            if (!user && pathname !== '/admin/login') {
                router.replace('/admin/login');
            }
        }
    }, [user, isUserLoading, router, pathname]);

    // If it's the login page, render it without the main layout
    if (pathname === '/admin/login') {
        return <>{children}</>;
    }
    
    // While checking auth state, show a loading skeleton
    if (isUserLoading) {
        return (
            <div className="min-h-screen font-body text-neutral dark:text-gray-200">
                <div className="fixed inset-y-0 left-0 w-64 z-50 hidden md:flex p-4">
                    <Skeleton className="h-full w-full" />
                </div>
                <main className="flex-1 flex flex-col md:ml-64">
                    <Skeleton className="h-20" />
                    <div className="p-8">
                        <Skeleton className="h-96 w-full" />
                    </div>
                </main>
            </div>
        )
    }

    // If user is authenticated and not on login page, show the admin layout
    if (user) {
        return (
            <div className="min-h-screen font-body text-neutral dark:text-gray-200">
                <AdminSidebar />
                <main className="flex-1 flex flex-col md:ml-64">
                    <AdminHeader />
                    {children}
                </main>
            </div>
        );
    }
    
    // Return null or a loader while redirecting
    return null;
}
