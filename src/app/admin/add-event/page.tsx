
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function AddEventPage() {
    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="max-w-4xl mx-auto">
                <div className="flex flex-col gap-2 mb-8">
                    <h1 className="text-primary dark:text-white text-3xl font-extrabold leading-tight tracking-[-0.033em] font-display">Tambah Acara / Camp Baru</h1>
                    <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Isi detail di bawah ini untuk membuat daftar acara atau kamp baru.</p>
                </div>
                <form className="space-y-8">
                    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 space-y-6">
                        <h2 className="text-xl font-bold text-primary dark:text-white font-display">Detail Acara</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="event-name">Nama Acara</Label>
                                <Input id="event-name" placeholder="cth. Summer Coding Camp" type="text" />
                            </div>
                            <div className="md:col-span-2">
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="event-description">Deskripsi Lengkap</Label>
                                <Textarea id="event-description" placeholder="Berikan deskripsi lengkap tentang acara..." rows={5}></Textarea>
                            </div>
                            <div>
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="start-date">Tanggal Mulai</Label>
                                <Input id="start-date" type="date" />
                            </div>
                            <div>
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="end-date">Tanggal Selesai</Label>
                                <Input id="end-date" type="date" />
                            </div>
                            <div>
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="duration">Durasi</Label>
                                <Input id="duration" placeholder="cth. 5 Hari, 9 pagi - 4 sore" type="text" />
                            </div>
                            <div>
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="location">Lokasi</Label>
                                <Input id="location" placeholder="cth. Online atau Innovation Hub" type="text" />
                            </div>
                            <div>
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="max-capacity">Kapasitas Maksimum</Label>
                                <Input id="max-capacity" placeholder="50" type="number" />
                            </div>
                            <div>
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="instructors">Instruktur yang Dibutuhkan</Label>
                                <Input id="instructors" placeholder="2" type="number" />
                            </div>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 space-y-6">
                        <h2 className="text-xl font-bold text-primary dark:text-white font-display">Pendaftaran &amp; Harga</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="reg-open-date">Pembukaan Pendaftaran</Label>
                                <Input id="reg-open-date" type="datetime-local" />
                            </div>
                            <div>
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="reg-close-date">Penutupan Pendaftaran</Label>
                                <Input id="reg-close-date" type="datetime-local" />
                            </div>
                            <div className="md:col-span-2">
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="price">Harga ($)</Label>
                                <div className="relative">
                                    <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">$</span>
                                    <Input className="pl-7" id="price" placeholder="499.00" type="number" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 space-y-6">
                        <h2 className="text-xl font-bold text-primary dark:text-white font-display">Kategorisasi</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="event-type">Jenis / Kategori Acara</Label>
                                <Select>
                                    <SelectTrigger id="event-type">
                                        <SelectValue placeholder="Pilih kategori" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="coding-camp">Coding Camp</SelectItem>
                                        <SelectItem value="leadership-workshop">Workshop Kepemimpinan</SelectItem>
                                        <SelectItem value="bootcamp">Bootcamp</SelectItem>
                                        <SelectItem value="design-sprint">Design Sprint</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="event-tags">Tag</Label>
                                <Input id="event-tags" placeholder="cth. Musim Panas, Pemula (dipisahkan koma)" type="text" />
                                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Pisahkan tag dengan koma.</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-end items-center gap-4 pt-4">
                        <Button variant="outline" className="text-accent-2 border-accent-2/50 hover:bg-accent-2/10 hover:text-accent-2" type="button">
                            <span>Batal</span>
                        </Button>
                        <Button className="bg-accent-1 text-primary gap-2 text-sm font-bold hover:opacity-90 transition-opacity" type="submit">
                            <span className="material-symbols-outlined fill text-lg">add_circle</span>
                            <span className="truncate">Buat Acara</span>
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
