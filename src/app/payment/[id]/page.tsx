
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useDoc, useFirestore, useMemoFirebase, useUser } from '@/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { uploadPaymentProof, createXenditInvoice } from '@/app/payment/actions';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

const PaymentProofForm = ({ registrationId }: { registrationId: string }) => {
    const { toast } = useToast();
    const router = useRouter();
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) { // 2MB limit
                setError('Ukuran file maksimal adalah 2MB.');
                setPreviewUrl(null);
                return;
            }
            setError(null);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewUrl(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const file = fileInputRef.current?.files?.[0];

        if (!file) {
            setError('Silakan pilih file bukti pembayaran.');
            return;
        }

        setIsUploading(true);
        setError(null);

        try {
            const formData = new FormData();
            formData.append('file', file);
            formData.append('registrationId', registrationId);

            const result = await uploadPaymentProof(formData);

            if (result.success) {
                toast({
                    title: 'Unggah Berhasil!',
                    description: 'Bukti pembayaran Anda telah dikirim dan akan segera kami verifikasi.',
                });
                // Optionally redirect or show a success message
                 setTimeout(() => router.push('/'), 3000);
            } else {
                throw new Error(result.message || 'Gagal mengunggah file.');
            }
        } catch (err: any) {
            setError(err.message || 'Terjadi kesalahan. Silakan coba lagi.');
            toast({
                variant: 'destructive',
                title: 'Gagal Mengunggah',
                description: err.message,
            });
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {previewUrl && (
                 <div className="flex justify-center">
                    <Image src={previewUrl} alt="Pratinjau Bukti Pembayaran" width={180} height={320} className="rounded-md border object-contain" />
                </div>
            )}
             <Button type="button" variant="outline" className="w-full" onClick={() => fileInputRef.current?.click()}>
                <span className="material-symbols-outlined mr-2 text-sm">upload</span>
                {previewUrl ? 'Ganti File' : 'Pilih File'}
            </Button>
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                onChange={handleFileChange}
                accept="image/png, image/jpeg, image/webp"
                disabled={isUploading}
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <Button type="submit" className="w-full mt-2 h-12 bg-primary text-white font-bold hover:opacity-90" disabled={isUploading || !previewUrl}>
                {isUploading ? 'Mengunggah...' : 'Kirim Bukti Pembayaran'}
            </Button>
        </form>
    );
};


