
import {
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const RegistrantInformation = () => {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-primary dark:text-white text-lg font-bold font-display mb-4">Informasi Pendaftar</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                <div><p className="text-gray-500 dark:text-gray-400">Nama Lengkap</p><p className="font-medium text-neutral dark:text-white">Liam Johnson</p></div>
                <div><p className="text-gray-500 dark:text-gray-400">Tanggal Lahir</p><p className="font-medium text-neutral dark:text-white">10 Mei 2010</p></div>
                <div><p className="text-gray-500 dark:text-gray-400">Alamat Email</p><p className="font-medium text-neutral dark:text-white">liam.j@email.com</p></div>
                <div><p className="text-gray-500 dark:text-gray-400">Nomor Telepon</p><p className="font-medium text-neutral dark:text-white">(555) 123-4567</p></div>
                <div className="md:col-span-2"><p className="text-gray-500 dark:text-gray-400">Alamat</p><p className="font-medium text-neutral dark:text-white">123 Innovation Drive, Techville, TX 75001</p></div>
                <div className="md:col-span-2 border-t border-gray-200 dark:border-gray-700 mt-2 pt-4">
                    <h4 className="text-primary dark:text-white text-base font-bold font-display mb-2">Kontak Darurat</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                        <div><p className="text-gray-500 dark:text-gray-400">Nama Kontak</p><p className="font-medium text-neutral dark:text-white">Sarah Johnson</p></div>
                        <div><p className="text-gray-500 dark:text-gray-400">Hubungan</p><p className="font-medium text-neutral dark:text-white">Ibu</p></div>
                        <div><p className="text-gray-500 dark:text-gray-400">Telepon Kontak</p><p className="font-medium text-neutral dark:text-white">(555) 987-6543</p></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const EventDetails = () => {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-primary dark:text-white text-lg font-bold font-display mb-4">Detail Acara & Camp</h3>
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
};

const RegistrationStatus = () => {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-primary dark:text-white text-lg font-bold font-display mb-4">Status Pendaftaran</h3>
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
                 <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t dark:border-gray-700">
                        <Button className="bg-accent-1 text-primary gap-2 text-sm font-bold hover:opacity-90 transition-opacity">
                            <span className="material-symbols-outlined text-sm">edit</span>
                            <span>Perbarui Status</span>
                        </Button>
                        <Button variant="destructive" className="text-white gap-2 text-sm font-bold hover:opacity-90 transition-opacity">
                            <span className="material-symbols-outlined text-sm">cancel</span>
                            <span>Batalkan Pendaftaran</span>
                        </Button>
                    </div>
            </div>
        </div>
    );
};

const PaymentHistory = () => {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-primary dark:text-white text-lg font-bold font-display mb-4">Riwayat Pembayaran</h3>
            <div className="overflow-x-auto text-sm">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b dark:border-gray-700">
                            <th className="py-2 text-gray-500 dark:text-gray-400 font-medium">Tanggal</th>
                            <th className="py-2 text-gray-500 dark:text-gray-400 font-medium">Jumlah</th>
                            <th className="py-2 text-gray-500 dark:text-gray-400 font-medium">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="py-2 font-medium">15 Juni 2023</td>
                            <td className="py-2 font-medium">$1,200.00</td>
                            <td className="py-2"><span className="text-green-600 dark:text-green-400 font-medium">Selesai</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className="border-t border-gray-200 dark:border-gray-700 mt-4 pt-4 flex justify-between font-bold">
                <span>Total Dibayar</span>
                <span>$1,200.00</span>
            </div>
            <Button variant="outline" className="w-full mt-4 gap-2 font-bold">
                <span className="material-symbols-outlined text-sm">receipt_long</span>
                <span>Lihat Faktur</span>
            </Button>
            <Button variant="destructive" className="w-full mt-2 gap-2 text-sm font-bold bg-accent-2/10 text-accent-2 border-accent-2/20 hover:bg-accent-2/20">
                <span className="material-symbols-outlined text-sm">credit_card</span>
                <span>Proses Pengembalian Dana</span>
            </Button>
        </div>
    );
};


export default function RegistrantDetailDialog({ registrant }: { registrant: any }) {
    return (
        <DialogContent className="max-w-4xl">
            <DialogHeader>
                <DialogTitle className="font-display text-2xl">Detail Pendaftaran</DialogTitle>
                <DialogDescription>ID Pendaftaran: #{registrant.id}</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 py-4 max-h-[70vh] overflow-y-auto">
                <div className="lg:col-span-2 flex flex-col gap-8">
                    <RegistrantInformation />
                    <EventDetails />
                </div>
                <div className="lg:col-span-1 flex flex-col gap-8">
                    <RegistrationStatus />
                    <PaymentHistory />
                </div>
            </div>
        </DialogContent>
    );
}

