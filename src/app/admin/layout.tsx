import AdminHeader from '@/components/admin/header';
import AdminSidebar from '@/components/admin/sidebar';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Admin - FutureSkills Camp',
    description: 'Manage your FutureSkills Camp application.',
};

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-full min-h-screen font-body text-neutral dark:text-gray-200">
            <AdminSidebar />
            <main className="flex-1 flex flex-col">
                <AdminHeader />
                {children}
            </main>
        </div>
    );
}
