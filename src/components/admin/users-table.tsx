
'use client';

import React from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query } from 'firebase/firestore';
import { Skeleton } from '../ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import Link from 'next/link';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Button } from '../ui/button';

const roleClasses: { [key: string]: string } = {
  "super-admin": "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200",
  "camp-admin": "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200",
  "content-admin": "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200",
  "purchasing-admin": "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200",
};

const getRoleColor = (role: string) => {
    return roleClasses[role] || "bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200";
};

export default function UsersTable() {
    const firestore = useFirestore();

    const usersQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        // Query the top-level 'users' collection directly
        return query(collection(firestore, 'users'));
    }, [firestore]);
    

    const { data: users, isLoading, error } = useCollection(usersQuery);

    if (isLoading) {
        return (
             <div className="flex overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                <table className="w-full text-left">
                    <thead className="font-display">
                        <tr className="bg-gray-50 dark:bg-gray-900/50">
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Nama</th>
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Peran</th>
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Tanggal Bergabung</th>
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Aksi</th>
                        </tr>
                    </thead>
                     <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <tr key={i}>
                                <td className="h-[72px] px-6 py-4"><Skeleton className="h-6 w-48" /></td>
                                <td className="h-[72px] px-6 py-4"><Skeleton className="h-6 w-32" /></td>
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
        return <div className="text-center py-10 text-gray-500">Tidak ada pengguna yang ditemukan.</div>
    }

    return (
        <div className="flex overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            <table className="w-full text-left">
                <thead className="font-display">
                    <tr className="bg-gray-50 dark:bg-gray-900/50">
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Nama</th>
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Peran</th>
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Tanggal Bergabung</th>
                        <th className="px-6 py-4 text-right text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Aksi</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {users.map((user) => {
                        const profile = user.profile || user; // Handle both structures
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
                                            <span className="text-gray-500 dark:text-gray-400">{profile.email}</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="h-[72px] px-6 py-4">
                                    <div className="flex flex-wrap gap-1">
                                        {profile.roles?.map((role: string) => (
                                            <span key={role} className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${getRoleColor(role)}`}>
                                                {role}
                                            </span>
                                        )) || <span className="text-gray-500 dark:text-gray-400 text-xs">No role</span>}
                                    </div>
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
