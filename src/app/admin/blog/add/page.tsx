
'use client';

import React, { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useFirestore, useUser } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import WysiwygEditor from '@/components/admin/wysiwyg-editor';
import { uploadBlogHeaderImage } from '@/app/admin/blog/actions';
import Image from 'next/image';

const blogPostSchema = z.object({
    title: z.string().min(3, "Judul minimal 3 karakter."),
    slug: z.string().min(3, "Slug minimal 3 karakter.").regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug hanya boleh berisi huruf kecil, angka, dan tanda hubung."),
    excerpt: z.string().min(10, "Ringkasan minimal 10 karakter.").max(200, "Ringkasan maksimal 200 karakter."),
    content: z.string().min(50, "Konten minimal 50 karakter."),
    imageUrl: z.string().url("URL gambar tidak valid.").optional().or(z.literal('')),
    tags: z.string().optional(),
    status: z.enum(['draft', 'published']).default('draft'),
});


export default function AddBlogPostPage() {
    const router = useRouter();
    const { toast } = useToast();
    const firestore = useFirestore();
    const { user, isUserLoading } = useUser();
    const [isUploading, setIsUploading] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const blogCollection = firestore ? collection(firestore, 'blog') : null;

    const form = useForm<z.infer<typeof blogPostSchema>>({
        resolver: zodResolver(blogPostSchema),
        defaultValues: {
            title: "",
            slug: "",
            excerpt: "",
            content: "",
            imageUrl: "",
            tags: "",
            status: "draft",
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

    const onSubmit = async (data: z.infer<typeof blogPostSchema>) => {
        if (!user) {
            toast({ variant: "destructive", title: "Otentikasi Diperlukan" });
            return;
        }

        if (!blogCollection) {
            toast({ variant: "destructive", title: "Error", description: "Koneksi Firestore tidak tersedia." });
            return;
        }
        
        setIsUploading(true);
        let finalImageUrl = data.imageUrl;
        const file = fileInputRef.current?.files?.[0];

        if (file) {
            try {
                const formData = new FormData();
                formData.append('file', file);
                const result = await uploadBlogHeaderImage(formData);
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
            toast({ variant: "destructive", title: "Validasi Gagal", description: "Gambar utama wajib diisi. Silakan unggah gambar." });
            setIsUploading(false);
            return;
        }


        const postData = {
            ...data,
            imageUrl: finalImageUrl,
            authorId: user.uid,
            authorName: user.displayName || 'Admin',
            authorAvatar: user.photoURL || '',
            tags: data.tags?.split(',').map(tag => tag.trim()).filter(tag => tag) || [],
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
            publishedAt: data.status === 'published' ? serverTimestamp() : null,
        };
        
        try {
            await addDoc(blogCollection, postData);
            toast({
                title: "Sukses!",
                description: `Postingan "${data.title}" berhasil dibuat.`,
            });
            router.push('/admin/blog');
        } catch (serverError: any) {
             const permissionError = new FirestorePermissionError({
                path: blogCollection.path,
                operation: 'create',
                requestResourceData: postData,
              });
              errorEmitter.emit('permission-error', permissionError);
              toast({
                variant: "destructive",
                title: "Gagal Membuat Postingan",
                description: permissionError.message,
              });
        } finally {
            setIsUploading(false);
        }
    };
    
    const generateSlug = () => {
        const title = form.getValues('title');
        const slug = title
            .toLowerCase()
            .replace(/&/g, 'dan')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/--+/g, '-')
            .replace(/^-+/, '')
            .replace(/-+$/, '');
        form.setValue('slug', slug);
    }

    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-primary dark:text-white text-3xl font-extrabold font-display mb-6">Buat Postingan Blog Baru</h1>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                <FormField
                                    control={form.control}
                                    name="title"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Judul Postingan</FormLabel>
                                            <FormControl><Input placeholder="Judul yang menarik..." {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="content"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Konten</FormLabel>
                                            <FormControl><WysiwygEditor {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                 <FormField
                                    control={form.control}
                                    name="excerpt"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Ringkasan</FormLabel>
                                            <FormControl><Textarea placeholder="Ringkasan singkat untuk pratinjau (maks 200 karakter)" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <div className="lg:col-span-1 space-y-6">
                                <div className="p-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 space-y-4">
                                     <h3 className="text-lg font-bold text-primary dark:text-white font-display">Publikasi</h3>
                                     <FormField
                                        control={form.control}
                                        name="status"
                                        render={({ field }) => (
                                            <FormItem className="flex flex-row items-center justify-between rounded-lg">
                                                <FormLabel>Status</FormLabel>
                                                <FormControl>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-sm">{field.value === 'draft' ? 'Draft' : 'Published'}</span>
                                                        <Switch
                                                            checked={field.value === 'published'}
                                                            onCheckedChange={(checked) => field.onChange(checked ? 'published' : 'draft')}
                                                        />
                                                    </div>
                                                </FormControl>
                                            </FormItem>
                                        )}
                                    />
                                    <Button className="w-full bg-accent-1 text-primary gap-2 text-sm font-bold hover:opacity-90 transition-opacity" type="submit" disabled={form.formState.isSubmitting || isUserLoading || isUploading}>
                                        <span className="material-symbols-outlined fill text-lg">save</span>
                                        <span className="truncate">{isUploading ? 'Mengunggah...' : (form.getValues('status') === 'published' ? 'Publikasikan' : 'Simpan Draft')}</span>
                                    </Button>
                                </div>
                                <div className="p-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 space-y-4">
                                    <h3 className="text-lg font-bold text-primary dark:text-white font-display">Pengaturan</h3>
                                    <FormField
                                        control={form.control}
                                        name="slug"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Slug URL</FormLabel>
                                                <div className="flex items-center gap-2">
                                                    <FormControl><Input placeholder="url-unik-untuk-postingan" {...field} /></FormControl>
                                                </div>
                                                 <Button type="button" variant="link" size="sm" className="p-0 h-auto" onClick={generateSlug}>Generate dari Judul</Button>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="tags"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Tag</FormLabel>
                                                <FormControl><Input placeholder="cth. AI, Edukasi, Inovasi" {...field} /></FormControl>
                                                <FormDescription>Pisahkan tag dengan koma.</FormDescription>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                                 <div className="p-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 space-y-4">
                                    <h3 className="text-lg font-bold text-primary dark:text-white font-display">Gambar Utama</h3>
                                    <FormField
                                        control={form.control}
                                        name="imageUrl"
                                        render={({ field }) => (
                                        <FormItem>
                                            {previewUrl && (
                                                <Image src={previewUrl} alt="Pratinjau Gambar" width={400} height={225} className="rounded-md border p-1 object-cover aspect-video w-full" />
                                            )}
                                            <Button type="button" variant="outline" className="w-full" onClick={() => fileInputRef.current?.click()}>
                                                <span className="material-symbols-outlined mr-2 text-sm">upload</span>
                                                Unggah Gambar
                                            </Button>
                                            <FormControl>
                                                <Input type="file" className="hidden" ref={fileInputRef} onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                        )}
                                    />
                                </div>
                            </div>
                        </div>
                    </form>
                </Form>
            </div>
        </div>
    );
}

    