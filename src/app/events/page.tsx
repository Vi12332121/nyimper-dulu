
'use client';

import React from 'react';
import { Button } from "@/components/ui/button";
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import Link from 'next/link';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import type { Metadata } from 'next';

// Note: Metadata can't be dynamically generated in a client component.
// For dynamic metadata based on fetched data, this would need to be a server component
// or use generateMetadata in a parent server component.
// This is a static metadata object for now.
export const metadata: Metadata = {
  title: 'Program & Jadwal Camp - FutureSkillsCamp',
  description: 'Jelajahi program inovatif kami yang dirancang untuk membekali para pemimpin masa depan. Temukan camp yang sempurna untuk Anda.',
};


const Tag = ({ name }: { name: string }) => {
    // This is a placeholder, as the new data structure doesn't have a clear "Tech" vs "Soft Skills" distinction in the same way.
    // We can adjust this if the data model for tags is updated.
    const isTech = !['leadership', 'soft skills'].includes(name.toLowerCase());
    const bgColor = isTech ? 'bg-accent-1/20' : 'bg-accent-2/10';
    const textColor = isTech ? 'text-green-700 dark:text-accent-1' : 'text-accent-2';
    return (
        <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${bgColor} ${textColor}`}>
            {name}
        </span>
    );
};

const EventCard = ({ event }: { event: any }) => (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 bg-white dark:bg-background-dark rounded-xl shadow-sm border border-transparent hover:border-accent-1 transition-all">
        <div>
            <h3 className="font-display text-xl font-bold text-primary dark:text-white">{event.name}</h3>
            <p className="font-body text-neutral dark:text-gray-400 mt-1">{new Date(event.startDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            <div className="mt-2 flex items-center flex-wrap gap-2">
                {event.tags?.map((tag: string) => <Tag key={tag} name={tag} />)}
            </div>
        </div>
        <Button
            asChild
            className="flex-shrink-0 w-full sm:w-auto mt-4 sm:mt-0 flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-accent-1 text-primary text-sm font-bold leading-normal tracking-wide hover:opacity-90 transition-opacity">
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
        return query(collection(firestore, 'events'), where('categoryId', '==', eventType.id));
    }, [firestore, eventType.id]);

    const { data: events, isLoading } = useCollection(eventsQuery);
    
    return (
        <div key={eventType.id} className="flex flex-col md:flex-row items-start gap-8 md:gap-12">
            <div className="w-full md:w-1/4">
                <h2 className="font-display text-3xl md:text-4xl font-bold text-primary dark:text-white">{eventType.name}</h2>
                <p className="mt-2 text-neutral dark:text-gray-400">{eventType.description}</p>
            </div>
            <div className="w-full md:w-3/4 space-y-6">
                {isLoading ? (
                    <>
                        <Skeleton className="h-28 w-full" />
                        <Skeleton className="h-28 w-full" />
                    </>
                ) : (
                    events?.map((event) => (
                        <EventCard key={event.id} event={event} />
                    ))
                )}
                 {!isLoading && (!events || events.length === 0) && (
                    <div className="text-center py-10 border-2 border-dashed rounded-lg">
                        <p className="text-gray-500">Belum ada acara untuk kategori ini.</p>
                    </div>
                )}
            </div>
        </div>
    );
}


export default function EventsPage() {
    const firestore = useFirestore();
    const eventTypesQuery = useMemoFirebase(() => firestore ? query(collection(firestore, 'event-types'), where('isPublished', '==', true)) : null, [firestore]);
    const { data: eventTypes, isLoading: isLoadingEventTypes } = useCollection(eventTypesQuery);

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">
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
                                 <div className="flex flex-col md:flex-row items-start gap-8 md:gap-12">
                                     <div className="w-full md:w-1/4">
                                         <Skeleton className="h-12 w-3/4" />
                                         <Skeleton className="h-4 w-1/2 mt-4" />
                                     </div>
                                     <div className="w-full md:w-3/4 space-y-6">
                                         <Skeleton className="h-28 w-full" />
                                     </div>
                                 </div>
                                  <div className="flex flex-col md:flex-row items-start gap-8 md:gap-12">
                                     <div className="w-full md:w-1/4">
                                         <Skeleton className="h-12 w-3/4" />
                                         <Skeleton className="h-4 w-1/2 mt-4" />
                                     </div>
                                     <div className="w-full md:w-3/4 space-y-6">
                                         <Skeleton className="h-28 w-full" />
                                     </div>
                                 </div>
                                </>
                            ) : (
                                eventTypes?.map((eventType) => (
                                    <EventsGroup key={eventType.id} eventType={eventType} />
                                ))
                            )}

                             {!isLoadingEventTypes && (!eventTypes || eventTypes.length === 0) && (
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

    