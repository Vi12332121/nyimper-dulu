
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCollection, useMemoFirebase, useFirestore } from '@/firebase';
import { collection, deleteDoc, doc } from 'firebase/firestore';
import { Skeleton } from '../ui/skeleton';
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
import { Button } from '../ui/button';
import { useToast } from '@/hooks/use-toast';
import { FirestorePermissionError } from '@/firebase/errors';
import { errorEmitter } from '@/firebase/error-emitter';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from '../ui/dropdown-menu';

const statusClasses: { [key: string]: string } = {
    "Akan Datang": "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200",
    "Aktif": "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200",
    "Selesai": "bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200",
    "Pendaftaran Dibuka": "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200",
    "Dibatalkan": "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200",
};

const getStatusColor = (status: string) => {
    return statusClasses[status] || "bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200";
};

export default function EventsGrid() {
    const firestore = useFirestore();
    const { toast } = useToast();
    
    const eventsQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return collection(firestore, 'events');
    }, [firestore]);

    const { data: events, isLoading, error } = useCollection(eventsQuery);

    const handleDelete = async (id: string) => {
        if (!firestore) return;
        const docRef = doc(firestore, 'events', id);

        deleteDoc(docRef)
          .then(() => {
              toast({
                  title: "Sukses!",
                  description: "Acara berhasil dihapus.",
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
                title: "Gagal Menghapus Acara",
                description: permissionError.message,
              });
          });
    };

    if (isLoading) {
        return (
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                        <Skeleton className="h-40 w-full" />
                        <div className="p-4 space-y-3">
                            <Skeleton className="h-5 w-3/4" />
                            <Skeleton className="h-4 w-1/2" />
                            <Skeleton className="h-4 w-1/4" />
                        </div>
                    </div>
                ))}
            </div>
        );
    }
    
    if (error) {
        return <div className="text-center py-10 text-red-500">Error: Gagal memuat data acara.</div>
    }

    if (!events || events.length === 0) {
        return <div className="text-center py-10 text-gray-500">Belum ada acara yang dibuat.</div>
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {events.map((event) => (
                <div key={event.id} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col group">
                     <div className="relative">
                        <Image src={event.imageUrl} alt={event.name} data-ai-hint="event illustration" width={400} height={200} className="w-full h-40 object-cover" />
                         <span className={`absolute top-2 right-2 inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(event.status)}`}>
                            {event.status}
                        </span>
                     </div>
                     <div className="p-4 flex flex-col flex-grow">
                         <p className="text-xs text-accent-1 font-bold">{event.categoryName}</p>
                         <h3 className="font-bold text-base text-primary dark:text-white truncate mt-1">{event.name}</h3>
                         <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{new Date(event.startDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric'})}</p>
                         <div className="mt-4 flex-grow"></div>
                         <div className="flex items-center justify-between mt-2">
                             <div className="text-sm text-gray-500 dark:text-gray-400">
                                <strong>0</strong>/{event.maxCapacity} Terdaftar
                             </div>
                             <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                         <span className="material-symbols-outlined text-lg">more_vert</span>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem asChild>
                                        <Link href={`/events/${event.slug || event.id}`} target="_blank">Lihat Detail</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href={`/admin/edit-event/${event.id}`}>Ubah</Link>
                                    </DropdownMenuItem>
                                     <DropdownMenuSeparator />
                                     <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                             <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-accent-2 focus:bg-accent-2/10 focus:text-accent-2">Hapus</DropdownMenuItem>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Anda yakin ingin menghapus acara ini?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    Tindakan ini tidak dapat dibatalkan. Ini akan menghapus acara secara permanen.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Batal</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleDelete(event.id)}>Hapus</AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </DropdownMenuContent>
                             </DropdownMenu>
                         </div>
                     </div>
                </div>
            ))}
        </div>
    );
}
