import UserDashboardHeader from '@/components/dashboard/header';
import UserDashboardSidebar from '@/components/dashboard/sidebar';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Dasbor Pengguna - FutureSkills Camp',
    description: 'Kelola pendaftaran dan pengaturan akun Anda di FutureSkills Camp.',
};

export default function UserDashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen font-body text-neutral dark:text-gray-200 bg-gray-50 dark:bg-background-dark">
            <UserDashboardSidebar />
            <main className="flex-1 flex flex-col md:ml-64">
                <UserDashboardHeader />
                {children}
            </main>
        </div>
    );
}
