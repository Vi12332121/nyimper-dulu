'use client';

import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import RegistrantDetailDialog from "./registrant-detail-dialog";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, doc, updateDoc } from "firebase/firestore";
import { Skeleton } from "../ui/skeleton";
import { Button } from "../ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { FirestorePermissionError } from "@/firebase/errors";
import { errorEmitter } from "@/firebase/error-emitter";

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


export default function RegistrationsTable() {
    const firestore = useFirestore();
    const { toast } = useToast();

    const registrationsQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'registrations'), orderBy('createdAt', 'desc'));
    }, [firestore]);

    const { data: registrations, isLoading, error } = useCollection(registrationsQuery);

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


    if (isLoading) {
        return (
            <div>
                 {/* Mobile Skeleton */}
                <div className="md:hidden grid grid-cols-1 gap-4">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-lg p-4 space-y-3">
                           <div className="flex justify-between items-start">
                                <div className="flex items-center gap-3">
                                    <Skeleton className="h-5 w-5 rounded" />
                                    <Skeleton className="h-5 w-32" />
                                </div>
                                <Skeleton className="h-8 w-8 rounded-md" />
                            </div>
                            <Skeleton className="h-4 w-40" />
                            <div className="flex justify-between items-center text-sm border-t pt-3 dark:border-gray-700">
                                <div className="flex flex-col gap-2">
                                    <Skeleton className="h-5 w-20 rounded-full" />
                                    <Skeleton className="h-5 w-20 rounded-full" />
                                </div>
                                <Skeleton className="h-4 w-24" />
                            </div>
                        </div>
                    ))}
                </div>
                {/* Desktop Skeleton */}
                <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-sm text-left">
                         <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th scope="col" className="p-4"><Skeleton className="h-5 w-5" /></th>
                                <th scope="col" className="px-6 py-3"><Skeleton className="h-4 w-32" /></th>
                                <th scope="col" className="px-6 py-3"><Skeleton className="h-4 w-40" /></th>
                                <th scope="col" className="px-6 py-3"><Skeleton className="h-4 w-24" /></th>
                                <th scope="col" className="px-6 py-3"><Skeleton className="h-4 w-20" /></th>
                                <th scope="col" className="px-6 py-3"><Skeleton className="h-4 w-20" /></th>
                                <th scope="col" className="px-6 py-3 text-right"><Skeleton className="h-4 w-16" /></th>
                            </tr>
                        </thead>
                         <tbody>
                            {Array.from({ length: 5 }).map((_, i) => (
                                <tr key={i} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
                                    <td className="w-4 p-4"><Skeleton className="h-5 w-5" /></td>
                                    <td className="px-6 py-4"><Skeleton className="h-5 w-36" /></td>
                                    <td className="px-6 py-4"><Skeleton className="h-5 w-48" /></td>
                                    <td className="px-6 py-4"><Skeleton className="h-5 w-28" /></td>
                                    <td className="px-6 py-4"><Skeleton className="h-6 w-24 rounded-full" /></td>
                                    <td className="px-6 py-4"><Skeleton className="h-6 w-24 rounded-full" /></td>
                                    <td className="px-6 py-4 text-right"><Skeleton className="h-8 w-8 ml-auto" /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        )
    }

    if (error) {
        return <div className="text-center py-10 text-red-500">Error: Gagal memuat pendaftaran.</div>
    }
    
    if (!registrations || registrations.length === 0) {
        return <div className="text-center py-16 border-2 border-dashed rounded-lg">
                <h3 className="text-xl font-bold text-primary dark:text-white">Belum Ada Pendaftaran</h3>
                <p className="text-gray-500 mt-2">Saat ini belum ada pendaftaran yang masuk.</p>
            </div>
    }


    return (
        <div>
            {/* Mobile Card View */}
            <div className="md:hidden">
                <div className="grid grid-cols-1 gap-4">
                    {registrations.map((reg, index) => (
                         <Dialog key={reg.id}>
                            <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-lg p-4 space-y-3">
                                <div className="flex justify-between items-start">
                                    <div className="flex items-center gap-3">
                                        <Checkbox id={`check-mobile-${index}`} />
                                        <DialogTrigger asChild>
                                            <h3 className="font-bold text-neutral dark:text-white cursor-pointer">{reg.studentName}</h3>
                                        </DialogTrigger>
                                    </div>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                                <span className="material-symbols-outlined text-lg">more_vert</span>
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                                <DialogTrigger className="w-full text-left">Lihat Detail</DialogTrigger>
                                            </DropdownMenuItem>
                                             <DropdownMenuSeparator/>
                                             <DropdownMenuItem onSelect={() => handleStatusUpdate(reg.id, 'confirmed')}>Terima</DropdownMenuItem>
                                             <DropdownMenuItem onSelect={() => handleStatusUpdate(reg.id, 'cancelled')} className="text-accent-2 focus:text-accent-2">Tolak</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{reg.eventName}</p>
                                <div className="flex justify-between items-center text-sm border-t pt-3 dark:border-gray-700">
                                    <div className="flex flex-col gap-1">
                                        <span className={`capitalize inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(reg.status)}`}>
                                            {reg.status.replace(/-/g, ' ')}
                                        </span>
                                        <span className={`capitalize inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPaymentStatusColor(reg.paymentStatus)}`}>
                                            {reg.paymentStatus}
                                        </span>
                                    </div>
                                    <p className="text-gray-500 dark:text-gray-400">{reg.createdAt ? new Date(reg.createdAt.seconds * 1000).toLocaleDateString('id-ID') : 'N/A'}</p>
                                </div>
                            </div>
                             <RegistrantDetailDialog registrant={reg} />
                        </Dialog>
                    ))}
                </div>
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-sm text-left text-neutral dark:text-gray-300 min-w-[1000px]">
                    <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-gray-700">
                        <tr>
                            <th scope="col" className="p-4">
                                <Checkbox id="check-all" />
                            </th>
                            <th scope="col" className="px-6 py-3">Nama Pendaftar</th>
                            <th scope="col" className="px-6 py-3">Acara / Camp</th>
                            <th scope="col" className="px-6 py-3">Tanggal Pendaftaran</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3">Pembayaran</th>
                            <th scope="col" className="px-6 py-3 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {registrations.map((reg, index) => (
                             <Dialog key={reg.id}>
                                <tr className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                    <td className="w-4 p-4">
                                        <Checkbox id={`check-desktop-${index}`} />
                                    </td>
                                    <td className="px-6 py-4 font-medium text-neutral dark:text-white whitespace-nowrap">{reg.studentName}</td>
                                    <td className="px-6 py-4">{reg.eventName}</td>
                                    <td className="px-6 py-4">{reg.createdAt ? new Date(reg.createdAt.seconds * 1000).toLocaleDateString('id-ID') : 'N/A'}</td>
                                    <td className="px-6 py-4">
                                        <span className={`capitalize inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(reg.status)}`}>
                                            {reg.status.replace(/-/g, ' ')}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`capitalize inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPaymentStatusColor(reg.paymentStatus)}`}>
                                            {reg.paymentStatus}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                                    <span className="material-symbols-outlined text-lg">more_vert</span>
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                                    <DialogTrigger className="w-full text-left">Lihat Detail</DialogTrigger>
                                                </DropdownMenuItem>
                                                <DropdownMenuSeparator/>
                                                <DropdownMenuItem onSelect={() => handleStatusUpdate(reg.id, 'confirmed')}>Terima</DropdownMenuItem>
                                                <DropdownMenuItem onSelect={() => handleStatusUpdate(reg.id, 'cancelled')} className="text-accent-2 focus:text-accent-2">Tolak</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </td>
                                </tr>
                                <RegistrantDetailDialog registrant={reg} />
                            </Dialog>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
