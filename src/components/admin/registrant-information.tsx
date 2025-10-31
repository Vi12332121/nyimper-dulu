
export default function RegistrantInformation() {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-primary dark:text-white text-xl font-bold font-display mb-4">Informasi Pendaftar</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                <div><p className="text-gray-500 dark:text-gray-400">Nama Lengkap</p><p className="font-medium text-neutral dark:text-white">Liam Johnson</p></div>
                <div><p className="text-gray-500 dark:text-gray-400">Tanggal Lahir</p><p className="font-medium text-neutral dark:text-white">10 Mei 2010</p></div>
                <div><p className="text-gray-500 dark:text-gray-400">Alamat Email</p><p className="font-medium text-neutral dark:text-white">liam.j@email.com</p></div>
                <div><p className="text-gray-500 dark:text-gray-400">Nomor Telepon</p><p className="font-medium text-neutral dark:text-white">(555) 123-4567</p></div>
                <div className="md:col-span-2"><p className="text-gray-500 dark:text-gray-400">Alamat</p><p className="font-medium text-neutral dark:text-white">123 Innovation Drive, Techville, TX 75001</p></div>
                <div className="md:col-span-2 border-t border-gray-200 dark:border-gray-700 mt-2 pt-4">
                    <h3 className="text-primary dark:text-white text-base font-bold font-display mb-2">Kontak Darurat</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                        <div><p className="text-gray-500 dark:text-gray-400">Nama Kontak</p><p className="font-medium text-neutral dark:text-white">Sarah Johnson</p></div>
                        <div><p className="text-gray-500 dark:text-gray-400">Hubungan</p><p className="font-medium text-neutral dark:text-white">Ibu</p></div>
                        <div><p className="text-gray-500 dark:text-gray-400">Telepon Kontak</p><p className="font-medium text-neutral dark:text-white">(555) 987-6543</p></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
