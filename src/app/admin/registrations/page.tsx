
import RegistrationsActions from "@/components/admin/registrations-actions";
import RegistrationsFilter from "@/components/admin/registrations-filter";
import RegistrationsTable from "@/components/admin/registrations-table";

export default function RegistrationsPage() {
    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-primary dark:text-white text-3xl font-extrabold leading-tight tracking-[-0.033em] font-display">Kelola Pendaftaran</h1>
                        <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Lihat, filter, dan kelola semua pendaftaran acara.</p>
                    </div>
                    <button className="flex items-center justify-center h-11 px-6 rounded-lg bg-accent-1 text-primary text-sm font-bold gap-2 hover:opacity-90 transition-opacity">
                        <span className="material-symbols-outlined text-sm">download</span>
                        <span>Ekspor Semua</span>
                    </button>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                    <RegistrationsFilter />
                    <div className="overflow-x-auto">
                        <RegistrationsTable />
                    </div>
                    <RegistrationsActions />
                </div>
            </div>
        </div>
    );
}
