
import {
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import Image from "next/image";
import { useFirestore } from "@/firebase";
import { useToast } from "@/hooks/use-toast";
import { doc, updateDoc } from "firebase/firestore";
import { FirestorePermissionError, errorEmitter } from "@/firebase";

const statusClasses: { [key: string]: string } = {
    'pending-payment': "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
    'pending-confirmation': "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
    'confirmed': "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    'waitlisted': "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    'cancelled': "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
};

const paymentStatusClasses: { [key: string]: string } = {
    unpaid: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
    processing: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
    paid: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    refunded: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
};

const getStatusColor = (status: string) => statusClasses[status] || "bg-gray-200 text-gray-700";
const getPaymentStatusColor = (status: string) => paymentStatusClasses[status] || "bg-gray-200 text-gray-700";


const RegistrantInformationSection = ({ registrant }: { registrant: any }) => {
    return (
        <>
            <h3 className="text-primary dark:text-white text-lg font-bold font-display mb-4">Informasi Pendaftar</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                <div><p className="text-gray-500 dark:text-gray-400">Nama Siswa</p><p className="font-medium text-neutral dark:text-white">{registrant.studentName}</p></div>
                <div><p className="text-gray-500 dark:text-gray-400">Tanggal Lahir</p><p className="font-medium text-neutral dark:text-white">{new Date(registrant.studentDob).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p></div>
                <div><p className="text-gray-500 dark:text-gray-400">Asal Sekolah</p><p className="font-medium text-neutral dark:text-white">{registrant.studentSchool || 'N/A'}</p></div>
                <div><p className="text-gray-500 dark:text-gray-400">Kelas</p><p className="font-medium text-neutral dark:text-white">{registrant.studentGrade || 'N/A'}</p></div>
                
                <div className="md:col-span-2 border-t border-gray-200 dark:border-gray-700 mt-2 pt-4">
                    <h4 className="text-primary dark:text-white text-base font-bold font-display mb-2">Informasi Orang Tua/Wali</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                        <div><p className="text-gray-500 dark:text-gray-400">Nama Orang Tua/Wali</p><p className="font-medium text-neutral dark:text-white">{registrant.parentName}</p></div>
                        <div><p className="text-gray-500 dark:text-gray-400">Email</p><p className="font-medium text-neutral dark:text-white">{registrant.parentEmail}</p></div>
                        <div><p className="text-gray-500 dark:text-gray-400">Telepon</p><p className="font-medium text-neutral dark:text-white">{registrant.parentPhone}</p></div>
                    </div>
                </div>
            </div>
        </>
    );
};

const EventDetailsSection = ({ registrant }: { registrant: any }) => {
    return (
        <>
            <h3 className="text-primary dark:text-white text-lg font-bold font-display mb-4">Detail Acara & Camp</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                <div><p className="text-gray-500 dark:text-gray-400">Nama Acara/Camp</p><p className="font-medium text-neutral dark:text-white">{registrant.eventName}</p></div>
                {registrant.expectations && 
                    <div className="md:col-span-2"><p className="text-gray-500 dark:text-gray-400">Harapan</p><p className="font-medium text-neutral dark:text-white italic">"{registrant.expectations}"</p></div>
                }
            </div>
        </>
    );
};

const RegistrationStatusSection = ({ registrant }: { registrant: any }) => {
    const firestore = useFirestore();
    const { toast } = useToast();

    const handleStatusUpdate = async (id: string, newStatus: 'confirmed' | 'cancelled') => {
        if (!firestore) return;
        const docRef = doc(firestore, 'registrations', id);
        const updatedData = { 
            status: newStatus,
            ...(newStatus === 'confirmed' && { paymentStatus: 'paid' })
        };
        
        try {
            await updateDoc(docRef, updatedData);
            toast({
                title: "Sukses!",
                description: `Status pendaftaran berhasil diubah menjadi ${newStatus === 'confirmed' ? 'Diterima' : 'Ditolak'}.`,
            });
        } catch (serverError) {
            const permissionError = new FirestorePermissionError({
                path: docRef.path,
                operation: 'update',
                requestResourceData: updatedData,
            });
            errorEmitter.emit('permission-error', permissionError);
            toast({
                variant: "destructive",
                title: "Gagal Memperbarui Status",
                description: permissionError.message,
            });
        }
    };
    
    return (
        <>
            <h3 className="text-primary dark:text-white text-lg font-bold font-display mb-4">Status Pendaftaran</h3>
            <div className="flex flex-col gap-4 text-sm">
                <div className="flex justify-between items-center">
                    <p className="text-gray-500 dark:text-gray-400">Status</p>
                    <span className={`capitalize inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(registrant.status)}`}>
                        {registrant.status.replace('-', ' ')}
                    </span>
                </div>
                <div className="flex justify-between items-center">
                    <p className="text-gray-500 dark:text-gray-400">Tanggal Pendaftaran</p>
                    <p className="font-medium text-neutral dark:text-white">{registrant.createdAt ? new Date(registrant.createdAt.seconds * 1000).toLocaleDateString('id-ID') : 'N/A'}</p>
                </div>
                 <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t dark:border-gray-700">
                    <Button onClick={() => handleStatusUpdate(registrant.id, 'confirmed')} className="bg-accent-1 text-primary gap-2 text-sm font-bold hover:opacity-90 transition-opacity">
                        <span className="material-symbols-outlined text-sm">check_circle</span>
                        <span>Terima</span>
                    </Button>
                    <Button onClick={() => handleStatusUpdate(registrant.id, 'cancelled')} variant="destructive" className="text-white gap-2 text-sm font-bold hover:opacity-90 transition-opacity">
                        <span className="material-symbols-outlined text-sm">cancel</span>
                        <span>Tolak</span>
                    </Button>
                </div>
            </div>
        </>
    );
};

const PaymentHistorySection = ({ registrant }: { registrant: any }) => {
    return (
        <>
            <h3 className="text-primary dark:text-white text-lg font-bold font-display mb-4">Ringkasan Pembayaran</h3>
             <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                    <span className="text-neutral dark:text-gray-400">Biaya Camp</span>
                    <span className="font-medium text-neutral dark:text-gray-300">Rp {registrant.eventPrice?.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-neutral dark:text-gray-400">Biaya Pendaftaran</span>
                    <span className="font-medium text-neutral dark:text-gray-300">Rp {registrant.registrationFee?.toLocaleString('id-ID')}</span>
                </div>
            </div>
            <div className="border-t border-gray-200 dark:border-gray-700 mt-4 pt-4 flex justify-between font-bold text-lg">
                <span>Total Tagihan</span>
                <span>Rp {registrant.totalAmount?.toLocaleString('id-ID')}</span>
            </div>
             <div className="mt-4 flex justify-between items-center">
                    <p className="text-gray-500 dark:text-gray-400">Status Pembayaran</p>
                     <span className={`capitalize inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPaymentStatusColor(registrant.paymentStatus)}`}>
                        {registrant.paymentStatus}
                    </span>
                </div>
            
            {registrant.paymentProofUrl && (
                <div className="mt-4 space-y-2">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Bukti Pembayaran:</p>
                    <Link href={registrant.paymentProofUrl} target="_blank" rel="noopener noreferrer" className="block border rounded-lg overflow-hidden hover:opacity-90 transition-opacity">
                        <Image 
                            src={registrant.paymentProofUrl}
                            alt="Bukti pembayaran"
                            width={300}
                            height={400}
                            className="w-full h-auto object-contain"
                            data-ai-hint="payment proof"
                        />
                    </Link>
                </div>
            )}

            <Button variant="outline" className="w-full mt-4 gap-2 font-bold" asChild>
                 <Link href={`/payment/${registrant.id}`} target="_blank">
                    <span className="material-symbols-outlined text-sm">receipt_long</span>
                    <span>Lihat Faktur</span>
                </Link>
            </Button>
            {registrant.paymentStatus === 'paid' && (
                <Button variant="destructive" className="w-full mt-2 gap-2 text-sm font-bold bg-accent-2/10 text-accent-2 border-accent-2/20 hover:bg-accent-2/20">
                    <span className="material-symbols-outlined text-sm">credit_card</span>
                    <span>Proses Pengembalian Dana</span>
                </Button>
            )}
        </>
    );
};


export default function RegistrantDetailDialog({ registrant }: { registrant: any }) {
    if (!registrant) return null;
    
    return (
        <DialogContent className="max-w-4xl bg-white dark:bg-background-dark">
            <DialogHeader>
                <DialogTitle className="font-display text-2xl">Detail Pendaftaran</DialogTitle>
                <DialogDescription>ID Pendaftaran: #{registrant.id.substring(0, 8).toUpperCase()}</DialogDescription>
            </DialogHeader>
            <div className="py-4 max-h-[70vh] overflow-y-auto pr-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 flex flex-col gap-6">
                        <RegistrantInformationSection registrant={registrant} />
                        <Separator />
                        <EventDetailsSection registrant={registrant} />
                    </div>
                    <div className="lg:col-span-1 flex flex-col gap-6">
                        <RegistrationStatusSection registrant={registrant} />
                        <Separator />
                        <PaymentHistorySection registrant={registrant} />
                    </div>
                </div>
            </div>
        </DialogContent>
    );
}
