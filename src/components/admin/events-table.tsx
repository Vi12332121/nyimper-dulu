
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCollection, useMemoFirebase, useFirestore } from '@/firebase';
import { collection } from 'firebase/firestore';
import { Skeleton } from '../ui/skeleton';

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

export default function EventsTable() {
    const firestore = useFirestore();
    
    const eventsQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return collection(firestore, 'events');
    }, [firestore]);

    const { data: events, isLoading, error } = useCollection(eventsQuery);

    if (isLoading) {
        return (
             <div className="flex overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                <table className="w-full text-left">
                    <thead className="font-display">
                        <tr className="bg-gray-50 dark:bg-gray-900/50">
                             <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Nama Acara/Camp</th>
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Tanggal</th>
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Kapasitas</th>
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Lokasi</th>
                            <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Aksi</th>
                        </tr>
                    </thead>
                     <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <tr key={i}>
                                <td className="h-[72px] px-6 py-4"><Skeleton className="h-6 w-48" /></td>
                                <td className="h-[72px] px-6 py-4"><Skeleton className="h-6 w-32" /></td>
                                <td className="h-[72px] px-6 py-4"><Skeleton className="h-6 w-24" /></td>
                                <td className="h-[72px] px-6 py-4"><Skeleton className="h-6 w-16" /></td>
                                <td className="h-[72px] px-6 py-4"><Skeleton className="h-6 w-24" /></td>
                                <td className="h-[72px] px-6 py-4"><Skeleton className="h-6 w-20" /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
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
        <div className="flex overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            <table className="w-full text-left">
                <thead className="font-display">
                    <tr className="bg-gray-50 dark:bg-gray-900/50">
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Nama Acara/Camp</th>
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Tanggal</th>
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Status</th>
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Kapasitas</th>
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Lokasi</th>
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Aksi</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {events.map((event) => (
                        <tr key={event.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                            <td className="h-[72px] px-6 py-4 text-neutral dark:text-white text-sm font-medium">
                                <div className="flex items-center gap-4">
                                    <Image src={`https://picsum.photos/seed/${event.id}/40/40`} alt={event.name} data-ai-hint="event illustration" width={40} height={40} className="rounded-md object-cover" />
                                    <span>{event.name}</span>
                                </div>
                            </td>
                            <td className="h-[72px] px-6 py-4 text-gray-500 dark:text-gray-400 text-sm">{new Date(event.startDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short'})} - {new Date(event.endDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric'})}</td>
                            <td className="h-[72px] px-6 py-4">
                                <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(event.status)}`}>
                                    {event.status}
                                </span>
                            </td>
                            <td className="h-[72px] px-6 py-4 text-gray-500 dark:text-gray-400 text-sm">0 / {event.maxCapacity}</td>
                            <td className="h-[72px] px-6 py-4 text-gray-500 dark:text-gray-400 text-sm">{event.location}</td>
                            <td className="h-[72px] px-6 py-4 text-sm font-medium">
                                <div className="flex items-center gap-4">
                                    <Link className="text-primary dark:text-accent-1/90 hover:underline" href="#">Ubah</Link>
                                    <Link className="text-accent-2 hover:underline" href="#">Hapus</Link>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
