
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useCollection, useFirestore, useMemoFirebase, useUser } from '@/firebase';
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

const statusClasses: { [key: string]: string } = {
    "draft": "bg-gray-200 text-gray-700 dark:bg-gray-600 dark:text-gray-200",
    "published": "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200",
};

const getStatusColor = (status: string) => {
    return statusClasses[status] || "bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200";
};

const BlogPostsTable = () => {
    const firestore = useFirestore();
    const { toast } = useToast();

    const postsQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'blog'), orderBy('createdAt', 'desc'));
    }, [firestore]);

    const { data: posts, isLoading, error } = useCollection(postsQuery);

    const handleDelete = async (id: string) => {
        if (!firestore) return;
        const docRef = doc(firestore, 'blog', id);

        deleteDoc(docRef)
          .then(() => {
              toast({
                  title: "Sukses!",
                  description: "Postingan blog berhasil dihapus.",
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
                title: "Gagal Menghapus Postingan",
                description: permissionError.message,
              });
          });
    };

    if (isLoading) {
        return (
             <div className="flex overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                <table className="w-full text-left">
                    <thead className="font-display">
                        <tr className="bg-gray-50 dark:bg-gray-900/50">
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Judul</th>
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Penulis</th>
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Tanggal Publikasi</th>
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Aksi</th>
                        </tr>
                    </thead>
                     <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <tr key={i}>
                                <td className="h-[72px] px-6 py-4"><Skeleton className="h-6 w-48" /></td>
                                <td className="h-[72px] px-6 py-4"><Skeleton className="h-6 w-32" /></td>
                                <td className="h-[72px] px-6 py-4"><Skeleton className="h-6 w-24" /></td>
                                <td className="h-[72px] px-6 py-4"><Skeleton className="h-6 w-24" /></td>
                                <td className="h-[72px] px-6 py-4"><Skeleton className="h-8 w-8" /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    }

    if (error) {
        return <div className="text-center py-10 text-red-500">Error: Gagal memuat postingan blog.</div>
    }

    if (!posts || posts.length === 0) {
        return (
            <div className="text-center py-16 border-2 border-dashed rounded-lg">
                <h3 className="text-xl font-bold text-primary dark:text-white">Belum Ada Postingan Blog</h3>
                <p className="text-gray-500 mt-2 mb-4">Mulai tulis postingan pertama Anda sekarang.</p>
                 <Button asChild className="bg-accent-1 text-primary gap-2 text-sm font-bold hover:opacity-90 transition-opacity">
                    <Link href="/admin/blog/add">
                        <span className="material-symbols-outlined fill text-lg">add_circle</span>
                        <span className="truncate">Buat Postingan Baru</span>
                    </Link>
                </Button>
            </div>
        )
    }
    
    return (
        <div className="flex overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            <table className="w-full text-left min-w-[640px]">
                <thead className="font-display">
                    <tr className="bg-gray-50 dark:bg-gray-900/50">
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Judul</th>
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Penulis</th>
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Status</th>
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Tanggal Publikasi</th>
                        <th className="px-6 py-4 text-right text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Aksi</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {posts.map((post) => (
                        <tr key={post.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                            <td className="px-6 py-4 text-neutral dark:text-white text-sm font-medium">{post.title}</td>
                            <td className="px-6 py-4 text-gray-500 dark:text-gray-400 text-sm">{post.authorName}</td>
                            <td className="px-6 py-4">
                                <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusColor(post.status)}`}>
                                    {post.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-gray-500 dark:text-gray-400 text-sm">
                                {post.publishedAt ? new Date(post.publishedAt.seconds * 1000).toLocaleDateString('id-ID') : 'N/A'}
                            </td>
                            <td className="px-6 py-4 text-sm font-medium text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                            <span className="material-symbols-outlined text-lg">more_vert</span>
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem asChild>
                                            <Link href={`/admin/blog/edit/${post.id}`}>Ubah</Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                 <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-accent-2 focus:bg-accent-2/10 focus:text-accent-2">Hapus</DropdownMenuItem>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                    <AlertDialogTitle>Anda yakin ingin menghapus postingan ini?</AlertDialogTitle>
                                                    <AlertDialogDescription>
                                                        Tindakan ini tidak dapat dibatalkan. Ini akan menghapus postingan secara permanen.
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                    <AlertDialogCancel>Batal</AlertDialogCancel>
                                                    <AlertDialogAction onClick={() => handleDelete(post.id)}>Hapus</AlertDialogAction>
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


export default function AdminBlogPage() {
    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="flex flex-wrap justify-between items-center gap-3 pb-6 font-display">
                <div className="flex min-w-72 flex-col gap-2">
                    <p className="text-primary dark:text-white text-3xl font-extrabold leading-tight tracking-[-0.033em]">Manajemen Blog</p>
                    <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Buat, edit, dan kelola semua postingan blog Anda.</p>
                </div>
                 <Button asChild className="bg-accent-1 text-primary gap-2 text-sm font-bold hover:opacity-90 transition-opacity">
                    <Link href="/admin/blog/add">
                        <span className="material-symbols-outlined fill text-lg">add_circle</span>
                        <span className="truncate">Buat Postingan Baru</span>
                    </Link>
                </Button>
            </div>
            <BlogPostsTable />
        </div>
    );
}
