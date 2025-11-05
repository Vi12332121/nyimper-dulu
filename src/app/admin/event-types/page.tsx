
'use client';

import React, { useRef } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCollection, useFirestore, useMemoFirebase, useUser } from '@/firebase';
import { collection, addDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Switch } from '@/components/ui/switch';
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
} from "@/components/ui/alert-dialog"
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import Link from 'next/link';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';

const eventTypeSchema = z.object({
  name: z.string().min(3, "Nama jenis acara minimal 3 karakter."),
  description: z.string().min(10, "Deskripsi minimal 10 karakter."),
  startDate: z.string().min(1, "Tanggal mulai harus diisi."),
  endDate: z.string().min(1, "Tanggal selesai harus diisi."),
  isPublished: z.boolean().default(false),
});

type FormValues = z.infer<typeof eventTypeSchema>;

const AddEventTypeForm = () => {
    const { toast } = useToast();
    const firestore = useFirestore();
    const { isUserLoading } = useUser();
    const eventTypesCollection = useMemoFirebase(() => firestore ? collection(firestore, 'event-types') : null, [firestore]);

    const form = useForm<FormValues>({
        resolver: zodResolver(eventTypeSchema),
        defaultValues: {
            name: "",
            description: "",
            startDate: "",
            endDate: "",
            isPublished: false,
        },
    });

    const onSubmit: SubmitHandler<FormValues> = async (data) => {
        if (!eventTypesCollection) {
            toast({
                variant: "destructive",
                title: "Gagal",
                description: "Koneksi Firestore tidak tersedia.",
            });
            return;
        }

        const eventTypeData = {
          ...data,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };

        addDoc(eventTypesCollection, eventTypeData)
          .then(() => {
              toast({
                  title: "Sukses!",
                  description: `Jenis acara "${data.name}" berhasil dibuat.`,
              });
              form.reset();
          })
          .catch((serverError) => {
              const permissionError = new FirestorePermissionError({
                path: eventTypesCollection.path,
                operation: 'create',
                requestResourceData: eventTypeData,
              });
              errorEmitter.emit('permission-error', permissionError);
              toast({
                variant: "destructive",
                title: "Gagal Membuat Jenis Acara",
                description: permissionError.message,
              });
          });
    }
    
    return (
         <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 space-y-6"
            >
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Nama Jenis Acara</FormLabel>
                            <FormControl>
                                <Input placeholder="cth. Coding Camp" {...field} />
                            </FormControl>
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
                            <FormControl>
                                <Textarea placeholder="Jelaskan jenis acara ini secara singkat..." {...field} />
                            </FormControl>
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
                </div>
                 <FormField
                    control={form.control}
                    name="isPublished"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm dark:border-gray-700">
                            <div className="space-y-0.5">
                                <FormLabel>Publish</FormLabel>
                                <FormMessage />
                            </div>
                            <FormControl>
                                <Switch
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                />
                            </FormControl>
                        </FormItem>
                    )}
                />
                <Button type="submit" disabled={form.formState.isSubmitting || isUserLoading} className="bg-accent-1 text-primary hover:bg-accent-1/90">
                    {form.formState.isSubmitting ? 'Menyimpan...' : 'Tambah Jenis Acara'}
                </Button>
            </form>
        </Form>
    )
}

const EventTypesTable = () => {
    const firestore = useFirestore();
    const eventTypesQuery = useMemoFirebase(() => firestore ? collection(firestore, 'event-types') : null, [firestore]);
    const { data: eventTypes, isLoading, error } = useCollection(eventTypesQuery);
    const { toast } = useToast();

    const handleDelete = async (id: string) => {
        if (!firestore) return;
        const docRef = doc(firestore, 'event-types', id);

        deleteDoc(docRef)
          .then(() => {
              toast({
                  title: "Sukses!",
                  description: "Jenis acara berhasil dihapus.",
              });
          })
          .catch(async (serverError) => {
              const permissionError = new FirestorePermissionError({
                path: docRef.path,
                operation: 'delete',
              });
              errorEmitter.emit('permission-error', permissionError);
              toast({
                variant: "destructive",
                title: "Gagal Menghapus Jenis Acara",
                description: permissionError.message,
              });
          });
    };
    
    if (isLoading) return <p>Memuat jenis acara...</p>;
    if (error) return <p className="text-red-500">Gagal memuat data.</p>
    
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 mt-6 overflow-x-auto">
            <table className="w-full text-left min-w-max">
                <thead className="font-display">
                    <tr className="bg-gray-50 dark:bg-gray-900/50">
                        <th className="px-6 py-3 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Nama</th>
                        <th className="px-6 py-3 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Periode</th>
                        <th className="px-6 py-3 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-right text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Aksi</th>
                    </tr>
                </thead>
                 <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {eventTypes && eventTypes.map((type) => (
                        <tr key={type.id}>
                            <td className="px-6 py-4">
                                <p className="font-medium text-neutral dark:text-white">{type.name}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs truncate">{type.description}</p>
                            </td>
                            <td className="px-6 py-4 text-gray-500 dark:text-gray-400 text-sm">
                                {new Date(type.startDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })} - {new Date(type.endDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </td>
                             <td className="px-6 py-4">
                                <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${type.isPublished ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-gray-200 text-gray-700 dark:bg-gray-600 dark:text-gray-200'}`}>
                                    {type.isPublished ? 'Published' : 'Draft'}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                               <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                            <span className="material-symbols-outlined text-lg">more_vert</span>
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem asChild>
                                            <Link href={`/admin/event-types/edit/${type.id}`}>Ubah</Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                 <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-accent-2 focus:bg-accent-2/10 focus:text-accent-2">Hapus</DropdownMenuItem>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                <AlertDialogTitle>Anda yakin?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    Tindakan ini tidak dapat dibatalkan. Ini akan menghapus jenis acara secara permanen.
                                                </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                <AlertDialogCancel>Batal</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleDelete(type.id)}>Hapus</AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                        </AlertDialog>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </td>
                        </tr>
                    ))}
                 </tbody>
            </table>
            {(!eventTypes || eventTypes.length === 0) && <p className="text-center py-10 text-gray-500">Belum ada jenis acara yang dibuat.</p>}
        </div>
    )
}

export default function AdminEventTypesPage() {
    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="flex flex-wrap justify-between items-center gap-3 pb-6 font-display">
                <div className="flex min-w-72 flex-col gap-2">
                    <p className="text-primary dark:text-white text-3xl font-extrabold leading-tight tracking-[-0.033em]">Jenis Acara</p>
                    <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Kelola semua jenis acara untuk organisasi Anda.</p>
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                    <h2 className="text-xl font-bold text-primary dark:text-white font-display mb-4">Tambah Jenis Acara Baru</h2>
                    <AddEventTypeForm />
                </div>
                <div className="lg:col-span-2">
                    <EventTypesTable />
                </div>
            </div>
        </div>
    );
}
