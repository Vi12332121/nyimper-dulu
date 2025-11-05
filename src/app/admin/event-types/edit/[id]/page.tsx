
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
import { Switch } from '@/components/ui/switch';

const eventTypeSchema = z.object({
  name: z.string().min(3, "Nama jenis acara minimal 3 karakter."),
  description: z.string().min(10, "Deskripsi minimal 10 karakter."),
  startDate: z.string().min(1, "Tanggal mulai harus diisi."),
  endDate: z.string().min(1, "Tanggal selesai harus diisi."),
  isPublished: z.boolean().default(false),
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

export default function EditEventTypePage() {
    const router = useRouter();
    const params = useParams();
    const { id } = params;
    const { toast } = useToast();
    const firestore = useFirestore();

    const eventTypeRef = useMemoFirebase(() => {
        if (!firestore || !id) return null;
        return doc(firestore, 'event-types', id as string);
    }, [firestore, id]);

    const { data: eventTypeData, isLoading: isEventTypeLoading } = useDoc(eventTypeRef);

    const form = useForm<z.infer<typeof eventTypeSchema>>({
        resolver: zodResolver(eventTypeSchema),
    });

    useEffect(() => {
        if (eventTypeData) {
            form.reset({
                ...eventTypeData,
                startDate: formatDateForInput(eventTypeData.startDate),
                endDate: formatDateForInput(eventTypeData.endDate),
                isPublished: eventTypeData.isPublished || false,
            });
        }
    }, [eventTypeData, form]);

    const onSubmit = async (data: z.infer<typeof eventTypeSchema>) => {
        if (!eventTypeRef) {
            toast({ variant: "destructive", title: "Error", description: "Koneksi Firestore tidak tersedia." });
            return;
        }

        const updatedData = { ...data, updatedAt: serverTimestamp() };

        try {
            await updateDoc(eventTypeRef, updatedData);
            toast({ title: "Sukses!", description: `Jenis acara "${data.name}" berhasil diperbarui.` });
            router.push('/admin/event-types');
        } catch (serverError: any) {
             const permissionError = new FirestorePermissionError({
                path: eventTypeRef.path,
                operation: 'update',
                requestResourceData: updatedData,
              });
              errorEmitter.emit('permission-error', permissionError);
              toast({
                variant: "destructive",
                title: "Gagal Memperbarui Jenis Acara",
                description: permissionError.message,
              });
        }
    };

    if (isEventTypeLoading) {
        return (
            <div className="flex-1 p-8">
                 <div className="max-w-4xl mx-auto">
                    <div className="space-y-4">
                        <Skeleton className="h-10 w-1/2" />
                        <Skeleton className="h-6 w-3/4" />
                    </div>
                     <div className="space-y-8 mt-8">
                        <Skeleton className="h-64 w-full" />
                     </div>
                 </div>
            </div>
        )
    }

    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="max-w-4xl mx-auto">
                <div className="flex flex-col gap-2 mb-8">
                    <h1 className="text-primary dark:text-white text-3xl font-extrabold leading-tight tracking-[-0.033em] font-display">Ubah Jenis Acara</h1>
                    <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Perbarui detail jenis acara di bawah ini.</p>
                </div>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 space-y-6">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Nama Jenis Acara</FormLabel>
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
                                        <FormLabel>Deskripsi</FormLabel>
                                        <FormControl><Textarea {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <div className="grid grid-cols-1 gap-6">
                                <FormField
                                    control={form.control}
                                    name="startDate"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Tanggal Mulai</FormLabel>
                                            <FormControl><Input type="date" {...field} /></FormControl>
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
                                            <FormControl><Input type="date" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <FormField
                                control={form.control}
                                name="isPublished"
                                render={({ field }) => (
                                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm dark:border-gray-700">
                                        <div className="space-y-0.5">
                                            <FormLabel>Publish</FormLabel>
                                        </div>
                                        <FormControl>
                                            <Switch checked={field.value} onCheckedChange={field.onChange} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        </div>
                        <div className="flex justify-end items-center gap-4 pt-4">
                            <Button variant="outline" type="button" onClick={() => router.back()}>
                                Batal
                            </Button>
                            <Button className="bg-accent-1 text-primary gap-2" type="submit" disabled={form.formState.isSubmitting}>
                                <span className="material-symbols-outlined fill text-lg">save</span>
                                <span>Simpan Perubahan</span>
                            </Button>
                        </div>
                    </form>
                </Form>
            </div>
        </div>
    );
}
