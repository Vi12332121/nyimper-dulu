
'use client';

import React, { useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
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
import { uploadFooterLogo, uploadHeroImage, uploadAboutImage } from '@/app/admin/settings/actions';
import Image from 'next/image';

const linkSchema = z.object({
  label: z.string().min(1, "Label is required"),
  url: z.string().min(1, "URL is required"),
});

const footerColumnSchema = z.object({
  title: z.string().min(1, "Title is required"),
  links: z.array(linkSchema),
});

const websiteSettingsSchema = z.object({
  heroImageUrl: z.string().url().optional().or(z.literal('')),
  aboutTitle: z.string().optional(),
  aboutDescription: z.string().optional(),
  aboutImageUrl: z.string().url().optional().or(z.literal('')),
  ctaTitle: z.string().optional(),
  ctaDescription: z.string().optional(),
  footerDescription: z.string().optional(),
  footerCopyright: z.string().optional(),
  footerLogoUrl: z.string().url().optional().or(z.literal('')),
  footerColumns: z.array(footerColumnSchema).optional(),
  footerSocialLinks: z.object({
    tiktok: z.string().url().optional().or(z.literal('')),
    instagram: z.string().url().optional().or(z.literal('')),
  }).optional(),
});

type WebsiteSettingsFormValues = z.infer<typeof websiteSettingsSchema>;

const HeroSettings = ({ form, isLoading }: { form: any, isLoading: boolean }) => {
    const { control } = form;
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const [isUploading, setIsUploading] = React.useState(false);
    const [previewUrl, setPreviewUrl] = React.useState<string | null>(form.getValues('heroImageUrl') || null);
    const { toast } = useToast();

    useEffect(() => {
        setPreviewUrl(form.getValues('heroImageUrl'));
    }, [form.getValues('heroImageUrl')]);

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setIsUploading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const result = await uploadHeroImage(formData);
            if (result.success && result.url) {
                form.setValue('heroImageUrl', result.url, { shouldValidate: true, shouldDirty: true });
                setPreviewUrl(result.url);
                toast({ title: 'Sukses', description: 'Gambar hero berhasil diunggah.' });
            } else {
                throw new Error(result.message || 'Gagal mengunggah gambar.');
            }
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Gagal', description: error.message });
        } finally {
            setIsUploading(false);
        }
    };

    if (isLoading) {
        return <Skeleton className="h-48 w-full" />
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Bagian Hero (Banner)</CardTitle>
                <CardDescription>Kelola gambar utama yang ditampilkan di bagian atas halaman utama.</CardDescription>
            </CardHeader>
            <CardContent>
                <FormItem>
                    <FormLabel>Gambar Banner</FormLabel>
                    {previewUrl && (
                        <div className="my-4">
                            <Image src={previewUrl} alt="Pratinjau gambar hero" width={400} height={225} className="rounded-md border p-1 aspect-video object-cover" />
                        </div>
                    )}
                    <div className="flex items-center gap-4">
                        <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()} disabled={isUploading}>
                            {isUploading ? 'Mengunggah...' : (previewUrl ? 'Ganti Gambar' : 'Unggah Gambar')}
                        </Button>
                    </div>
                    <FormControl>
                        <Input type="file" className="hidden" ref={fileInputRef} onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            </CardContent>
        </Card>
    );
};

