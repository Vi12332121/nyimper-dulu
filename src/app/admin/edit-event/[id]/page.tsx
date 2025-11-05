
'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { useRouter, useParams } from 'next/navigation';
import { useFirestore, useDoc, useMemoFirebase, useCollection } from '@/firebase';
import { doc, updateDoc, serverTimestamp, collection } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import WysiwygEditor from '@/components/admin/wysiwyg-editor';
import { uploadEventHeaderImage } from '@/app/admin/events/actions';
import Image from 'next/image';

const eventSchema = z.object({
    name: z.string().min(3, "Nama acara minimal 3 karakter."),
    slug: z.string().min(3, "Slug minimal 3 karakter.").regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug hanya boleh berisi huruf kecil, angka, dan tanda hubung."),
    description: z.string().min(10, "Deskripsi lengkap minimal 10 karakter."),
    imageUrl: z.string().url("URL gambar tidak valid.").min(1, "URL gambar wajib diisi."),
    startDate: z.string().min(1, "Tanggal mulai harus diisi."),
    endDate: z.string().min(1, "Tanggal selesai harus diisi."),
    duration: z.string().min(1, "Durasi harus diisi."),
    location: z.string().min(1, "Lokasi harus diisi."),
    maxCapacity: z.coerce.number().min(1, "Kapasitas minimal 1."),
    instructorsNeeded: z.coerce.number().min(1, "Instruktur minimal 1."),
    registrationOpenDate: z.string().min(1, "Tanggal buka pendaftaran harus diisi."),
    registrationCloseDate: z.string().min(1, "Tanggal tutup pendaftaran harus diisi."),
    price: z.coerce.number().min(0, "Harga tidak boleh negatif."),
    categoryId: z.string().min(1, "Kategori harus dipilih."),
    tags: z.string().optional(),
});