const PaymentPageContent = () => {
    const params = useParams();
    const id = params.id as string;
    const firestore = useFirestore();
    const { toast } = useToast();
    const { user } = useUser();
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'xendit' | 'bank-transfer'>('xendit');
    const [isProcessingXendit, setIsProcessingXendit] = useState(false);
    const [localRegistration, setLocalRegistration] = useState<any>(null);


    const registrationRef = useMemoFirebase(() => {
        // For logged-in users, fetch from Firestore. Guests will use session storage.
        if (!firestore || !id || !user) return null;
        return doc(firestore, 'registrations', id);
    }, [firestore, id, user]);

    const { data: registrationFromDB, isLoading: isRegistrationLoading } = useDoc(registrationRef);

    useEffect(() => {
        // For guest users, try to load data from session storage.
        if (!user) {
            const savedData = sessionStorage.getItem('tempRegistration');
            if (savedData) {
                try {
                    const parsedData = JSON.parse(savedData);
                    // Check if the ID from storage matches the URL ID
                    if (parsedData.id === id) {
                        setLocalRegistration(parsedData);
                    }
                } catch (e) {
                    console.error("Gagal mem-parsing data registrasi dari session storage", e);
                }
            }
        }
    }, [user, id]);
    
    // Determine which registration data to use
    const registration = user ? registrationFromDB : localRegistration;
    const isLoading = user ? isRegistrationLoading : !localRegistration && !registrationFromDB;


    const eventRef = useMemoFirebase(() => {
        if (!firestore || !registration?.eventId) return null;
        return doc(firestore, 'events', registration.eventId);
    }, [firestore, registration?.eventId]);

    const { data: event, isLoading: isEventLoading } = useDoc(eventRef);

    const paymentSettingsRef = useMemoFirebase(() => firestore ? doc(firestore, 'settings', 'payment') : null, [firestore]);
    const { data: paymentSettings, isLoading: isPaymentSettingsLoading } = useDoc(paymentSettingsRef);
    
    const isPageLoading = isLoading || isEventLoading || isPaymentSettingsLoading;

    useEffect(() => {
        if (registration) {
            document.title = `Pembayaran untuk ${registration.eventName} - FutureSkillsCamp`;
        } else {
            document.title = 'Pembayaran - FutureSkillsCamp';
        }
    }, [registration]);

    const handleXenditPayment = async () => {
        setIsProcessingXendit(true);
        toast({
            title: "Mempersiapkan Pembayaran...",
            description: "Anda akan segera diarahkan ke halaman pembayaran Xendit.",
        });

        try {
            const result = await createXenditInvoice(id, registration);
            if (result.success && result.invoiceUrl) {
                // Redirect user to Xendit's invoice URL
                window.location.href = result.invoiceUrl;
            } else {
                throw new Error(result.message || "Gagal membuat invoice Xendit.");
            }
        } catch (error: any) {
            console.error(error);
            toast({
                variant: 'destructive',
                title: 'Gagal Memproses Pembayaran',
                description: error.message || 'Terjadi kesalahan. Silakan coba lagi.',
            });
            setIsProcessingXendit(false);
        }
    }

    if (isPageLoading) {
        return (
            <div className="max-w-4xl mx-auto py-16">
                <Skeleton className="h-10 w-1/3 mb-4" />
                <Skeleton className="h-6 w-1/4 mb-8" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2">
                        <Skeleton className="h-96 w-full" />
                    </div>
                    <div className="md:col-span-1">
                        <Skeleton className="h-64 w-full" />
                    </div>
                </div>
            </div>
        )
    }

    if (!registration) {
        return (
            <div className="max-w-4xl mx-auto py-16 text-center">
                 <h1 className="font-display text-primary dark:text-white text-3xl font-extrabold">Pendaftaran Tidak Ditemukan</h1>
                 <p className="text-neutral-subtle mt-4">Maaf, kami tidak dapat menemukan detail pendaftaran yang Anda cari.</p>
                 <Button asChild className="mt-6">
                    <a href="/events">Kembali ke Acara</a>
                 </Button>
            </div>
        )
    }
    
    const getTimestamp = (ts: any) => {
        if (!ts) return new Date();
        if (ts.toDate) return ts.toDate(); // Firebase Timestamp (from DB)
        if (ts.seconds) return new Date(ts.seconds * 1000); // Serialized timestamp (from session storage)
        return new Date(ts); // Fallback for ISO string
    }

    const formattedDate = getTimestamp(registration.createdAt).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
    
    const formatDateRange = (start: string, end: string) => {
        if (!start || !end) return '';
        const startDate = new Date(start);
        const endDate = new Date(end);
        const startMonth = startDate.toLocaleString('id-ID', { month: 'long' });
        const endMonth = endDate.toLocaleString('id-ID', { month: 'long' });
        
        if (startMonth === endMonth) {
            return `${startDate.getDate()} - ${endDate.getDate()} ${endMonth} ${endDate.getFullYear()}`;
        } else {
            return `${startDate.getDate()} ${startMonth} - ${endDate.getDate()} ${endMonth} ${endDate.getFullYear()}`;
        }
    }


    return (
        <>
            <div className="text-center mb-12">
                <h1 className="font-display text-primary dark:text-white text-4xl md:text-5xl font-extrabold leading-tight tracking-tighter">
                    Detail Pembayaran
                </h1>
                <p className="font-body text-neutral dark:text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mt-4">
                    Selesaikan pembayaran Anda untuk mengonfirmasi tempat Anda di camp.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2">
                    <Card className="overflow-hidden">
                        <CardHeader className="bg-primary/5 dark:bg-background-dark p-6">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h2 className="font-display text-2xl font-bold text-primary dark:text-white">Invoice #{registration.id.substring(0, 8).toUpperCase()}</h2>
                                    <p className="text-sm text-neutral-subtle">Diterbitkan pada: {formattedDate}</p>
                                </div>
                                <div className="text-right">
                                     <p className="text-sm font-bold text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/50 px-3 py-1 rounded-full">{registration.status === 'pending-confirmation' ? 'Menunggu Konfirmasi' : 'Belum Dibayar'}</p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="p-6">
                            <div className="grid grid-cols-2 gap-8 mb-8">
                                <div>
                                    <h4 className="font-bold text-sm uppercase text-neutral-subtle mb-2">Tagihan Untuk</h4>
                                    <p className="font-semibold text-primary dark:text-white">{registration.parentName}</p>
                                    <p className="text-neutral-subtle">{registration.parentEmail}</p>
                                    <p className="text-neutral-subtle">Siswa: {registration.studentName}</p>
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm uppercase text-neutral-subtle mb-2">FutureSkills Camp</h4>
                                    <p className="text-neutral-subtle">123 Innovation Drive</p>
                                    <p className="text-neutral-subtle">Techville, 90210</p>
                                    <p className="text-neutral-subtle">contact@futureskillscamp.com</p>
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead className="bg-primary/5 dark:bg-background-dark">
                                        <tr>
                                            <th className="p-3 text-left font-bold text-primary dark:text-white">Deskripsi</th>
                                            <th className="p-3 text-right font-bold text-primary dark:text-white">Jumlah</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className="border-b dark:border-gray-700">
                                            <td className="p-3 align-top">
                                                <p className="font-semibold text-neutral dark:text-gray-300">Biaya Camp: {registration.eventName}</p>
                                                {event && (
                                                    <div className="text-xs text-neutral-subtle mt-1">
                                                        <p>{formatDateRange(event.startDate, event.endDate)}</p>
                                                        <p>{event.location}</p>
                                                    </div>
                                                )}
                                            </td>
                                            <td className="p-3 text-right text-neutral dark:text-gray-300 align-top">Rp {registration.eventPrice?.toLocaleString('id-ID')}</td>
                                        </tr>
                                        <tr className="border-b dark:border-gray-700">
                                            <td className="p-3">
                                                <p className="font-semibold text-neutral dark:text-gray-300">Biaya Pendaftaran</p>
                                            </td>
                                            <td className="p-3 text-right text-neutral dark:text-gray-300">Rp {registration.registrationFee?.toLocaleString('id-ID')}</td>
                                        </tr>
                                    </tbody>
                                    <tfoot>
                                        <tr>
                                            <td className="p-3 text-right font-bold text-primary dark:text-white">Total</td>
                                            <td className="p-3 text-right font-bold text-2xl text-primary dark:text-white">Rp {registration.totalAmount?.toLocaleString('id-ID')}</td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-1">
                    <Card>
                        <CardHeader>
                            <CardTitle>Pilih Metode Pembayaran</CardTitle>
                        </CardHeader>
                        <CardContent>
                           <div className="grid grid-cols-2 gap-2 mb-4">
                                <Button 
                                    variant="outline" 
                                    onClick={() => setSelectedPaymentMethod('xendit')}
                                    disabled={!paymentSettings?.xenditEnabled}
                                    className={cn(selectedPaymentMethod === 'xendit' && paymentSettings?.xenditEnabled && 'bg-accent-1/10 border-accent-1 font-bold')}>
                                    Xendit
                                </Button>
                                <Button 
                                    variant="outline" 
                                    onClick={() => setSelectedPaymentMethod('bank-transfer')}
                                    disabled={!paymentSettings?.bankTransferEnabled}
                                    className={cn(selectedPaymentMethod === 'bank-transfer' && paymentSettings?.bankTransferEnabled && 'bg-accent-1/10 border-accent-1 font-bold')}>
                                    Bank Transfer
                                </Button>
                           </div>

                           {selectedPaymentMethod === 'xendit' && paymentSettings?.xenditEnabled && (
                               <div>
                                   <p className="text-sm text-neutral-subtle mb-4">Anda akan diarahkan ke halaman pembayaran Xendit untuk menyelesaikan transaksi dengan kartu kredit, e-wallet, atau metode lainnya.</p>
                                   <Button className="w-full mt-2 h-12 bg-accent-1 text-primary font-bold hover:opacity-90" onClick={handleXenditPayment} disabled={isProcessingXendit}>
                                        {isProcessingXendit ? 'Memproses...' : 'Lanjutkan ke Xendit'}
                                    </Button>
                               </div>
                           )}

                           {selectedPaymentMethod === 'bank-transfer' && paymentSettings?.bankTransferEnabled && (
                                <div className="mt-4 p-4 border rounded-lg bg-primary/5">
                                    {registration.status === 'pending-confirmation' ? (
                                        <Alert variant="default" className="bg-green-50 border-green-200 text-green-800">
                                            <AlertTitle className="font-bold">Bukti Terkirim!</AlertTitle>
                                            <AlertDescription>
                                                Terima kasih! Bukti pembayaran Anda sedang kami verifikasi. Anda akan menerima email konfirmasi setelah pembayaran divalidasi.
                                            </AlertDescription>
                                        </Alert>
                                    ) : (
                                        <>
                                            <h3 className="font-bold mb-4 text-center">Transfer Manual & Konfirmasi</h3>
                                            
                                            <div className="text-sm space-y-3 text-center mb-6">
                                                
                                                {paymentSettings?.bankName && (
                                                    <div>
                                                        <p className="font-semibold text-primary dark:text-white">{paymentSettings.bankName}</p>
                                                        <p className="font-mono text-lg font-bold">{paymentSettings.accountNumber}</p>
                                                        <p>a.n. {paymentSettings.accountHolder}</p>
                                                    </div>
                                                )}
                                                {!paymentSettings?.bankName && (
                                                    <p>Metode pembayaran bank transfer belum dikonfigurasi. Silakan hubungi admin.</p>
                                                )}
                                            </div>
                                            {paymentSettings?.bankName && (
                                                <>
                                                    <p className="text-xs text-neutral-subtle text-center mb-4">Setelah melakukan pembayaran, unggah bukti transfer Anda di bawah ini.</p>
                                                    <PaymentProofForm registrationId={id} />
                                                </>
                                            )}
                                        </>
                                    )}
                                </div>
                           )}

                            {((selectedPaymentMethod === 'xendit' && !paymentSettings?.xenditEnabled) || (selectedPaymentMethod === 'bank-transfer' && !paymentSettings?.bankTransferEnabled)) && (
                                <div className="text-center text-sm text-neutral-subtle p-4 border rounded-lg">
                                    Metode pembayaran ini sedang tidak tersedia.
                                </div>
                            )}

                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
};


export default function PaymentPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-16 md:py-24 pt-36 md:pt-44">
                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <PaymentPageContent />
                </div>
            </main>
      <Footer />
    </div>
  )
}
