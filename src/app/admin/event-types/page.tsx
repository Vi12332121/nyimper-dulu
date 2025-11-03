
export default function AdminEventTypesPage() {
    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="flex flex-wrap justify-between items-center gap-3 pb-6 font-display">
                <div className="flex min-w-72 flex-col gap-2">
                    <p className="text-primary dark:text-white text-3xl font-extrabold leading-tight tracking-[-0.033em]">Jenis Acara</p>
                    <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Kelola semua jenis acara untuk organisasi Anda.</p>
                </div>
            </div>
            {/* Table or list of event types will go here */}
            <div className="text-center py-10 text-gray-500 border border-dashed rounded-lg">
                <p>Manajemen Jenis Acara akan segera hadir.</p>
            </div>
        </div>
    );
}
