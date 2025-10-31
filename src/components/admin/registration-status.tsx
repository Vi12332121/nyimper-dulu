
export default function RegistrationStatus() {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-primary dark:text-white text-xl font-bold font-display mb-4">Status Pendaftaran</h2>
            <div className="flex flex-col gap-4 text-sm">
                <div className="flex justify-between items-center">
                    <p className="text-gray-500 dark:text-gray-400">Status</p>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">Tertunda</span>
                </div>
                <div className="flex justify-between items-center">
                    <p className="text-gray-500 dark:text-gray-400">Status Pembayaran</p>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Lunas</span>
                </div>
                <div className="flex justify-between items-center">
                    <p className="text-gray-500 dark:text-gray-400">Tanggal Pendaftaran</p>
                    <p className="font-medium text-neutral dark:text-white">15 Juni 2023</p>
                </div>
            </div>
        </div>
    );
}