const AboutUsSettings = ({ form, isLoading }: { form: any, isLoading: boolean }) => {
    const { control } = form;
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const [isUploading, setIsUploading] = React.useState(false);
    const [previewUrl, setPreviewUrl] = React.useState<string | null>(form.getValues('aboutImageUrl') || null);
    const { toast } = useToast();

    useEffect(() => {
        setPreviewUrl(form.getValues('aboutImageUrl'));
    }, [form.getValues('aboutImageUrl')]);

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setIsUploading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const result = await uploadAboutImage(formData);
            if (result.success && result.url) {
                form.setValue('aboutImageUrl', result.url, { shouldValidate: true, shouldDirty: true });
                setPreviewUrl(result.url);
                toast({ title: 'Sukses', description: 'Gambar "Tentang Kami" berhasil diunggah.' });
            } else {
                throw new Error(result.message || 'Gagal mengunggah gambar.');
            }
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Gagal', description: error.message });
        } finally {
            setIsUploading(false);
        }
    };

    if (isLoading) {
        return <Skeleton className="h-64 w-full" />
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Bagian Tentang Kami</CardTitle>
                <CardDescription>Kelola konten untuk bagian "Tentang Kami" di halaman utama.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <FormField
                    control={control}
                    name="aboutTitle"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Judul "Tentang Kami"</FormLabel>
                            <FormControl><Input placeholder="Tentang FutureSkillsCamp" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={control}
                    name="aboutDescription"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Deskripsi "Tentang Kami"</FormLabel>
                            <FormControl><Textarea placeholder="Jelaskan secara singkat tentang camp Anda..." {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormItem>
                    <FormLabel>Gambar "Tentang Kami"</FormLabel>
                    {previewUrl && (
                        <div className="my-4">
                            <Image src={previewUrl} alt="Pratinjau gambar tentang kami" width={400} height={225} className="rounded-md border p-1 aspect-video object-cover" />
                        </div>
                    )}
                    <div className="flex items-center gap-4">
                        <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()} disabled={isUploading}>
                            {isUploading ? 'Mengunggah...' : (previewUrl ? 'Ganti Gambar' : 'Unggah Gambar')}
                        </Button>
                    </div>
                    <FormControl>
                        <Input type="file" className="hidden" ref={fileInputRef} onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            </CardContent>
        </Card>
    );
}

const FooterSettings = ({ form, isLoading }: { form: any, isLoading: boolean }) => {
    const { control, register } = form;
    const { fields, append, remove } = useFieldArray({
        control,
        name: "footerColumns",
    });

    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const [isUploading, setIsUploading] = React.useState(false);
    const [previewUrl, setPreviewUrl] = React.useState<string | null>(form.getValues('footerLogoUrl') || null);
    const { toast } = useToast();

    useEffect(() => {
        setPreviewUrl(form.getValues('footerLogoUrl'));
    }, [form.getValues('footerLogoUrl')]);

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setIsUploading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const result = await uploadFooterLogo(formData);
            if (result.success && result.url) {
                form.setValue('footerLogoUrl', result.url, { shouldValidate: true });
                setPreviewUrl(result.url);
                toast({ title: 'Sukses', description: 'Logo footer berhasil diunggah.' });
            } else {
                throw new Error(result.message || 'Gagal mengunggah logo.');
            }
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Gagal', description: error.message });
        } finally {
            setIsUploading(false);
        }
    };


    if (isLoading) {
      return <Skeleton className="h-96 w-full" />
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Pengaturan Footer</CardTitle>
                <CardDescription>Kelola semua konten yang ditampilkan di footer website.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-4">
                    <h3 className="font-medium text-lg">Konten Umum</h3>
                    <FormField
                        control={control}
                        name="footerCopyright"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Teks Copyright</FormLabel>
                                <FormControl><Input placeholder="© 2025 futureskillscamp by eudeka.id" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormItem>
                        <FormLabel>Logo Footer</FormLabel>
                        <div className="flex items-center gap-4">
                            {previewUrl && <Image src={previewUrl} alt="pratinjau logo" width={180} height={40} className="h-10 w-auto bg-gray-700 p-2 rounded" />}
                            <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()} disabled={isUploading}>
                                {isUploading ? 'Mengunggah...' : 'Unggah Logo'}
                            </Button>
                        </div>
                        <FormControl>
                            <Input type="file" className="hidden" ref={fileInputRef} onChange={handleFileChange} accept="image/png, image/jpeg, image/webp, image/svg+xml" />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                </div>

                <div className="space-y-4 pt-6 border-t">
                    <h3 className="font-medium text-lg">Kolom Link Footer</h3>
                    {fields.map((field, index) => (
                        <div key={field.id} className="space-y-3 p-4 border rounded-md">
                             <FormField
                                control={control}
                                name={`footerColumns.${index}.title`}
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Judul Kolom</FormLabel>
                                        <FormControl><Input {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <h4 className="font-medium text-sm">Links</h4>
                            <LinkColumnFields nestIndex={index} control={control} register={register} />
                            <Button type="button" variant="destructive" size="sm" onClick={() => remove(index)}>Hapus Kolom</Button>
                        </div>
                    ))}
                    <Button type="button" variant="outline" onClick={() => append({ title: '', links: [{label: '', url: ''}] })}>Tambah Kolom</Button>
                </div>
                 <div className="space-y-4 pt-6 border-t">
                    <h3 className="font-medium text-lg">Tautan Sosial Media</h3>
                     <FormField
                        control={control}
                        name="footerSocialLinks.tiktok"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>URL TikTok</FormLabel>
                                <FormControl><Input {...field} placeholder="https://www.tiktok.com/@futureskillscamp" /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={control}
                        name="footerSocialLinks.instagram"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>URL Instagram</FormLabel>
                                <FormControl><Input {...field} placeholder="https://www.instagram.com/futureskillscamp/" /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
            </CardContent>
        </Card>
    );
};

