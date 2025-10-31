
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";


const MetricCard = ({ title, value, change, changeType, isPrimary = false }: { title: string, value: string, change: string, changeType: 'increase' | 'decrease' | 'neutral-up' | 'neutral-down', isPrimary?: boolean }) => {
    const changeIcon = changeType === 'increase' ? 'arrow_upward' : (changeType === 'decrease' ? 'arrow_downward' : (changeType === 'neutral-up' ? 'check_circle' : 'pending'));
    const changeColor = changeType === 'increase' ? 'text-accent-1' : (changeType === 'decrease' ? 'text-accent-2' : (changeType === 'neutral-up' ? 'text-green-500' : 'text-amber-500'));

    if (isPrimary) {
        return (
            <div className="bg-primary text-white rounded-lg p-6 flex flex-col gap-2">
                <p className="text-sm text-white/80">{title}</p>
                <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold font-display">{value}</span>
                    <div className={`flex items-center text-sm font-bold ${changeColor}`}>
                        <span className="material-symbols-outlined text-sm">{changeIcon}</span>
                        <span>{change}</span>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 flex flex-col gap-2">
            <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
            <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold font-display text-primary dark:text-white">{value}</span>
                <div className={`flex items-center text-sm font-bold ${changeColor}`}>
                    <span className="material-symbols-outlined text-sm">{changeIcon}</span>
                    <span>{change}</span>
                </div>
            </div>
        </div>
    )
}

const FunnelStep = ({ value, title, description, isFinal = false }: { value: string, title: string, description: string, isFinal?: boolean }) => (
    <div className="flex flex-col items-center text-center">
        <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-3 ${isFinal ? 'bg-accent-1/20 dark:bg-accent-1/10' : 'bg-primary/10 dark:bg-white/10'}`}>
            <span className="text-primary dark:text-white text-3xl font-bold font-display">{value}</span>
        </div>
        <h3 className="font-bold text-neutral dark:text-white">{title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
    </div>
);

const ProgressBar = ({ label, percentage }: { label: string, percentage: number }) => (
    <div className="flex justify-between items-center gap-4">
        <p className="font-medium text-neutral dark:text-white">{label}</p>
        <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
            <div className="bg-accent-1 h-2.5 rounded-full" style={{ width: `${percentage}%` }}></div>
        </div>
        <p className="font-bold text-primary dark:text-white w-12 text-right">{percentage}%</p>
    </div>
);


export default function AdminDashboardPage() {
    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-wrap items-center gap-4 mb-8">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" className="flex items-center gap-2 h-10 px-4 rounded-lg border-2 border-accent-1 bg-accent-1/10 text-primary dark:text-white text-sm font-bold">
                                <span className="material-symbols-outlined text-sm">event</span>
                                <span>Camp IT</span>
                                <span className="material-symbols-outlined text-sm">expand_more</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuItem>Semua Camp</DropdownMenuItem>
                            <DropdownMenuItem>Camp IT</DropdownMenuItem>
                            <DropdownMenuItem>Camp Kepemimpinan</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" className="flex items-center gap-2 h-10 px-4">
                                <span className="material-symbols-outlined text-sm">date_range</span>
                                <span>30 Hari Terakhir</span>
                                <span className="material-symbols-outlined text-sm">expand_more</span>
                            </Button>
                        </DropdownMenuTrigger>
                         <DropdownMenuContent>
                            <DropdownMenuItem>7 Hari Terakhir</DropdownMenuItem>
                            <DropdownMenuItem>30 Hari Terakhir</DropdownMenuItem>
                            <DropdownMenuItem>90 Hari Terakhir</DropdownMenuItem>
                            <DropdownMenuItem>Semua Waktu</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" className="flex items-center gap-2 h-10 px-4">
                                <span className="material-symbols-outlined text-sm">public</span>
                                <span>Semua Saluran</span>
                                <span className="material-symbols-outlined text-sm">expand_more</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuItem>Semua Saluran</DropdownMenuItem>
                            <DropdownMenuItem>Situs Web</DropdownMenuItem>
                            <DropdownMenuItem>Media Sosial</DropdownMenuItem>
                             <DropdownMenuItem>Langsung</DropdownMenuItem>
                             <DropdownMenuItem>Rujukan</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <Button className="bg-primary text-white text-sm font-bold gap-2 hover:opacity-90 transition-opacity">
                        <span className="material-symbols-outlined text-sm">filter_alt</span>
                        <span>Terapkan Filter</span>
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <MetricCard title="Pendaftaran Camp IT" value="618" change="15.2%" changeType="increase" isPrimary />
                    <MetricCard title="Konversi Camp IT" value="71%" change="3.1%" changeType="increase" />
                    <MetricCard title="Total Pembayaran (Camp IT)" value="582" change="94%" changeType="neutral-up" />
                    <MetricCard title="Pembayaran Tertunda" value="36" change="6%" changeType="neutral-down" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                        <h2 className="text-primary dark:text-white text-xl font-bold font-display mb-4">Corong Pendaftaran Camp IT</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            <FunnelStep value="1,560" title="Mulai Pendaftaran" description="Pengguna yang memulai formulir." />
                            <FunnelStep value="870" title="Info Dikirim" description="Mencapai tahap pembayaran." />
                            <FunnelStep value="618" title="Selesai" description="Berhasil terdaftar." isFinal />
                        </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                        <h2 className="text-primary dark:text-white text-xl font-bold font-display mb-4">Demografi Pendaftar IT</h2>
                        <div className="space-y-4 text-sm">
                            <div className="flex justify-between items-center"><p className="font-medium text-neutral dark:text-white">Rata-rata Usia</p><p className="font-bold text-primary dark:text-white">15.2 thn</p></div>
                            <div className="flex justify-between items-center"><p className="font-medium text-neutral dark:text-white">Jenis Kelamin (P/W)</p><p className="font-bold text-primary dark:text-white">72% / 28%</p></div>
                            <div className="flex justify-between items-center"><p className="font-medium text-neutral dark:text-white">Lokasi Teratas</p><p className="font-bold text-primary dark:text-white">California, AS</p></div>
                            <div className="flex justify-between items-center"><p className="font-medium text-neutral dark:text-white">Baru vs. Kembali</p><p className="font-bold text-primary dark:text-white">65% / 35%</p></div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                        <h2 className="text-primary dark:text-white text-xl font-bold font-display mb-4">Konversi berdasarkan Camp IT</h2>
                        <div className="space-y-4 text-sm">
                            <ProgressBar label="Python untuk Pemula" percentage={82} />
                            <ProgressBar label="Web Dev Bootcamp" percentage={75} />
                            <ProgressBar label="AI & Machine Learning" percentage={68} />
                            <ProgressBar label="Pengantar Keamanan Siber" percentage={59} />
                        </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                        <h2 className="text-primary dark:text-white text-xl font-bold font-display mb-4">Pendaftaran berdasarkan Sumber (Camp IT)</h2>
                        <div className="space-y-4 text-sm">
                            <div className="flex justify-between items-center gap-4"><p className="font-medium text-neutral dark:text-white">Situs Web</p><p className="font-bold text-primary dark:text-white">321 (52.0%)</p></div>
                            <div className="flex justify-between items-center gap-4"><p className="font-medium text-neutral dark:text-white">Media Sosial</p><p className="font-bold text-primary dark:text-white">155 (25.1%)</p></div>
                            <div className="flex justify-between items-center gap-4"><p className="font-medium text-neutral dark:text-white">Langsung</p><p className="font-bold text-primary dark:text-white">88 (14.2%)</p></div>
                            <div className="flex justify-between items-center gap-4"><p className="font-medium text-neutral dark:text-white">Rujukan</p><p className="font-bold text-primary dark:text-white">54 (8.7%)</p></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
