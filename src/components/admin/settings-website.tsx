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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";


const websiteSettingsSchema = z.object({
  registrationFee: z.coerce.number().min(0, "Biaya pendaftaran tidak boleh negatif."),
  ctaTitle: z.string().optional(),
  ctaDescription: z.string().optional(),
  partnersTitle: z.string().optional(),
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
            registrationFee: 0,
            ctaTitle: '',
            ctaDescription: '',
            partnersTitle: '',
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
        <Card>
            <CardHeader>
                <CardTitle>Pengaturan Konten Website</CardTitle>
                <CardDescription>
                    Kelola elemen dan konten di seluruh halaman situs web Anda dari satu tempat.
                </CardDescription>
            </CardHeader>
            <CardContent>
                 <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <Tabs defaultValue="landing" className="w-full">
                            <TabsList>
                                <TabsTrigger value="landing">Halaman Utama</TabsTrigger>
                                <TabsTrigger value="about" disabled>Tentang Kami</TabsTrigger>
                                <TabsTrigger value="contact" disabled>Kontak</TabsTrigger>
                            </TabsList>
                            <TabsContent value="landing" className="mt-6">
                                <div className="space-y-6">
                                    <div className="space-y-4 p-4 border rounded-lg">
                                        <h3 className="font-medium text-lg">Umum</h3>
                                        <FormField
                                            control={form.control}
                                            name="registrationFee"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Biaya Pendaftaran (Rp)</FormLabel>
                                                    <FormControl>
                                                        <div className="relative">
                                                            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">Rp</span>
                                                            <Input className="pl-8" type="number" {...field} />
                                                        </div>
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                    <div className="space-y-4 p-4 border rounded-lg">
                                        <h3 className="font-medium text-lg">Bagian Partner</h3>
                                        <FormField
                                            control={form.control}
                                            name="partnersTitle"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Judul Bagian Partner</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="MITRA YANG BEKERJA SAMA DENGAN KAMI" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                    <div className="space-y-4 p-4 border rounded-lg">
                                        <h3 className="font-medium text-lg">Bagian Call to Action (CTA)</h3>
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
                                    </div>
                                </div>
                            </TabsContent>
                             <TabsContent value="about">
                                <p className="text-sm text-gray-500">Pengaturan untuk halaman "Tentang Kami" akan tersedia di sini.</p>
                             </TabsContent>
                             <TabsContent value="contact">
                                 <p className="text-sm text-gray-500">Pengaturan untuk halaman "Kontak" akan tersedia di sini.</p>
                             </TabsContent>
                        </Tabs>

                        
                         <div className="flex justify-end pt-4">
                            <Button type="submit" className="bg-primary text-white" disabled={form.formState.isSubmitting}>
                                {form.formState.isSubmitting ? 'Menyimpan...' : 'Simpan Semua Pengaturan'}
                            </Button>
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
