
'use client';

import React from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, doc } from 'firebase/firestore';
import { Skeleton } from '../ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from '../ui/dropdown-menu';
import { Button } from '../ui/button';
import { useToast } from '@/hooks/use-toast';
import { deleteUser } from '@/app/admin/users/actions';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import Link from 'next/link';

const roleClasses: { [key: string]: string } = {
  "super-admin": "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200",
  "camp-admin": "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200",
  "content-admin": "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200",
  "purchasing-admin": "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200",
};

const userTypeClasses: { [key: string]: string } = {
    "admin": "bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200",
    "customer": "bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200",
};

const getRoleColor = (role: string) => {
    return roleClasses[role] || "bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200";
};

const getUserTypeColor = (type: string) => {
    return userTypeClasses[type] || "bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200";
};


export default function UsersTable() {
    const firestore = useFirestore();
    const { toast } = useToast();

    const usersQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'users'));
    }, [firestore]);
    

    const { data: users, isLoading, error } = useCollection(usersQuery);

    const handleDeleteUser = async (userId: string) => {
        const result = await deleteUser(userId);
        if (result.success) {
            toast({
                title: "Sukses!",
                description: "Pengguna berhasil dihapus.",
            });
        } else {
            toast({
                variant: "destructive",
                title: "Gagal",
                description: result.message,
            });
        }
    };

    if (isLoading) {
        return (
             <div className="flex overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                <table className="w-full text-left">
                    <thead className="font-display">
                        <tr className="bg-gray-50 dark:bg-gray-900/50">
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Nama</th>
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Peran</th>
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Tipe Pengguna</th>
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Tanggal Bergabung</th>
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Aksi</th>
                        </tr>
                    </thead>
                     <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <tr key={i}>
                                <td className="h-[72px] px-6 py-4"><Skeleton className="h-6 w-48" /></td>
                                <td className="h-[72px] px-6 py-4"><Skeleton className="h-6 w-32" /></td>
                                <td className="h-[72px] px-6 py-4"><Skeleton className="h-6 w-28" /></td>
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
        return <div className="text-center py-10 text-red-500">Error: Gagal memuat data pengguna. Anda mungkin tidak memiliki izin.</div>
    }

    if (!users || users.length === 0) {
        return (
             <div className="text-center py-16 border-2 border-dashed rounded-lg">
                <h3 className="text-xl font-bold text-primary dark:text-white">Belum Ada Pengguna</h3>
                <p className="text-gray-500 mt-2 mb-4">Mulai dengan menambahkan pengguna pertama Anda.</p>
                 <Button asChild className="bg-accent-1 text-primary gap-2 text-sm font-bold hover:opacity-90 transition-opacity">
                    <Link href="/admin/users/add">
                        <span className="material-symbols-outlined fill text-lg">add_circle</span>
                        <span className="truncate">Tambah Pengguna</span>
                    </Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="flex overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            <table className="w-full text-left">
                <thead className="font-display">
                    <tr className="bg-gray-50 dark:bg-gray-900/50">
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Nama</th>
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Email</th>
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Peran</th>
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Tipe Pengguna</th>
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Tanggal Bergabung</th>
                        <th className="px-6 py-4 text-right text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Aksi</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {users.map((user) => {
                        const profile = user; // data from collection is the profile
                        return (
                            <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                <td className="h-[72px] px-6 py-4 text-neutral dark:text-white text-sm font-medium">
                                    <div className="flex items-center gap-4">
                                         <Avatar className="h-10 w-10">
                                            <AvatarImage src={`https://i.pravatar.cc/150?u=${profile.email}`} alt={`${profile.firstName} ${profile.lastName}`} />
                                            <AvatarFallback>{profile.firstName?.charAt(0)}{profile.lastName?.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex flex-col">
                                            <span className="font-bold">{profile.firstName} {profile.lastName}</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="h-[72px] px-6 py-4 text-gray-500 dark:text-gray-400">{profile.email}</td>
                                <td className="h-[72px] px-6 py-4">
                                    <div className="flex flex-wrap gap-1">
                                        {profile.roles?.map((role: string) => (
                                            <span key={role} className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${getRoleColor(role)}`}>
                                                {role.replace('-', ' ')}
                                            </span>
                                        )) || <span className="text-gray-500 dark:text-gray-400 text-xs">No role</span>}
                                    </div>
                                </td>
                                <td className="h-[72px] px-6 py-4">
                                    {profile.userType && (
                                        <span className={`capitalize inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${getUserTypeColor(profile.userType)}`}>
                                            {profile.userType}
                                        </span>
                                    )}
                                </td>
                                <td className="h-[72px] px-6 py-4 text-gray-500 dark:text-gray-400 text-sm">
                                    {user.createdAt ? new Date(user.createdAt.seconds * 1000).toLocaleDateString('id-ID') : 'N/A'}
                                </td>
                                <td className="h-[72px] px-6 py-4 text-sm font-medium text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                                <span className="material-symbols-outlined text-lg">more_vert</span>
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem>
                                                Ubah Peran
                                            </DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-accent-2 focus:bg-accent-2/10 focus:text-accent-2">Hapus</DropdownMenuItem>
                                                </AlertDialogTrigger>
                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <AlertDialogTitle>Anda yakin ingin menghapus pengguna ini?</AlertDialogTitle>
                                                        <AlertDialogDescription>Tindakan ini tidak dapat dibatalkan. Ini akan menghapus pengguna secara permanen.</AlertDialogDescription>
                                                    </AlertDialogHeader>
                                                    <AlertDialogFooter>
                                                        <AlertDialogCancel>Batal</AlertDialogCancel>
                                                        <AlertDialogAction onClick={() => handleDeleteUser(user.id)}>Hapus</AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    );
}

    