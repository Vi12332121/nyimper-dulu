
'use client';

import React, { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { uploadCampGalleryImage } from '../actions';
import Image from 'next/image';

const storySchema = z.object({
    title: z.string().min(3, "Judul minimal 3 karakter."),
    description: z.string().optional(),
    embedUrl: z.string().url("Harap masukkan URL yang valid.").or(z.literal('')),
    mediaType: z.enum(['image', 'video', 'instagram'], { required_error: "Jenis media harus dipilih." }),
});

export default function AddCampStoryPage() {
    const router = useRouter();
    const { toast } = useToast();
    const firestore = useFirestore();
    const storiesCollection = firestore ? collection(firestore, 'camp-stories') : null;

    const [isUploading, setIsUploading] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const form = useForm<z.infer<typeof storySchema>>({
        resolver: zodResolver(storySchema),
        defaultValues: {
            title: "",
            description: "",
            embedUrl: "",
            mediaType: undefined,
        },
    });

    const mediaType = form.watch('mediaType');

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


    const onSubmit = async (data: z.infer<typeof storySchema>) => {
        if (!storiesCollection) {
            toast({ variant: "destructive", title: "Error", description: "Koneksi Firestore tidak tersedia." });
            return;
        }

        let finalEmbedUrl = data.embedUrl;
        
        if (data.mediaType === 'image') {
            const file = fileInputRef.current?.files?.[0];
            if (!file) {
                form.setError('embedUrl', { message: 'Silakan unggah file gambar.' });
                return;
            }
            setIsUploading(true);
            try {
                const formData = new FormData();
                formData.append('file', file);
                const result = await uploadCampGalleryImage(formData);
                if (result.success && result.url) {
                    finalEmbedUrl = result.url;
                } else {
                    throw new Error(result.message || 'Gagal mengunggah file.');
                }
            } catch (error: any) {
                toast({ variant: "destructive", title: "Gagal Mengunggah", description: error.message });
                setIsUploading(false);
                return;
            }
        }


        const storyData = {
            ...data,
            embedUrl: finalEmbedUrl,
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
        } finally {
            setIsUploading(false);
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

                        {mediaType === 'image' && (
                             <FormField
                                control={form.control}
                                name="embedUrl"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Unggah Gambar</FormLabel>
                                    {previewUrl && (
                                        <Image src={previewUrl} alt="Pratinjau Gambar" width={200} height={200} className="rounded-md border p-1 object-cover aspect-square w-full max-w-sm" />
                                    )}
                                    <Button type="button" variant="outline" className="w-full" onClick={() => fileInputRef.current?.click()}>
                                        <span className="material-symbols-outlined mr-2 text-sm">upload</span>
                                        {previewUrl ? 'Ganti Gambar' : 'Pilih Gambar'}
                                    </Button>
                                    <FormControl>
                                        <Input type="file" className="hidden" ref={fileInputRef} onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" />
                                    </FormControl>
                                    <FormDescription>Unggah file gambar untuk galeri.</FormDescription>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                        )}

                        {(mediaType === 'video' || mediaType === 'instagram') && (
                             <FormField
                                control={form.control}
                                name="embedUrl"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>URL Media</FormLabel>
                                        <FormControl><Input placeholder="https://youtube.com/watch?v=..." {...field} /></FormControl>
                                         <FormDescription>
                                            Masukkan URL lengkap dari YouTube, Vimeo, atau Instagram.
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        )}

                        <div className="flex justify-end items-center gap-4 pt-4">
                            <Button variant="outline" type="button" onClick={() => router.back()}>
                                Batal
                            </Button>
                            <Button type="submit" className="bg-accent-1 text-primary" disabled={form.formState.isSubmitting || isUploading}>
                                {isUploading ? 'Mengunggah...' : (form.formState.isSubmitting ? 'Menyimpan...' : 'Simpan Item')}
                            </Button>
                        </div>
                    </form>
                </Form>
            </div>
        </div>
    );
}
