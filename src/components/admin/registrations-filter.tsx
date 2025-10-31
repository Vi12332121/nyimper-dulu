
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function RegistrationsFilter() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="relative">
                <span className="material-symbols-outlined text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 text-sm">search</span>
                <Input className="pl-9" placeholder="Cari pendaftar..." type="text" />
            </div>
            <div>
                <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Semua Acara/Camp" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">Semua Acara/Camp</SelectItem>
                        <SelectItem value="coding-camp">Summer Coding Camp</SelectItem>
                        <SelectItem value="robotics-workshop">Advanced Robotics Workshop</SelectItem>
                        <SelectItem value="leadership-bootcamp">Leadership Bootcamp</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div>
                <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Status Apapun" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="any">Status Apapun</SelectItem>
                        <SelectItem value="pending">Tertunda</SelectItem>
                        <SelectItem value="approved">Disetujui</SelectItem>
                        <SelectItem value="denied">Ditolak</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div>
                <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Status Pembayaran Apapun" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="any">Status Pembayaran Apapun</SelectItem>
                        <SelectItem value="paid">Lunas</SelectItem>
                        <SelectItem value="unpaid">Belum Lunas</SelectItem>
                        <SelectItem value="refunded">Dikembalikan</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
    );
}
