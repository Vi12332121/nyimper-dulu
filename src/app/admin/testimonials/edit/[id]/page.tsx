
'use client';

import React, { useEffect, useRef, useState } from 'react';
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
import { uploadTestimonialImage } from '../../actions';
import Image from 'next/image';

const testimonialSchema = z.object({
    quote: z.string().min(10, "Kutipan minimal 10 karakter."),
    author: z.string().min(3, "Nama penulis minimal 3 karakter."),
    role: z.string().min(3, "Peran minimal 3 karakter."),
    imageUrl: z.string().url("URL gambar tidak valid.").optional().or(z.literal('')),
});

export default function EditTestimonialPage() {
    const router = useRouter();
    const params = useParams();
    const { id } = params;
    const { toast } = useToast();
    const firestore = useFirestore();

    const [isUploading, setIsUploading] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const testimonialRef = useMemoFirebase(() => {
        if (!firestore || !id) return null;
        return doc(firestore, 'testimonials', id as string);
    }, [firestore, id]);

    const { data: testimonialData, isLoading } = useDoc(testimonialRef);

    const form = useForm<z.infer<typeof testimonialSchema>>({
        resolver: zodResolver(testimonialSchema),
    });

    useEffect(() => {
        if (testimonialData) {
            form.reset(testimonialData);
             if (testimonialData.imageUrl) {
                setPreviewUrl(testimonialData.imageUrl);
            }
        }
    }, [testimonialData, form]);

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
        if (!testimonialRef) return;

        let finalImageUrl = data.imageUrl;
        const file = fileInputRef.current?.files?.[0];
        
        if (file && previewUrl && previewUrl.startsWith('data:')) {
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

        const updatedData = { 
            ...data,
            imageUrl: finalImageUrl, 
            updatedAt: serverTimestamp() 
        };

        try {
            await updateDoc(testimonialRef, updatedData);
            toast({
                title: "Sukses!",
                description: `Testimoni dari "${data.author}" berhasil diperbarui.`,
            });
            router.push('/admin/testimonials');
        } catch (serverError: any) {
             const permissionError = new FirestorePermissionError({
                path: testimonialRef.path,
                operation: 'update',
                requestResourceData: updatedData,
              });
              errorEmitter.emit('permission-error', permissionError);
              toast({
                variant: "destructive",
                title: "Gagal Memperbarui",
                description: permissionError.message,
              });
        } finally {
            setIsUploading(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex-1 p-8">
                 <div className="max-w-2xl mx-auto space-y-6">
                    <Skeleton className="h-10 w-1/2" />
                    <div className="space-y-8 bg-white dark:bg-gray-800 p-6 rounded-lg border">
                        <Skeleton className="h-24 w-full" />
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-20 w-full" />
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
                <h1 className="text-primary dark:text-white text-3xl font-extrabold font-display mb-6">Ubah Testimoni</h1>
                 <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 bg-white dark:bg-gray-800 p-6 rounded-lg border">
                       <FormField
                            control={form.control}
                            name="quote"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Kutipan</FormLabel>
                                    <FormControl><Textarea {...field} rows={4} /></FormControl>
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
                                    <FormControl><Input {...field} /></FormControl>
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
                                    <FormControl><Input {...field} /></FormControl>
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
                                        Ganti Gambar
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
                                 {isUploading ? 'Mengunggah...' : (form.formState.isSubmitting ? 'Menyimpan...' : 'Simpan Perubahan')}
                            </Button>
                        </div>
                    </form>
                </Form>
            </div>
        </div>
    );
}
