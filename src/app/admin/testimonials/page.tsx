
'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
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
import { useToast } from '@/hooks/use-toast';
import { FirestorePermissionError } from '@/firebase/errors';
import { errorEmitter } from '@/firebase/error-emitter';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';

const TestimonialsTable = () => {
    const firestore = useFirestore();
    const { toast } = useToast();

    const testimonialsQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'testimonials'), orderBy('createdAt', 'desc'));
    }, [firestore]);

    const { data: testimonials, isLoading, error } = useCollection(testimonialsQuery);

    const handleDelete = async (id: string) => {
        if (!firestore) return;
        const docRef = doc(firestore, 'testimonials', id);

        deleteDoc(docRef)
          .then(() => {
              toast({
                  title: "Sukses!",
                  description: "Testimoni berhasil dihapus.",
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
                title: "Gagal Menghapus",
                description: permissionError.message,
              });
          });
    };

    if (isLoading) {
        return (
             <div className="rounded-lg border bg-white dark:bg-gray-800">
                <table className="w-full text-left">
                    <thead className="font-display">
                        <tr className="bg-gray-50 dark:bg-gray-900/50">
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Penulis</th>
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Kutipan</th>
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Peran</th>
                            <th className="px-6 py-4 text-right text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Aksi</th>
                        </tr>
                    </thead>
                     <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <tr key={i}>
                                <td className="px-6 py-4"><Skeleton className="h-10 w-32" /></td>
                                <td className="px-6 py-4"><Skeleton className="h-5 w-64" /></td>
                                <td className="px-6 py-4"><Skeleton className="h-5 w-24" /></td>
                                <td className="px-6 py-4 text-right"><Skeleton className="h-8 w-8 ml-auto" /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    }

    if (error) {
        return <div className="text-center py-10 text-red-500">Error: Gagal memuat testimoni.</div>
    }

    if (!testimonials || testimonials.length === 0) {
        return (
            <div className="text-center py-16 border-2 border-dashed rounded-lg">
                <h3 className="text-xl font-bold text-primary dark:text-white">Belum Ada Testimoni</h3>
                <p className="text-gray-500 mt-2 mb-4">Mulai tambah testimoni pertama Anda sekarang.</p>
                 <Button asChild className="bg-accent-1 text-primary gap-2 text-sm font-bold hover:opacity-90 transition-opacity">
                    <Link href="/admin/testimonials/add">
                        <span className="material-symbols-outlined fill text-lg">add_circle</span>
                        <span className="truncate">Tambah Testimoni</span>
                    </Link>
                </Button>
            </div>
        )
    }
    
    return (
        <div className="rounded-lg border bg-white dark:bg-gray-800">
            <table className="w-full text-left min-w-[640px]">
                <thead className="font-display">
                    <tr className="bg-gray-50 dark:bg-gray-900/50">
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Penulis</th>
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Kutipan</th>
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Peran</th>
                        <th className="px-6 py-4 text-right text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Aksi</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {testimonials.map((testimonial) => (
                        <tr key={testimonial.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                    <Image src={testimonial.imageUrl} alt={testimonial.author} width={40} height={40} className="rounded-full object-cover h-10 w-10" />
                                    <span className="font-bold text-neutral dark:text-white">{testimonial.author}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-neutral dark:text-gray-300 text-sm italic">"{testimonial.quote.substring(0, 50)}..."</td>
                            <td className="px-6 py-4 text-gray-500 dark:text-gray-400 text-sm">{testimonial.role}</td>
                            <td className="px-6 py-4 text-sm font-medium text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                            <span className="material-symbols-outlined text-lg">more_vert</span>
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem asChild>
                                            <Link href={`/admin/testimonials/edit/${testimonial.id}`}>Ubah</Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                 <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-accent-2 focus:bg-accent-2/10 focus:text-accent-2">Hapus</DropdownMenuItem>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                    <AlertDialogTitle>Anda yakin ingin menghapus testimoni ini?</AlertDialogTitle>
                                                    <AlertDialogDescription>
                                                        Tindakan ini tidak dapat dibatalkan.
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                    <AlertDialogCancel>Batal</AlertDialogCancel>
                                                    <AlertDialogAction onClick={() => handleDelete(testimonial.id)}>Hapus</AlertDialogAction>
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
        </div>
    )
}

export default function AdminTestimonialsPage() {
    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="flex flex-wrap justify-between items-center gap-3 pb-6 font-display">
                <div className="flex min-w-72 flex-col gap-2">
                    <p className="text-primary dark:text-white text-3xl font-extrabold leading-tight tracking-[-0.033em]">Manajemen Testimoni</p>
                    <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Kelola testimoni yang ditampilkan di halaman utama.</p>
                </div>
                 <Button asChild className="bg-accent-1 text-primary gap-2 text-sm font-bold hover:opacity-90 transition-opacity">
                    <Link href="/admin/testimonials/add">
                        <span className="material-symbols-outlined fill text-lg">add_circle</span>
                        <span className="truncate">Tambah Testimoni</span>
                    </Link>
                </Button>
            </div>
            <TestimonialsTable />
        </div>
    );
}
