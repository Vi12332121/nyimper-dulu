
import UsersTable from '@/components/admin/users-table';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function AdminUsersPage() {
    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="flex flex-wrap justify-between items-center gap-3 pb-6 font-display">
                <div className="flex min-w-72 flex-col gap-2">
                    <p className="text-primary dark:text-white text-3xl font-extrabold leading-tight tracking-[-0.033em]">Pengguna</p>
                    <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Kelola pengguna dan peran dalam organisasi Anda.</p>
                </div>
                 <Button asChild className="bg-accent-1 text-primary gap-2 text-sm font-bold hover:opacity-90 transition-opacity">
                    <Link href="/admin/users/add">
                        <span className="material-symbols-outlined fill text-lg">add_circle</span>
                        <span className="truncate">Tambah Pengguna</span>
                    </Link>
                </Button>
            </div>
            <UsersTable />
        </div>
    );
}
