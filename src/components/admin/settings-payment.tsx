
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
  xenditEnabled: z.boolean().default(false),
});

export default function PaymentSettings() {
    const { toast } = useToast();
    const firestore = useFirestore();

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
            xenditEnabled: false,
        }
    });

    const watchBankTransferEnabled = form.watch('bankTransferEnabled');
    const watchXenditEnabled = form.watch('xenditEnabled');

    useEffect(() => {
        if (settingsData) {
            form.reset(settingsData);
        }
    }, [settingsData, form]);
    

    const onSubmit = async (data: z.infer<typeof paymentSettingsSchema>) => {
        if (!settingsRef) {
            toast({ variant: "destructive", title: "Error", description: "Koneksi Firestore tidak tersedia." });
            return;
        }

        try {
            await setDoc(settingsRef, data, { merge: true });
            toast({ title: "Sukses!", description: "Pengaturan pembayaran berhasil diperbarui." });
        } catch (serverError: any) {
             const permissionError = new FirestorePermissionError({
                path: settingsRef.path,
                operation: 'update',
                requestResourceData: data,
              });
              errorEmitter.emit('permission-error', permissionError);
              toast({
                variant: "destructive",
                title: "Gagal Memperbarui Pengaturan",
                description: permissionError.message,
              });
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
                                name="xenditEnabled"
                                render={({ field }) => (
                                    <FormItem className="flex flex-row items-center justify-between">
                                        <div className="space-y-0.5">
                                            <FormLabel>Aktifkan Xendit Payment Gateway</FormLabel>
                                        </div>
                                        <FormControl>
                                            <Switch checked={field.value} onCheckedChange={field.onChange} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            {watchXenditEnabled && (
                                <div className="space-y-4 pt-4 border-t">
                                     <FormDescription>
                                        Pengaturan lebih lanjut untuk Xendit (misalnya, kunci API) akan dikelola melalui variabel lingkungan server.
                                     </FormDescription>
                                </div>
                            )}
                        </div>
                        
                        <div className="flex justify-end">
                            <Button type="submit" className="bg-primary text-white" disabled={form.formState.isSubmitting}>
                                {form.formState.isSubmitting ? 'Menyimpan...' : 'Simpan Perubahan'}
                            </Button>
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