function formatDateForInput(dateStr: string | undefined): string {
    if (!dateStr) return '';
    try {
        const date = new Date(dateStr);
        const userTimezoneOffset = date.getTimezoneOffset() * 60000;
        const adjustedDate = new Date(date.getTime() + userTimezoneOffset);
        
        const year = adjustedDate.getFullYear();
        const month = String(adjustedDate.getMonth() + 1).padStart(2, '0');
        const day = String(adjustedDate.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    } catch (e) {
        return '';
    }
}

function formatDateTimeForInput(dateTime: any | undefined): string {
    if (!dateTime) return '';
    try {
        const date = dateTime.toDate ? dateTime.toDate() : new Date(dateTime);
        if (isNaN(date.getTime())) return '';

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${year}-${month}-${day}T${hours}:${minutes}`;
    } catch (e) {
        return '';
    }
}


export default function EditEventPage() {
    const router = useRouter();
    const params = useParams();
    const { id } = params;
    const { toast } = useToast();
    const firestore = useFirestore();
    const [isUploading, setIsUploading] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const eventRef = useMemoFirebase(() => {
        if (!firestore || !id) return null;
        return doc(firestore, 'events', id as string);
    }, [firestore, id]);

    const { data: eventData, isLoading: isEventLoading } = useDoc(eventRef);
    const eventTypesQuery = useMemoFirebase(() => firestore ? collection(firestore, 'event-types') : null, [firestore]);
    const { data: eventTypes, isLoading: isLoadingEventTypes } = useCollection(eventTypesQuery);


    const form = useForm<z.infer<typeof eventSchema>>({
        resolver: zodResolver(eventSchema),
        defaultValues: {
            name: "",
            slug: "",
            description: "",
            imageUrl: "",
            startDate: "",
            endDate: "",
            duration: "",
            location: "",
            maxCapacity: 50,
            instructorsNeeded: 2,
            registrationOpenDate: "",
            registrationCloseDate: "",
            price: 499,
            categoryId: "",
            tags: "",
        },
    });
    
    useEffect(() => {
        if (eventData) {
            form.reset({
                ...eventData,
                categoryId: eventData.categoryId || '',
                tags: Array.isArray(eventData.tags) ? eventData.tags.join(', ') : '',
                startDate: formatDateForInput(eventData.startDate),
                endDate: formatDateForInput(eventData.endDate),
                registrationOpenDate: formatDateTimeForInput(eventData.registrationOpenDate),
                registrationCloseDate: formatDateTimeForInput(eventData.registrationCloseDate),
            });
            if (eventData.imageUrl) {
                setPreviewUrl(eventData.imageUrl);
            }
        }
    }, [eventData, form]);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewUrl(reader.result as string);
                form.setValue('imageUrl', reader.result as string, { shouldValidate: true });
            };
            reader.readAsDataURL(file);
        }
    };


    const onSubmit = async (data: z.infer<typeof eventSchema>) => {
        if (!eventRef || !eventTypes) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Koneksi Firestore atau data jenis acara tidak tersedia.",
            });
            return;
        }

        setIsUploading(true);
        let finalImageUrl = data.imageUrl;
        const file = fileInputRef.current?.files?.[0];

        // If there's a new file selected (previewUrl will be a data URL)
        if (file && previewUrl && previewUrl.startsWith('data:')) {
            try {
                const formData = new FormData();
                formData.append('file', file);
                const result = await uploadEventHeaderImage(formData);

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


        const selectedEventType = eventTypes.find(et => et.id === data.categoryId);

        const updatedEventData = {
            ...data,
            imageUrl: finalImageUrl,
            categoryName: selectedEventType ? selectedEventType.name : '',
            tags: data.tags?.split(',').map(tag => tag.trim()).filter(tag => tag) || [],
            updatedAt: serverTimestamp(),
        };

        try {
            await updateDoc(eventRef, updatedEventData);
            toast({
                title: "Sukses!",
                description: `Acara "${data.name}" berhasil diperbarui.`,
            });
            router.push('/admin/events');
        } catch (serverError: any) {
             const permissionError = new FirestorePermissionError({
                path: eventRef.path,
                operation: 'update',
                requestResourceData: updatedEventData,
              });
              errorEmitter.emit('permission-error', permissionError);
              toast({
                variant: "destructive",
                title: "Gagal Memperbarui Acara",
                description: permissionError.message,
              });
        } finally {
            setIsUploading(false);
        }
    };

    const generateSlug = () => {
        const name = form.getValues('name');
        const slug = name
            .toLowerCase()
            .replace(/&/g, 'dan')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/--+/g, '-')
            .replace(/^-+/, '')
            .replace(/-+$/, '');
        form.setValue('slug', slug);
    }

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        form.setValue('name', e.target.value);
    }
    
    if (isEventLoading) {
        return (
            <div className="flex-1 p-8">
                 <div className="max-w-4xl mx-auto">
                    <div className="space-y-4">
                        <Skeleton className="h-10 w-1/2" />
                        <Skeleton className="h-6 w-3/4" />
                    </div>
                     <div className="space-y-8 mt-8">
                        <Skeleton className="h-64 w-full" />
                        <Skeleton className="h-48 w-full" />
                        <Skeleton className="h-32 w-full" />
                     </div>
                 </div>
            </div>
        )
    }

    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="max-w-4xl mx-auto">
                <div className="flex flex-col gap-2 mb-8">
                    <h1 className="text-primary dark:text-white text-3xl font-extrabold leading-tight tracking-[-0.033em] font-display">Ubah Acara</h1>
                    <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Perbarui detail acara di bawah ini.</p>
                </div>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 space-y-6">
                            <h2 className="text-xl font-bold text-primary dark:text-white font-display">Detail Acara</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <FormField
                                    control={form.control}
                                    name="name"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Nama Acara</FormLabel>
                                            <FormControl>
                                                <Input placeholder="cth. Summer Coding Camp" {...field} onChange={handleNameChange} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="slug"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Slug URL</FormLabel>
                                            <div className="flex items-center gap-2">
                                                <FormControl>
                                                    <Input placeholder="cth. summer-coding-camp" {...field} />
                                                </FormControl>
                                                <Button type="button" variant="outline" onClick={generateSlug}>Generate</Button>
                                            </div>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="description"
                                    render={({ field }) => (
                                        <FormItem className="md:col-span-2">
                                            <FormLabel>Deskripsi Lengkap</FormLabel>
                                            <FormControl>
                                               <WysiwygEditor {...field} />
                                            </FormControl>
                                            <FormDescription>
                                                Gunakan editor untuk memformat teks Anda.
                                            </FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="imageUrl"
                                    render={({ field }) => (
                                    <FormItem className="md:col-span-2">
                                        <FormLabel>Gambar Header</FormLabel>
                                        <div className="flex items-center gap-4">
                                            {previewUrl && (
                                                <Image
                                                    src={previewUrl}
                                                    alt="Pratinjau Gambar Header"
                                                    width={120}
                                                    height={68}
                                                    className="rounded-md border p-1 object-cover aspect-video"
                                                />
                                            )}
                                            <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
                                                <span className="material-symbols-outlined mr-2 text-sm">upload</span>
                                                Ganti Gambar
                                            </Button>
                                            <FormControl>
                                                <Input
                                                    type="file"
                                                    className="hidden"
                                                    ref={fileInputRef}
                                                    onChange={handleFileChange}
                                                    accept="image/png, image/jpeg, image/webp"
                                                />
                                            </FormControl>
                                        </div>
                                         <FormDescription>
                                           Unggah gambar header untuk acara Anda.
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                     )}
                                />
                                <FormField
                                    control={form.control}
                                    name="startDate"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Tanggal Mulai</FormLabel>
                                            <FormControl>
                                                <Input type="date" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="endDate"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Tanggal Selesai</FormLabel>
                                            <FormControl>
                                                <Input type="date" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="duration"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Durasi</FormLabel>
                                            <FormControl>
                                                <Input placeholder="cth. 5 Hari, 9 pagi - 4 sore" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="location"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Lokasi</FormLabel>
                                            <FormControl>
                                                <Input placeholder="cth. Online atau Innovation Hub" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="maxCapacity"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Kapasitas Maksimum</FormLabel>
                                            <FormControl>
                                                <Input type="number" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="instructorsNeeded"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Instruktur yang Dibutuhkan</FormLabel>
                                            <FormControl>
                                                <Input type="number" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>
                        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 space-y-6">
                            <h2 className="text-xl font-bold text-primary dark:text-white font-display">Pendaftaran &amp; Harga</h2>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <FormField
                                    control={form.control}
                                    name="registrationOpenDate"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Pembukaan Pendaftaran</FormLabel>
                                            <FormControl>
                                                <Input type="datetime-local" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="registrationCloseDate"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Penutupan Pendaftaran</FormLabel>
                                            <FormControl>
                                                <Input type="datetime-local" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="price"
                                    render={({ field }) => (
                                        <FormItem className="md:col-span-2">
                                            <FormLabel>Harga ($)</FormLabel>
                                            <FormControl>
                                                <div className="relative">
                                                    <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">$</span>
                                                    <Input className="pl-7" type="number" {...field} />
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>
                        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 space-y-6">
                            <h2 className="text-xl font-bold text-primary dark:text-white font-display">Kategorisasi</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                               <FormField
                                    control={form.control}
                                    name="categoryId"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Jenis / Kategori Acara</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value} disabled={isLoadingEventTypes}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Pilih kategori..." />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    {isLoadingEventTypes ? (
                                                        <SelectItem value="loading" disabled>Memuat...</SelectItem>
                                                    ) : (
                                                        eventTypes?.map(type => (
                                                            <SelectItem key={type.id} value={type.id}>{type.name}</SelectItem>
                                                        ))
                                                    )}
                                                </SelectContent>
                                            </Select>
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
                                            <FormControl>
                                                <Input placeholder="cth. Musim Panas, Pemula" {...field} />
                                            </FormControl>
                                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Pisahkan tag dengan koma.</p>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>
                        <div className="flex justify-end items-center gap-4 pt-4">
                            <Button variant="outline" className="text-accent-2 border-accent-2/50 hover:bg-accent-2/10 hover:text-accent-2" type="button" onClick={() => router.back()}>
                                <span>Batal</span>
                            </Button>
                            <Button className="bg-accent-1 text-primary gap-2 text-sm font-bold hover:opacity-90 transition-opacity" type="submit" disabled={form.formState.isSubmitting || isUploading}>
                                <span className="material-symbols-outlined fill text-lg">save</span>
                                <span className="truncate">{isUploading ? 'Mengunggah...' : 'Simpan Perubahan'}</span>
                            </Button>
                        </div>
                    </form>
                </Form>
            </div>
        </div>
    );
}
