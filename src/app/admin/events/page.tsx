
'use client';

import React, { useState } from 'react';
import EventsTable from '@/components/admin/events-table';
import EventsGrid from '@/components/admin/events-grid';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function AdminEventsPage() {
    const [view, setView] = useState<'table' | 'grid'>('table');

    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="flex flex-wrap justify-between items-center gap-3 pb-6 font-display">
                <div className="flex min-w-72 flex-col gap-2">
                    <p className="text-primary dark:text-white text-3xl font-extrabold leading-tight tracking-[-0.033em]">Acara &amp; Camp</p>
                    <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Kelola semua acara dan kamp untuk organisasi Anda.</p>
                </div>
                <div className='flex items-center gap-4'>
                    <div className="flex items-center gap-2 p-1 rounded-lg bg-gray-100 dark:bg-gray-800">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setView('table')}
                            className={cn(
                                "flex items-center gap-2 px-3 py-1 text-sm transition-colors",
                                view === 'table' ? 'bg-accent-1 text-primary shadow-sm font-bold' : 'text-gray-600 dark:text-gray-300 hover:text-primary'
                            )}
                        >
                            <span className="material-symbols-outlined text-base">table_rows</span>
                            Tabel
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setView('grid')}
                            className={cn(
                                "flex items-center gap-2 px-3 py-1 text-sm transition-colors",
                                view === 'grid' ? 'bg-accent-1 text-primary shadow-sm font-bold' : 'text-gray-600 dark:text-gray-300 hover:text-primary'
                            )}
                        >
                            <span className="material-symbols-outlined text-base">grid_view</span>
                            Grid
                        </Button>
                    </div>
                     <Button asChild className="bg-accent-1 text-primary gap-2 text-sm font-bold hover:opacity-90 transition-opacity">
                        <Link href="/admin/add-event">
                            <span className="material-symbols-outlined fill text-lg">add_circle</span>
                            <span className="truncate">Tambah Acara/Camp Baru</span>
                        </Link>
                    </Button>
                </div>
            </div>
            {view === 'table' ? <EventsTable /> : <EventsGrid />}
        </div>
    );
}
