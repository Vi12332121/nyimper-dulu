
import AdminHeader from '@/components/admin/header';
import AdminSidebar from '@/components/admin/sidebar';
import type { Metadata } from 'next';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
    title: 'Admin - FutureSkills Camp',
    description: 'Kelola aplikasi FutureSkills Camp Anda.',
};

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-full min-h-screen font-body text-neutral dark:text-gray-200">
            <div className="hidden md:flex">
                <AdminSidebar />
            </div>
            <main className="flex-1 flex flex-col">
                <AdminHeader />
                {children}
            </main>
        </div>
    );
}
