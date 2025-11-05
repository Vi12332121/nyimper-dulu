
'use client';

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '../ui/skeleton';

const seoSettingsSchema = z.object({
  siteTitle: z.string().min(1, "Judul situs wajib diisi."),
  metaDescription: z.string().min(1, "Deskripsi meta wajib diisi."),
});

export default function SeoSettings() {
    const { toast } = useToast();
    const firestore = useFirestore();

    const settingsRef = useMemoFirebase(() => {
        if (!firestore) return null;
        return doc(firestore, 'settings', 'seo');
    }, [firestore]);

    const { data: settingsData, isLoading } = useDoc(settingsRef);

    const form = useForm<z.infer<typeof seoSettingsSchema>>({
        resolver: zodResolver(seoSettingsSchema),
        defaultValues: {
            siteTitle: '',
            metaDescription: '',
        }
    });

    useEffect(() => {
        if (settingsData) {
            form.reset(settingsData);
        }
    }, [settingsData, form]);

    const onSubmit = async (data: z.infer<typeof seoSettingsSchema>) => {
        if (!settingsRef) {
            toast({ variant: "destructive", title: "Error", description: "Koneksi Firestore tidak tersedia." });
            return;
        }

        try {
            await setDoc(settingsRef, data, { merge: true });
            toast({ title: "Sukses!", description: "Pengaturan SEO berhasil diperbarui." });
        } catch (serverError: any) {
             const permissionError = new FirestorePermissionError({
                path: settingsRef.path,
                operation: 'update',
                requestResourceData: data,
              });
              errorEmitter.emit('permission-error', permissionError);
              toast({
                variant: "destructive",
                title: "Gagal Memperbarui Pengaturan SEO",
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
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-10 w-32 ml-auto" />
                </CardContent>
            </Card>
        )
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Pengaturan SEO</CardTitle>
                <CardDescription>
                    Kelola pengaturan SEO umum untuk situs web Anda.
                </CardDescription>
            </CardHeader>
            <CardContent>
                 <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="siteTitle"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Judul Situs</FormLabel>
                                    <FormControl><Input placeholder="cth. FutureSkills Camp" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="metaDescription"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Deskripsi Meta</FormLabel>
                                    <FormControl><Textarea placeholder="Deskripsi singkat tentang situs Anda untuk mesin pencari." {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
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
