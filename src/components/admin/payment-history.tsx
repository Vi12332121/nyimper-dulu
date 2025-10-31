
import { Button } from "@/components/ui/button";

export default function PaymentHistory() {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-primary dark:text-white text-xl font-bold font-display mb-4">Riwayat Pembayaran</h2>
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
}
