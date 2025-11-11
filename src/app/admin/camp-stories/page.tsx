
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
} from "@/components/ui/alert-dialog"
import { useToast } from '@/hooks/use-toast';
import { FirestorePermissionError } from '@/firebase/errors';
import { errorEmitter } from '@/firebase/error-emitter';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

const mediaTypeClasses: { [key: string]: string } = {
    image: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    video: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    instagram: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200",
};

const getMediaTypeColor = (type: string) => {
    return mediaTypeClasses[type] || "bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200";
};

const StoriesTable = () => {
    const firestore = useFirestore();
    const { toast } = useToast();

    const storiesQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'camp-stories'), orderBy('createdAt', 'desc'));
    }, [firestore]);

    const { data: stories, isLoading, error } = useCollection(storiesQuery);

    const handleDelete = async (id: string) => {
        if (!firestore) return;
        const docRef = doc(firestore, 'camp-stories', id);

        deleteDoc(docRef)
          .then(() => {
              toast({
                  title: "Sukses!",
                  description: "Item galeri berhasil dihapus.",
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
                title: "Gagal Menghapus Item",
                description: permissionError.message,
              });
          });
    };

    if (isLoading) {
        return (
             <div className="rounded-lg border bg-white dark:bg-gray-800">
                <div className="w-full text-left">
                    <div className="font-display">
                        <div className="grid grid-cols-4 bg-gray-50 dark:bg-gray-900/50">
                            <div className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Judul</div>
                            <div className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Jenis Media</div>
                            <div className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Tanggal Dibuat</div>
                            <div className="px-6 py-4 text-right text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Aksi</div>
                        </div>
                    </div>
                     <div className="divide-y divide-gray-200 dark:divide-gray-700">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <div key={i} className="grid grid-cols-4 items-center">
                                <div className="h-[72px] px-6 py-4"><Skeleton className="h-6 w-48" /></div>
                                <div className="h-[72px] px-6 py-4"><Skeleton className="h-6 w-24" /></div>
                                <div className="h-[72px] px-6 py-4"><Skeleton className="h-6 w-32" /></div>
                                <div className="h-[72px] px-6 py-4 flex justify-end"><Skeleton className="h-8 w-8" /></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return <div className="text-center py-10 text-red-500">Error: Gagal memuat cerita camp.</div>
    }

    if (!stories || stories.length === 0) {
        return (
            <div className="text-center py-16 border-2 border-dashed rounded-lg">
                <h3 className="text-xl font-bold text-primary dark:text-white">Belum Ada Cerita Camp</h3>
                <p className="text-gray-500 mt-2 mb-4">Mulai tambah cerita pertama Anda sekarang.</p>
                 <Button asChild className="bg-accent-1 text-primary gap-2 text-sm font-bold hover:opacity-90 transition-opacity">
                    <Link href="/admin/camp-stories/add">
                        <span className="material-symbols-outlined fill text-lg">add_circle</span>
                        <span className="truncate">Tambah Item Galeri</span>
                    </Link>
                </Button>
            </div>
        )
    }
    
    return (
        <div className="rounded-lg border bg-white dark:bg-gray-800">
            <div className="w-full text-left min-w-[640px]">
                <div className="font-display">
                    <div className="grid grid-cols-4 items-center bg-gray-50 dark:bg-gray-900/50">
                        <div className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Judul</div>
                        <div className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Jenis Media</div>
                        <div className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Tanggal Dibuat</div>
                        <div className="px-6 py-4 text-right text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Aksi</div>
                    </div>
                </div>
                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                    {stories.map((story) => (
                        <div key={story.id} className="grid grid-cols-4 items-center hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                            <div className="px-6 py-4 text-neutral dark:text-white text-sm font-medium">{story.title}</div>
                            <div className="px-6 py-4">
                                <Badge className={`capitalize ${getMediaTypeColor(story.mediaType)}`}>{story.mediaType}</Badge>
                            </div>
                            <div className="px-6 py-4 text-gray-500 dark:text-gray-400 text-sm">
                                {story.createdAt ? new Date(story.createdAt.seconds * 1000).toLocaleDateString('id-ID') : 'N/A'}
                            </div>
                            <div className="px-6 py-4 text-sm font-medium text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                            <span className="material-symbols-outlined text-lg">more_vert</span>
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem asChild>
                                            <Link href={`/admin/camp-stories/edit/${story.id}`}>Ubah</Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                 <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-accent-2 focus:bg-accent-2/10 focus:text-accent-2">Hapus</DropdownMenuItem>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                    <AlertDialogTitle>Anda yakin ingin menghapus item ini?</AlertDialogTitle>
                                                    <AlertDialogDescription>
                                                        Tindakan ini tidak dapat dibatalkan. Ini akan menghapus item galeri secara permanen.
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                    <AlertDialogCancel>Batal</AlertDialogCancel>
                                                    <AlertDialogAction onClick={() => handleDelete(story.id)}>Hapus</AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                        </AlertDialog>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}


export default function AdminCampStoriesPage() {
    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="flex flex-wrap justify-between items-center gap-3 pb-6 font-display">
                <div className="flex min-w-72 flex-col gap-2">
                    <p className="text-primary dark:text-white text-3xl font-extrabold leading-tight tracking-[-0.033em]">Galeri Cerita Camp</p>
                    <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Kelola semua gambar dan video untuk galeri cerita camp.</p>
                </div>
                 <Button asChild className="bg-accent-1 text-primary gap-2 text-sm font-bold hover:opacity-90 transition-opacity">
                    <Link href="/admin/camp-stories/add">
                        <span className="material-symbols-outlined fill text-lg">add_circle</span>
                        <span className="truncate">Tambah Item Galeri</span>
                    </Link>
                </Button>
            </div>
            <StoriesTable />
        </div>
    );
}

    
