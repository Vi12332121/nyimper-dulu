
export default function EventDetails() {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-primary dark:text-white text-xl font-bold font-display mb-4">Detail Acara & Camp</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                <div><p className="text-gray-500 dark:text-gray-400">Nama Acara/Camp</p><p className="font-medium text-neutral dark:text-white">Summer Coding Camp</p></div>
                <div><p className="text-gray-500 dark:text-gray-400">Tanggal Acara</p><p className="font-medium text-neutral dark:text-white">15 Juli - 26 Juli 2024</p></div>
                <div className="md:col-span-2"><p className="text-gray-500 dark:text-gray-400">Opsi yang Dipilih</p>
                    <ul className="list-disc list-inside mt-1 font-medium text-neutral dark:text-white">
                        <li>Workshop: Python untuk Pemula</li>
                        <li>Akomodasi: Asrama di Tempat</li>
                        <li>Paket Makan: Papan Penuh</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
