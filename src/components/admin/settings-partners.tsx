
'use client';

import React, { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, addDoc, doc, deleteDoc, serverTimestamp, query } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Skeleton } from '../ui/skeleton';
import { uploadPartnerLogo } from '@/app/admin/settings/actions';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { cn } from '@/lib/utils';

const partnerSchema = z.object({
  name: z.string().min(1, "Nama mitra wajib diisi."),
  logoUrl: z.string().url("URL logo tidak valid."),
});

const PartnerList = () => {
    const firestore = useFirestore();
    const { toast } = useToast();
    const partnersCollection = useMemoFirebase(() => firestore ? collection(firestore, 'settings/website/partners') : null, [firestore]);
    const { data: partners, isLoading } = useCollection(partnersCollection);
    
    const handleDelete = async (id: string) => {
        if (!partnersCollection) return;
        const partnerRef = doc(partnersCollection, id);
        try {
            await deleteDoc(partnerRef);
            toast({ title: "Sukses!", description: "Mitra berhasil dihapus." });
        } catch (error) {
             const permissionError = new FirestorePermissionError({ path: partnerRef.path, operation: 'delete' });
             errorEmitter.emit('permission-error', permissionError);
             toast({ variant: "destructive", title: "Gagal Menghapus", description: permissionError.message });
        }
    }

    if (isLoading) {
        return <div className="grid grid-cols-2 md:grid-cols-4 gap-4"><Skeleton className="h-24 w-full" /><Skeleton className="h-24 w-full" /><Skeleton className="h-24 w-full" /><Skeleton className="h-24 w-full" /></div>
    }

    return (
        <div>
            <h3 className="text-lg font-medium text-primary dark:text-white mb-4">Daftar Mitra Saat Ini</h3>
            {partners && partners.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {partners.map(partner => (
                        <div key={partner.id} className="relative group p-4 border rounded-lg flex flex-col items-center justify-center gap-2 bg-gray-50 dark:bg-gray-800">
                           <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                             <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button variant="ghost" size="icon" className="h-6 w-6 text-red-500 hover:bg-red-100">
                                      <span className="material-symbols-outlined text-sm">delete</span>
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Anda yakin ingin menghapus mitra ini?</AlertDialogTitle>
                                        <AlertDialogDescription>Tindakan ini tidak dapat dibatalkan.</AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Batal</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => handleDelete(partner.id)}>Hapus</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                           </div>
                           <Image src={partner.logoUrl} alt={partner.name} width={100} height={40} className="h-10 w-auto object-contain" />
                            <p className="text-xs text-center text-gray-500 dark:text-gray-400">{partner.name}</p>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-sm text-gray-500 dark:text-gray-400">Belum ada mitra yang ditambahkan.</p>
            )}
        </div>
    )
}


export default function PartnerSettings() {
    const { toast } = useToast();
    const firestore = useFirestore();
    const partnersCollection = useMemoFirebase(() => firestore ? collection(firestore, 'settings/website/partners') : null, [firestore]);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const form = useForm<{ name: string }>({
        defaultValues: { name: '' },
        resolver: zodResolver(z.object({ name: z.string().min(1, "Nama mitra wajib diisi.")})),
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
    

    const onSubmit = async (data: { name: string }) => {
        const file = fileInputRef.current?.files?.[0];
        if (!file) {
            toast({ variant: "destructive", title: "Validasi Gagal", description: "Silakan pilih file logo." });
            return;
        }
        if (!partnersCollection) return;
        
        setIsUploading(true);
        let logoUrl = '';
        try {
            const formData = new FormData();
            formData.append('file', file);
            const result = await uploadPartnerLogo(formData);
            if (result.success && result.url) {
                logoUrl = result.url;
            } else {
                throw new Error(result.message || 'Gagal mengunggah logo.');
            }
        } catch (error: any) {
            toast({ variant: "destructive", title: "Gagal Mengunggah", description: error.message });
            setIsUploading(false);
            return;
        }

        const partnerData = {
            name: data.name,
            logoUrl: logoUrl,
            createdAt: serverTimestamp(),
        };

        try {
            await addDoc(partnersCollection, partnerData);
            toast({ title: "Sukses!", description: "Mitra baru berhasil ditambahkan." });
            form.reset();
            setPreviewUrl(null);
            if (fileInputRef.current) fileInputRef.current.value = "";
        } catch (serverError: any) {
             const permissionError = new FirestorePermissionError({ path: partnersCollection.path, operation: 'create', requestResourceData: partnerData });
             errorEmitter.emit('permission-error', permissionError);
             toast({ variant: "destructive", title: "Gagal Menambahkan Mitra", description: permissionError.message });
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Bagian Partner</CardTitle>
                 <CardDescription>Tambahkan mitra baru yang akan ditampilkan di carousel halaman utama.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
                 <Form {...form}>
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium text-primary dark:text-white">Tambah Mitra Baru</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Nama Mitra</FormLabel>
                                        <FormControl>
                                            <Input placeholder="cth. Google" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormItem>
                                <FormLabel>Logo Mitra</FormLabel>
                                <div className="flex items-center gap-4">
                                    {previewUrl && <Image src={previewUrl} alt="pratinjau" width={80} height={32} className="h-8 object-contain" />}
                                    <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()} className="flex-1">
                                        <span className="material-symbols-outlined mr-2 text-sm">upload</span>
                                        Pilih File
                                    </Button>
                                </div>
                                <FormControl>
                                    <Input type="file" className="hidden" ref={fileInputRef} onChange={handleFileChange} accept="image/png, image/jpeg, image/webp, image/svg+xml" />
                                </FormControl>
                            </FormItem>
                        </div>
                        <div className="flex justify-end">
                            <Button type="button" onClick={form.handleSubmit(onSubmit)} disabled={isUploading} className={cn(isUploading && 'text-white')}>
                                {isUploading ? 'Menambahkan...' : 'Tambah Mitra'}
                            </Button>
                        </div>
                    </div>
                 </Form>

                <div className="border-t pt-8">
                    <PartnerList />
                </div>
            </CardContent>
        </Card>
    );
}
