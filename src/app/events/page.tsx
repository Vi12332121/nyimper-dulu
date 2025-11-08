
'use client';

import React from 'react';
import { Button } from "@/components/ui/button";
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import Link from 'next/link';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where, orderBy } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

const Tag = ({ name }: { name: string }) => {
    const isTech = !['soft skills', 'leadership'].includes(name.toLowerCase());
    const bgColor = isTech ? 'bg-accent-1/20' : 'bg-accent-2/10';
    const textColor = isTech ? 'text-green-700 dark:text-accent-1' : 'text-accent-2';
    return (
        <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${bgColor} ${textColor}`}>
            {name}
        </span>
    );
};

const EventItem = ({ event }: { event: any }) => (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 bg-white dark:bg-background-dark rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 transition-all hover:shadow-lg hover:-translate-y-0.5">
        <div>
            <h3 className="font-display text-xl font-bold text-primary dark:text-white">{event.name}</h3>
            <p className="font-body text-neutral-subtle mt-1 text-sm">
                 {new Date(event.startDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long' })} - {new Date(event.endDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
            <div className="mt-3 flex items-center flex-wrap gap-2">
                {event.tags?.map((tag: string) => <Tag key={tag} name={tag} />)}
            </div>
        </div>
        <Button
            asChild
            className="w-full sm:w-auto mt-4 sm:mt-0 flex-shrink-0 min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-accent-1 text-primary text-sm font-bold leading-normal tracking-wide hover:opacity-90 transition-opacity">
            <Link href={`/events/${event.slug || event.id}`}>
                <span className="truncate">Detail & Daftar</span>
            </Link>
        </Button>
    </div>
);


const EventsGroup = ({ eventType }: { eventType: any }) => {
    const firestore = useFirestore();
    
    const eventsQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        // Simplified query to avoid composite index requirement
        return query(collection(firestore, 'events'), where('categoryId', '==', eventType.id));
    }, [firestore, eventType.id]);

    const { data: events, isLoading } = useCollection(eventsQuery);

    // Sort events on the client-side
    const sortedEvents = React.useMemo(() => {
        if (!events) return [];
        return [...events].sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
    }, [events]);

    const getMonthRange = (start: string, end: string) => {
        const startDate = new Date(start);
        const endDate = new Date(end);
        const startMonth = startDate.toLocaleString('id-ID', { month: 'long' });
        const endMonth = endDate.toLocaleString('id-ID', { month: 'long' });
        if (startMonth === endMonth) {
            return startMonth;
        }
        return `${startMonth} - ${endMonth}`;
    }
    
    return (
        <div key={eventType.id} className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            <div className="md:col-span-1 lg:col-span-1">
                 <h2 className="font-display text-3xl md:text-4xl font-bold text-primary dark:text-white">{eventType.name}</h2>
                 <p className="mt-1 text-neutral dark:text-gray-400">{getMonthRange(eventType.startDate, eventType.endDate)}</p>
            </div>
            <div className="md:col-span-2 lg:col-span-3 space-y-4">
                 {isLoading ? (
                    <>
                        <Skeleton className="h-32 w-full rounded-xl" />
                        <Skeleton className="h-32 w-full rounded-xl" />
                    </>
                ) : sortedEvents && sortedEvents.length > 0 ? (
                    sortedEvents.map((event) => (
                        <EventItem key={event.id} event={event} />
                    ))
                ) : (
                    <div className="flex items-center justify-center h-32 text-center border-2 border-dashed rounded-lg col-span-full">
                        <p className="text-gray-500">Belum ada acara untuk kategori ini.</p>
                    </div>
                )}
            </div>
        </div>
    );
}


export default function EventsPage() {
    const firestore = useFirestore();
    const eventTypesQuery = useMemoFirebase(() => firestore ? query(collection(firestore, 'event-types'), orderBy('startDate')) : null, [firestore]);
    const { data: eventTypes, isLoading: isLoadingEventTypes } = useCollection(eventTypesQuery);

    const publishedEventTypes = eventTypes?.filter(type => type.isPublished);

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 pt-20">
                <section className="py-20 md:py-32 bg-white dark:bg-primary/5">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="font-display text-primary dark:text-white text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tighter">Jadwal Acara &amp; Camp</h1>
                        <p className="font-body text-neutral dark:text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mt-6">
                            Temukan camp yang sempurna untuk Anda. Jelajahi program inovatif kami yang dirancang untuk membekali para pemimpin masa depan.
                        </p>
                    </div>
                </section>
                <section className="py-20 md:py-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="space-y-16">
                            {isLoadingEventTypes ? (
                                <>
                                 <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                                     <div className="md:col-span-1">
                                        <Skeleton className="h-12 w-3/4" />
                                        <Skeleton className="h-4 w-1/2 mt-3" />
                                     </div>
                                     <div className="md:col-span-3 space-y-4">
                                         <Skeleton className="h-32 w-full rounded-xl" />
                                         <Skeleton className="h-32 w-full rounded-xl" />
                                     </div>
                                 </div>
                                </>
                            ) : (
                                publishedEventTypes?.map((eventType) => (
                                    <EventsGroup key={eventType.id} eventType={eventType} />
                                ))
                            )}

                             {!isLoadingEventTypes && (!publishedEventTypes || publishedEventTypes.length === 0) && (
                                <div className="text-center py-10">
                                    <p className="text-gray-500">Belum ada acara yang tersedia.</p>
                                    <p className="text-gray-400 text-sm">Silakan cek kembali nanti.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
