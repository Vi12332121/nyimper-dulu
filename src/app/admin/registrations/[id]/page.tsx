
'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { FirestorePermissionError, errorEmitter } from '@/firebase';
import { createAndVerifyUserAccount } from '@/app/admin/registrations/actions';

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


export default function RegistrationDetailPage() {
    const params = useParams();
    const { id } = params;
    const firestore = useFirestore();
    const { toast } = useToast();

    const registrationRef = useMemoFirebase(() => {
        if (!firestore || !id) return null;
        return doc(firestore, 'registrations', id as string);
    }, [firestore, id]);

    const { data: registrant, isLoading } = useDoc(registrationRef);

    const eventRef = useMemoFirebase(() => {
        if (!firestore || !registrant?.eventId) return null;
        return doc(firestore, 'events', registrant.eventId);
    }, [firestore, registrant?.eventId]);
    
    const { data: eventData } = useDoc(eventRef);

    const handleStatusUpdate = async (newStatus: 'confirmed' | 'cancelled') => {
        if (!registrationRef || !registrant) return;
        const updatedData = { 
            status: newStatus,
            ...(newStatus === 'confirmed' && { paymentStatus: 'paid' })
        };
        
        try {
            await updateDoc(registrationRef, updatedData);
            toast({
                title: "Sukses!",
                description: `Status pendaftaran berhasil diubah.`,
            });

            // If confirmed, trigger account creation and verification
            if (newStatus === 'confirmed') {
                const userCreationResult = await createAndVerifyUserAccount(registrant.id, registrant.parentEmail, registrant.parentName);
                if (userCreationResult.success) {
                    toast({
                        title: "Aksi Pengguna Diproses",
                        description: userCreationResult.message,
                    });
                } else {
                     toast({
                        variant: "destructive",
                        title: "Gagal Memproses Akun",
                        description: userCreationResult.message,
                    });
                }
            }

        } catch (serverError) {
            const permissionError = new FirestorePermissionError({
                path: registrationRef.path,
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
            <div className="flex-1 p-8">
                <div className="space-y-4">
                    <Skeleton className="h-8 w-1/4" />
                    <Skeleton className="h-6 w-1/2" />
                </div>
                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
                    <div className="lg:col-span-2 space-y-6">
                        <Skeleton className="h-64 w-full rounded-lg" />
                        <Skeleton className="h-48 w-full rounded-lg" />
                    </div>
                    <div className="lg:col-span-1 space-y-6">
                        <Skeleton className="h-40 w-full rounded-lg" />
                        <Skeleton className="h-56 w-full rounded-lg" />
                    </div>
                </div>
            </div>
        )
    }

    if (!registrant) {
        return <div className="flex-1 p-8 text-center">Pendaftaran tidak ditemukan.</div>
    }

    return (
        <div className="flex-1 p-8">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                <div>
                    <h1 className="text-3xl font-bold font-display text-primary dark:text-white">Detail Pendaftaran</h1>
                    <p className="text-gray-500">Registration ID: #{registrant.id.substring(0, 15).toUpperCase()}</p>
                </div>
                 <div className="flex gap-2">
                    <Button onClick={() => handleStatusUpdate('confirmed')} className="bg-accent-1 text-primary hover:bg-accent-1/90">
                        <span className="material-symbols-outlined mr-2 text-sm">check</span>
                        Konfirmasi Pembayaran
                    </Button>
                    <Button onClick={() => handleStatusUpdate('cancelled')} variant="destructive" className="bg-accent-2 text-white hover:bg-accent-2/90">
                        <span className="material-symbols-outlined mr-2 text-sm">close</span>
                        Batalkan Pendaftaran
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    {/* Registrant Information */}
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border dark:border-gray-700">
                        <h2 className="text-lg font-bold font-display text-primary dark:text-white mb-4">Informasi Pendaftar</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div><p className="text-gray-500 dark:text-gray-400">Nama Lengkap</p><p className="font-medium">{registrant.studentName}</p></div>
                            <div><p className="text-gray-500 dark:text-gray-400">Tanggal Lahir</p><p className="font-medium">{new Date(registrant.studentDob).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p></div>
                            <div><p className="text-gray-500 dark:text-gray-400">Alamat Email</p><p className="font-medium">{registrant.parentEmail}</p></div>
                            <div><p className="text-gray-500 dark:text-gray-400">Nomor Telepon</p><p className="font-medium">{registrant.parentPhone}</p></div>
                            <div className="md:col-span-2"><p className="text-gray-500 dark:text-gray-400">Alamat</p><p className="font-medium">123 Innovation Drive, Techville, TX 75001</p></div>
                        </div>
                         <div className="border-t my-6 dark:border-gray-700"></div>
                         <h3 className="text-base font-bold font-display text-primary dark:text-white mb-4">Kontak Darurat</h3>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div><p className="text-gray-500 dark:text-gray-400">Nama Kontak</p><p className="font-medium">{registrant.parentName}</p></div>
                            <div><p className="text-gray-500 dark:text-gray-400">Hubungan</p><p className="font-medium">Ibu</p></div>
                            <div><p className="text-gray-500 dark:text-gray-400">Telepon Kontak</p><p className="font-medium">{registrant.parentPhone}</p></div>
                         </div>
                    </div>

                    {/* Event & Camp Details */}
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border dark:border-gray-700">
                        <h2 className="text-lg font-bold font-display text-primary dark:text-white mb-4">Detail Acara & Camp</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div><p className="text-gray-500 dark:text-gray-400">Nama Acara/Camp</p><p className="font-medium">{registrant.eventName}</p></div>
                            <div><p className="text-gray-500 dark:text-gray-400">Tanggal Acara</p><p className="font-medium">{eventData ? new Date(eventData.startDate).toLocaleDateString('id-ID') : 'Memuat...'}</p></div>
                            <div className="md:col-span-2"><p className="text-gray-500 dark:text-gray-400">Opsi yang Dipilih</p>
                                <ul className="list-disc list-inside font-medium mt-1">
                                    <li>Workshop: Beginner Python</li>
                                    <li>Akomodasi: Asrama di tempat</li>
                                    <li>Paket Makan: Papan Penuh</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-1 space-y-6">
                     {/* Registration Status */}
                     <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border dark:border-gray-700">
                        <h2 className="text-lg font-bold font-display text-primary dark:text-white mb-4">Status Pendaftaran</h2>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between items-center"><p className="text-gray-500 dark:text-gray-400">Status</p><span className={`capitalize font-semibold py-1 px-2.5 rounded-full text-xs ${getStatusColor(registrant.status)}`}>{registrant.status.replace('-', ' ')}</span></div>
                            <div className="flex justify-between items-center"><p className="text-gray-500 dark:text-gray-400">Status Pembayaran</p><span className={`capitalize font-semibold py-1 px-2.5 rounded-full text-xs ${getPaymentStatusColor(registrant.paymentStatus)}`}>{registrant.paymentStatus}</span></div>
                            <div className="flex justify-between items-center"><p className="text-gray-500 dark:text-gray-400">Tanggal Pendaftaran</p><p className="font-medium">{registrant.createdAt ? new Date(registrant.createdAt.seconds * 1000).toLocaleDateString('id-ID') : 'N/A'}</p></div>
                        </div>
                     </div>

                    {/* Payment History */}
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border dark:border-gray-700">
                        <h2 className="text-lg font-bold font-display text-primary dark:text-white mb-4">Riwayat Pembayaran</h2>
                        <div className="text-sm">
                            <div className="grid grid-cols-3 gap-2 font-bold mb-2 text-gray-500">
                                <span>Tanggal</span>
                                <span className="text-right">Jumlah</span>
                                <span className="text-right">Status</span>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                <span>{registrant.createdAt ? new Date(registrant.createdAt.seconds * 1000).toLocaleDateString('id-ID') : 'N/A'}</span>
                                <span className="text-right">Rp {registrant.totalAmount.toLocaleString('id-ID')}</span>
                                <span className={`text-right font-semibold ${registrant.paymentStatus === 'paid' ? 'text-green-600' : 'text-yellow-600'}`}>{registrant.paymentStatus}</span>
                            </div>
                        </div>
                        <div className="border-t my-4 dark:border-gray-700"></div>
                        <div className="flex justify-between font-bold">
                            <span>Total Dibayar</span>
                            <span>Rp {registrant.paymentStatus === 'paid' ? registrant.totalAmount.toLocaleString('id-ID') : '0'}</span>
                        </div>
                         <Button variant="outline" className="w-full mt-4" asChild>
                            <Link href={`/payment/${registrant.id}`} target="_blank">Lihat Faktur</Link>
                         </Button>
                         <Button variant="ghost" className="w-full mt-2 text-accent-2 hover:bg-accent-2/10">Proses Pengembalian Dana</Button>
                    </div>
                </div>
            </div>
        </div>
    );
}

    