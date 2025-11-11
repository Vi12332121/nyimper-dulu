'use client';

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '../ui/skeleton';
import PartnerSettings from './settings-partners';


const websiteSettingsSchema = z.object({
  ctaTitle: z.string().optional(),
  ctaDescription: z.string().optional(),
});

export default function WebsiteSettings() {
    const { toast } = useToast();
    const firestore = useFirestore();

    const settingsRef = useMemoFirebase(() => {
        if (!firestore) return null;
        return doc(firestore, 'settings', 'website');
    }, [firestore]);

    const { data: settingsData, isLoading } = useDoc(settingsRef);

    const form = useForm<z.infer<typeof websiteSettingsSchema>>({
        resolver: zodResolver(websiteSettingsSchema),
        defaultValues: {
            ctaTitle: '',
            ctaDescription: '',
        }
    });

    useEffect(() => {
        if (settingsData) {
            form.reset(settingsData);
        }
    }, [settingsData, form]);

    const onSubmit = async (data: z.infer<typeof websiteSettingsSchema>) => {
        if (!settingsRef) {
            toast({ variant: "destructive", title: "Error", description: "Koneksi Firestore tidak tersedia." });
            return;
        }

        try {
            await setDoc(settingsRef, data, { merge: true });
            toast({ title: "Sukses!", description: "Pengaturan website berhasil diperbarui." });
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
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-10 w-32 ml-auto" />
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="space-y-6">
            <PartnerSettings />
            <Card>
                <CardHeader>
                    <CardTitle>Bagian Call to Action (CTA)</CardTitle>
                    <CardDescription>
                        Kelola judul dan deskripsi yang ditampilkan di bagian CTA pada halaman utama.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <FormField
                                control={form.control}
                                name="ctaTitle"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Judul CTA</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Siap Untuk Petualangan Skill Berikutnya?" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="ctaDescription"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Deskripsi CTA</FormLabel>
                                        <FormControl>
                                            <Textarea placeholder="Bergabunglah dengan komunitas inovator kami..." {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <div className="flex justify-end">
                                <Button type="submit" className="bg-primary text-white" disabled={form.formState.isSubmitting}>
                                    {form.formState.isSubmitting ? 'Menyimpan...' : 'Simpan Pengaturan CTA'}
                                </Button>
                            </div>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
}
