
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
import { useRouter, useParams } from 'next/navigation';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const storySchema = z.object({
    title: z.string().min(3, "Judul minimal 3 karakter."),
    description: z.string().optional(),
    embedUrl: z.string().url("Harap masukkan URL yang valid."),
    mediaType: z.enum(['image', 'video', 'instagram'], { required_error: "Jenis media harus dipilih." }),
});

export default function EditCampStoryPage() {
    const router = useRouter();
    const params = useParams();
    const { id } = params;
    const { toast } = useToast();
    const firestore = useFirestore();

    const storyRef = useMemoFirebase(() => {
        if (!firestore || !id) return null;
        return doc(firestore, 'camp-stories', id as string);
    }, [firestore, id]);

    const { data: storyData, isLoading } = useDoc(storyRef);

    const form = useForm<z.infer<typeof storySchema>>({
        resolver: zodResolver(storySchema),
    });

    useEffect(() => {
        if (storyData) {
            form.reset(storyData);
        }
    }, [storyData, form]);

    const onSubmit = async (data: z.infer<typeof storySchema>) => {
        if (!storyRef) return;

        const updatedData = { ...data, updatedAt: serverTimestamp() };

        try {
            await updateDoc(storyRef, updatedData);
            toast({
                title: "Sukses!",
                description: `Cerita "${data.title}" berhasil diperbarui.`,
            });
            router.push('/admin/camp-stories');
        } catch (serverError: any) {
             const permissionError = new FirestorePermissionError({
                path: storyRef.path,
                operation: 'update',
                requestResourceData: updatedData,
              });
              errorEmitter.emit('permission-error', permissionError);
              toast({
                variant: "destructive",
                title: "Gagal Memperbarui Cerita",
                description: permissionError.message,
              });
        }
    };

    if (isLoading) {
        return (
            <div className="flex-1 p-8">
                 <div className="max-w-2xl mx-auto space-y-6">
                    <Skeleton className="h-10 w-1/2" />
                    <div className="space-y-8 bg-white dark:bg-gray-800 p-6 rounded-lg border">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-20 w-full" />
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                        <div className="flex justify-end">
                            <Skeleton className="h-10 w-24" />
                        </div>
                    </div>
                 </div>
            </div>
        )
    }

    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-primary dark:text-white text-3xl font-extrabold font-display mb-6">Ubah Item Galeri</h1>
                 <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 bg-white dark:bg-gray-800 p-6 rounded-lg border">
                        <FormField
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Judul</FormLabel>
                                    <FormControl><Input {...field} /></FormControl>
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
                                    <FormControl><Textarea {...field} /></FormControl>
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
                                    <FormControl><Input {...field} /></FormControl>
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
                                    <Select onValueChange={field.onChange} value={field.value}>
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
                                {form.formState.isSubmitting ? 'Menyimpan...' : 'Simpan Perubahan'}
                            </Button>
                        </div>
                    </form>
                </Form>
            </div>
        </div>
    );
}

    