const LinkColumnFields = ({ nestIndex, control, register }: {nestIndex: number, control: any, register: any}) => {
    const { fields, remove, append } = useFieldArray({
        control,
        name: `footerColumns.${nestIndex}.links`
    });

    return (
        <div className="space-y-3">
            {fields.map((item, k) => (
                <div key={item.id} className="flex items-end gap-2">
                    <FormField
                        control={control}
                        name={`footerColumns.${nestIndex}.links.${k}.label`}
                        render={({ field }) => (
                            <FormItem className="flex-1">
                                <FormLabel className="text-xs">Label</FormLabel>
                                <FormControl><Input {...field} placeholder="Label Link" /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={control}
                        name={`footerColumns.${nestIndex}.links.${k}.url`}
                        render={({ field }) => (
                            <FormItem className="flex-1">
                                <FormLabel className="text-xs">URL</FormLabel>
                                <FormControl><Input {...field} placeholder="/path-atau-url" /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="button" variant="ghost" size="icon" onClick={() => remove(k)}><span className="material-symbols-outlined text-sm">delete</span></Button>
                </div>
            ))}
             <Button type="button" size="sm" variant="outline" onClick={() => append({ label: "", url: "" })}>Tambah Link</Button>
        </div>
    );
}

export default function WebsiteSettings() {
    const { toast } = useToast();
    const firestore = useFirestore();

    const settingsRef = useMemoFirebase(() => {
        if (!firestore) return null;
        return doc(firestore, 'settings', 'website');
    }, [firestore]);

    const { data: settingsData, isLoading } = useDoc(settingsRef);

    const form = useForm<WebsiteSettingsFormValues>({
        resolver: zodResolver(websiteSettingsSchema),
        defaultValues: {
            heroImageUrl: '',
            aboutTitle: '',
            aboutDescription: '',
            aboutImageUrl: '',
            ctaTitle: '',
            ctaDescription: '',
            footerCopyright: '',
            footerLogoUrl: '',
            footerColumns: [],
            footerSocialLinks: { tiktok: '', instagram: '' },
        }
    });

    useEffect(() => {
        if (settingsData) {
            form.reset(settingsData as WebsiteSettingsFormValues);
        }
    }, [settingsData, form]);

    const onSubmit = async (data: WebsiteSettingsFormValues) => {
        if (!settingsRef) {
            toast({ variant: "destructive", title: "Error", description: "Koneksi Firestore tidak tersedia." });
            return;
        }

        try {
            // Ensure empty arrays are handled correctly
            const dataToSave = {
                ...data,
                footerColumns: data.footerColumns || [],
            };
            await setDoc(settingsRef, dataToSave, { merge: true });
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
    
    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="space-y-6">
                    <HeroSettings form={form} isLoading={isLoading} />
                    <AboutUsSettings form={form} isLoading={isLoading} />
                    <PartnerSettings />
                    <Card>
                        <CardHeader>
                            <CardTitle>Bagian Call to Action (CTA)</CardTitle>
                            <CardDescription>
                                Kelola judul dan deskripsi yang ditampilkan di bagian CTA pada halaman utama.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-6">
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
                        </CardContent>
                    </Card>
                    <FooterSettings form={form} isLoading={isLoading} />
                </div>
                 <div className="flex justify-end">
                    <Button type="submit" className="bg-primary text-white" disabled={form.formState.isSubmitting}>
                        {form.formState.isSubmitting ? 'Menyimpan...' : 'Simpan Semua Pengaturan'}
                    </Button>
                </div>
            </form>
        </Form>
    );
}
