
'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const storySchema = z.object({
    title: z.string().min(3, "Judul minimal 3 karakter."),
    description: z.string().optional(),
    embedUrl: z.string().url("Harap masukkan URL yang valid."),
    mediaType: z.enum(['image', 'video', 'instagram'], { required_error: "Jenis media harus dipilih." }),
});

export default function AddCampStoryPage() {
    const router = useRouter();
    const { toast } = useToast();
    const firestore = useFirestore();
    const storiesCollection = firestore ? collection(firestore, 'camp-stories') : null;

    const form = useForm<z.infer<typeof storySchema>>({
        resolver: zodResolver(storySchema),
        defaultValues: {
            title: "",
            description: "",
            embedUrl: "",
            mediaType: undefined,
        },
    });

    const onSubmit = async (data: z.infer<typeof storySchema>) => {
        if (!storiesCollection) {
            toast({ variant: "destructive", title: "Error", description: "Koneksi Firestore tidak tersedia." });
            return;
        }

        const storyData = {
            ...data,
            createdAt: serverTimestamp(),
        };
        
        try {
            await addDoc(storiesCollection, storyData);
            toast({
                title: "Sukses!",
                description: `Cerita "${data.title}" berhasil ditambahkan.`,
            });
            router.push('/admin/camp-stories');
        } catch (serverError: any) {
             const permissionError = new FirestorePermissionError({
                path: storiesCollection.path,
                operation: 'create',
                requestResourceData: storyData,
              });
              errorEmitter.emit('permission-error', permissionError);
              toast({
                variant: "destructive",
                title: "Gagal Menambahkan Cerita",
                description: permissionError.message,
              });
        }
    };

    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-primary dark:text-white text-3xl font-extrabold font-display mb-6">Tambah Item Galeri Baru</h1>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 bg-white dark:bg-gray-800 p-6 rounded-lg border">
                        <FormField
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Judul</FormLabel>
                                    <FormControl><Input placeholder="Momen seru di camp..." {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Deskripsi (Opsional)</FormLabel>
                                    <FormControl><Textarea placeholder="Deskripsi singkat tentang momen ini..." {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="embedUrl"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>URL Media</FormLabel>
                                    <FormControl><Input placeholder="https://instagram.com/p/..." {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="mediaType"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Jenis Media</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Pilih jenis media..." />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="image">Gambar</SelectItem>
                                            <SelectItem value="video">Video (YouTube/Vimeo)</SelectItem>
                                            <SelectItem value="instagram">Post Instagram</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="flex justify-end items-center gap-4 pt-4">
                            <Button variant="outline" type="button" onClick={() => router.back()}>
                                Batal
                            </Button>
                            <Button type="submit" className="bg-accent-1 text-primary" disabled={form.formState.isSubmitting}>
                                {form.formState.isSubmitting ? 'Menyimpan...' : 'Simpan Item'}
                            </Button>
                        </div>
                    </form>
                </Form>
            </div>
        </div>
    );
}

    