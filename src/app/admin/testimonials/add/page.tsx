
'use client';

import React, { useRef, useState } from 'react';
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
import { uploadTestimonialImage } from '../actions';
import Image from 'next/image';

const testimonialSchema = z.object({
    quote: z.string().min(10, "Kutipan minimal 10 karakter."),
    author: z.string().min(3, "Nama penulis minimal 3 karakter."),
    role: z.string().min(3, "Peran minimal 3 karakter."),
    imageUrl: z.string().url("URL gambar tidak valid.").optional().or(z.literal('')),
});

export default function AddTestimonialPage() {
    const router = useRouter();
    const { toast } = useToast();
    const firestore = useFirestore();
    const testimonialsCollection = firestore ? collection(firestore, 'testimonials') : null;

    const [isUploading, setIsUploading] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const form = useForm<z.infer<typeof testimonialSchema>>({
        resolver: zodResolver(testimonialSchema),
        defaultValues: {
            quote: "",
            author: "",
            role: "",
            imageUrl: "",
        },
    });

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

    const onSubmit = async (data: z.infer<typeof testimonialSchema>) => {
        if (!testimonialsCollection) {
            toast({ variant: "destructive", title: "Error", description: "Koneksi Firestore tidak tersedia." });
            return;
        }

        let finalImageUrl = data.imageUrl;
        const file = fileInputRef.current?.files?.[0];

        if (file) {
            setIsUploading(true);
            try {
                const formData = new FormData();
                formData.append('file', file);
                const result = await uploadTestimonialImage(formData);
                if (result.success && result.url) {
                    finalImageUrl = result.url;
                } else {
                    throw new Error(result.message || 'Gagal mengunggah file.');
                }
            } catch (error: any) {
                toast({ variant: "destructive", title: "Gagal Mengunggah", description: error.message });
                setIsUploading(false);
                return;
            }
        }
        
        if (!finalImageUrl) {
            toast({ variant: "destructive", title: "Validasi Gagal", description: "Gambar wajib diisi. Silakan unggah gambar." });
            setIsUploading(false);
            return;
        }

        const testimonialData = {
            ...data,
            imageUrl: finalImageUrl,
            createdAt: serverTimestamp(),
        };
        
        try {
            await addDoc(testimonialsCollection, testimonialData);
            toast({
                title: "Sukses!",
                description: `Testimoni dari "${data.author}" berhasil ditambahkan.`,
            });
            router.push('/admin/testimonials');
        } catch (serverError: any) {
             const permissionError = new FirestorePermissionError({
                path: testimonialsCollection.path,
                operation: 'create',
                requestResourceData: testimonialData,
              });
              errorEmitter.emit('permission-error', permissionError);
              toast({
                variant: "destructive",
                title: "Gagal Menambahkan Testimoni",
                description: permissionError.message,
              });
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-primary dark:text-white text-3xl font-extrabold font-display mb-6">Tambah Testimoni Baru</h1>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 bg-white dark:bg-gray-800 p-6 rounded-lg border">
                        <FormField
                            control={form.control}
                            name="quote"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Kutipan</FormLabel>
                                    <FormControl><Textarea placeholder="Isi kutipan testimoni di sini..." {...field} rows={4} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="author"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nama Penulis</FormLabel>
                                    <FormControl><Input placeholder="Contoh: Sarah W." {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="role"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Peran Penulis</FormLabel>
                                    <FormControl><Input placeholder="Contoh: Orang Tua Camper" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="imageUrl"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Gambar Penulis</FormLabel>
                                <div className="flex items-center gap-4">
                                    {previewUrl && (
                                        <Image src={previewUrl} alt="Pratinjau" width={80} height={80} className="rounded-full border p-1 object-cover h-20 w-20" />
                                    )}
                                    <Button type="button" variant="outline" className="w-full" onClick={() => fileInputRef.current?.click()}>
                                        <span className="material-symbols-outlined mr-2 text-sm">upload</span>
                                        Unggah Gambar
                                    </Button>
                                </div>
                                <FormControl>
                                    <Input type="file" className="hidden" ref={fileInputRef} onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />

                        <div className="flex justify-end items-center gap-4 pt-4">
                            <Button variant="outline" type="button" onClick={() => router.back()}>
                                Batal
                            </Button>
                            <Button type="submit" className="bg-accent-1 text-primary" disabled={form.formState.isSubmitting || isUploading}>
                                {isUploading ? 'Mengunggah...' : (form.formState.isSubmitting ? 'Menyimpan...' : 'Simpan Testimoni')}
                            </Button>
                        </div>
                    </form>
                </Form>
            </div>
        </div>
    );
}
