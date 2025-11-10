'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '../ui/skeleton';
import { uploadQrisImage } from '@/app/admin/settings/actions';
import Image from 'next/image';
import { Switch } from '../ui/switch';

const paymentSettingsSchema = z.object({
  bankTransferEnabled: z.boolean().default(false),
  bankName: z.string().optional(),
  accountNumber: z.string().optional(),
  accountHolder: z.string().optional(),
  qrisEnabled: z.boolean().default(false),
  qrisImageUrl: z.string().url("URL gambar QRIS tidak valid.").optional().or(z.literal('')),
});

export default function PaymentSettings() {
    const { toast } = useToast();
    const firestore = useFirestore();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [isUploading, setIsUploading] = useState(false);

    const settingsRef = useMemoFirebase(() => {
        if (!firestore) return null;
        return doc(firestore, 'settings', 'payment');
    }, [firestore]);

    const { data: settingsData, isLoading } = useDoc(settingsRef);

    const form = useForm<z.infer<typeof paymentSettingsSchema>>({
        resolver: zodResolver(paymentSettingsSchema),
        defaultValues: {
            bankTransferEnabled: false,
            bankName: '',
            accountNumber: '',
            accountHolder: '',
            qrisEnabled: false,
            qrisImageUrl: '',
        }
    });

    const watchBankTransferEnabled = form.watch('bankTransferEnabled');
    const watchQrisEnabled = form.watch('qrisEnabled');

    useEffect(() => {
        if (settingsData) {
            form.reset(settingsData);
            if (settingsData.qrisImageUrl) {
                setPreviewUrl(settingsData.qrisImageUrl);
            }
        }
    }, [settingsData, form]);
    
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewUrl(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const onSubmit = async (data: z.infer<typeof paymentSettingsSchema>) => {
        if (!settingsRef) {
            toast({ variant: "destructive", title: "Error", description: "Koneksi Firestore tidak tersedia." });
            return;
        }

        setIsUploading(true);
        let finalData = { ...data };

        const file = fileInputRef.current?.files?.[0];
        if (file && data.qrisEnabled) {
            try {
                const formData = new FormData();
                formData.append('file', file);
                const result = await uploadQrisImage(formData);

                if (result.success && result.url) {
                    finalData.qrisImageUrl = result.url;
                    setPreviewUrl(result.url); 
                } else {
                    throw new Error(result.message || 'Gagal mengunggah file.');
                }
            } catch (error: any) {
                toast({ variant: "destructive", title: "Gagal Mengunggah", description: error.message });
                setIsUploading(false);
                return;
            }
        }

        try {
            await setDoc(settingsRef, finalData, { merge: true });
            toast({ title: "Sukses!", description: "Pengaturan pembayaran berhasil diperbarui." });
        } catch (serverError: any) {
             const permissionError = new FirestorePermissionError({
                path: settingsRef.path,
                operation: 'update',
                requestResourceData: finalData,
              });
              errorEmitter.emit('permission-error', permissionError);
              toast({
                variant: "destructive",
                title: "Gagal Memperbarui Pengaturan",
                description: permissionError.message,
              });
        } finally {
            setIsUploading(false);
        }
    };

    if (isLoading) {
        return (
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-1/2" />
                    <Skeleton className="h-4 w-3/4 mt-2" />
                </CardHeader>
                <CardContent className="space-y-6">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-10 w-32 ml-auto" />
                </CardContent>
            </Card>
        )
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Metode Pembayaran</CardTitle>
                <CardDescription>
                    Aktifkan dan konfigurasikan metode pembayaran yang tersedia untuk pelanggan.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        
                        <div className="space-y-4 rounded-lg border p-4">
                             <FormField
                                control={form.control}
                                name="bankTransferEnabled"
                                render={({ field }) => (
                                    <FormItem className="flex flex-row items-center justify-between">
                                        <div className="space-y-0.5">
                                            <FormLabel>Aktifkan Transfer Bank Manual</FormLabel>
                                        </div>
                                        <FormControl>
                                            <Switch checked={field.value} onCheckedChange={field.onChange} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            {watchBankTransferEnabled && (
                                <div className="space-y-4 pt-4 border-t">
                                    <FormField control={form.control} name="bankName" render={({ field }) => ( <FormItem> <FormLabel>Nama Bank</FormLabel> <FormControl><Input placeholder="cth. Bank Central Asia (BCA)" {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
                                    <FormField control={form.control} name="accountNumber" render={({ field }) => ( <FormItem> <FormLabel>Nomor Rekening</FormLabel> <FormControl><Input placeholder="cth. 1234567890" {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
                                    <FormField control={form.control} name="accountHolder" render={({ field }) => ( <FormItem> <FormLabel>Nama Pemilik Rekening</FormLabel> <FormControl><Input placeholder="cth. PT. Inovasi Masa Depan" {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
                                </div>
                            )}
                        </div>

                         <div className="space-y-4 rounded-lg border p-4">
                             <FormField
                                control={form.control}
                                name="qrisEnabled"
                                render={({ field }) => (
                                    <FormItem className="flex flex-row items-center justify-between">
                                        <div className="space-y-0.5">
                                            <FormLabel>Aktifkan Pembayaran QRIS</FormLabel>
                                        </div>
                                        <FormControl>
                                            <Switch checked={field.value} onCheckedChange={field.onChange} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            {watchQrisEnabled && (
                                <div className="space-y-4 pt-4 border-t">
                                     <FormItem>
                                        <FormLabel>Gambar QRIS</FormLabel>
                                        <div className="flex items-center gap-4">
                                            {previewUrl && ( <Image src={previewUrl} alt="Pratinjau QRIS" width={80} height={80} className="rounded-md border p-1" /> )}
                                            <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
                                                <span className="material-symbols-outlined mr-2 text-sm">upload</span>
                                                Unggah File
                                            </Button>
                                            <FormControl>
                                                <Input type="file" className="hidden" ref={fileInputRef} onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" />
                                            </FormControl>
                                        </div>
                                        <FormMessage />
                                    </FormItem>
                                </div>
                            )}
                        </div>
                        
                        <div className="flex justify-end">
                            <Button type="submit" className="bg-primary text-white" disabled={isUploading || form.formState.isSubmitting}>
                                {isUploading ? 'Mengunggah...' : (form.formState.isSubmitting ? 'Menyimpan...' : 'Simpan Perubahan')}
                            </Button>
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}