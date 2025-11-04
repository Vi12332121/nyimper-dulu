
'use client';

import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useCollection, useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where, limit, doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import ReactMarkdown from 'react-markdown';
import { useEffect, useState } from 'react';

export default function CampDetailPage() {
  const params = useParams();
  const { slug } = params;
  const firestore = useFirestore();

  const [event, setEvent] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isNotFound, setIsNotFound] = useState(false);

  // Query 1: Find event by slug field. This is the primary method.
  const eventQueryBySlug = useMemoFirebase(() => {
    if (!firestore || !slug) return null;
    return query(collection(firestore, 'events'), where('slug', '==', slug as string), limit(1));
  }, [firestore, slug]);
  const { data: eventsBySlug, isLoading: isLoadingBySlug } = useCollection(eventQueryBySlug);

  // Fallback: Reference event by treating slug as ID. Only run if the slug query is done and found nothing.
  const eventRefById = useMemoFirebase(() => {
    // This query will only run when isLoadingBySlug is false and eventsBySlug is empty.
    if (firestore && slug && !isLoadingBySlug && (!eventsBySlug || eventsBySlug.length === 0)) {
        return doc(firestore, 'events', slug as string);
    }
    return null;
  }, [firestore, slug, isLoadingBySlug, eventsBySlug]);
  const { data: eventById, isLoading: isLoadingById } = useDoc(eventRefById);

  useEffect(() => {
    // Determine the final loading state
    const stillLoading = isLoadingBySlug || isLoadingById;
    setIsLoading(stillLoading);

    if (stillLoading) return; // Wait until all data fetching is complete

    // Prioritize the result from the slug query
    if (eventsBySlug && eventsBySlug.length > 0) {
      setEvent(eventsBySlug[0]);
      setIsNotFound(false);
      return;
    }

    // If slug query found nothing, use the result from the ID-based fallback
    if (eventById) {
      setEvent(eventById);
      setIsNotFound(false);
      return;
    }

    // If both methods found nothing after loading, then it's truly not found.
    setIsNotFound(true);

  }, [eventsBySlug, eventById, isLoadingBySlug, isLoadingById]);
  
  if (isLoading) {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">
                 <section className="py-12 md:py-20 bg-white dark:bg-primary/5">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <Skeleton className="h-6 w-1/4 mx-auto" />
                        <Skeleton className="h-12 w-3/4 mx-auto mt-4" />
                        <Skeleton className="h-8 w-1/2 mx-auto mt-4" />
                    </div>
                </section>
                <section className="py-16 md:py-24">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="md:col-span-2 space-y-8">
                             <Skeleton className="w-full aspect-video rounded-xl" />
                             <Skeleton className="h-8 w-1/3" />
                             <Skeleton className="h-20 w-full" />
                        </div>
                         <div className="md:col-span-1">
                            <Skeleton className="w-full h-72 rounded-xl" />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    )
  }

  // After all loading is complete, if notFound is true, then call notFound().
  if (isNotFound) {
    notFound();
  }
  
  if (!event) {
    // This case should ideally not be hit if isLoading and isNotFound are handled correctly,
    // but it's a safeguard.
    return null;
  }
  
  const formatDateRange = (start: string, end: string) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const startMonth = startDate.toLocaleString('id-ID', { month: 'long' });
    const endMonth = endDate.toLocaleString('id-ID', { month: 'long' });
    
    if (startMonth === endMonth) {
        return `${startDate.getDate()} - ${endDate.getDate()} ${endMonth} ${endDate.getFullYear()}`;
    } else {
        return `${startDate.getDate()} ${startMonth} - ${endDate.getDate()} ${endMonth} ${endDate.getFullYear()}`;
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="py-12 md:py-20 bg-white dark:bg-primary/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="font-body text-accent-1 font-bold">{event.tags?.join(', ')}</p>
              <h1 className="font-display text-primary dark:text-white text-4xl md:text-5xl font-extrabold leading-tight tracking-tighter mt-2">{event.name}</h1>
              <p className="font-body text-neutral dark:text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mt-4">
                {formatDateRange(event.startDate, event.endDate)}
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="md:col-span-2">
              <article className="prose prose-lg dark:prose-invert max-w-none">
                <Image 
                  src={event.imageUrl} 
                  alt={event.name}
                  width={800}
                  height={450}
                  className="rounded-xl shadow-lg mb-8 aspect-video object-cover"
                  data-ai-hint="event illustration"
                />

                <ReactMarkdown>{event.description}</ReactMarkdown>
                
              </article>
            </div>
            <div className="md:col-span-1">
              <div className="sticky top-28 bg-primary/5 dark:bg-background-dark p-6 rounded-xl shadow-sm border dark:border-gray-700">
                <h3 className="font-display text-xl font-bold text-primary dark:text-white mb-4">Siap Bergabung?</h3>
                <p className="font-body text-sm text-neutral dark:text-gray-400 mb-6">Amankan tempatmu sekarang untuk petualangan skill tak terlupakan!</p>
                <Button asChild className="w-full h-12 px-6 bg-accent-1 text-primary text-base font-bold hover:opacity-90">
                  <Link href="/register">Daftar Sekarang</Link>
                </Button>
                <div className="border-t my-6 border-gray-200 dark:border-gray-600"></div>
                <h4 className="font-display text-lg font-bold text-primary dark:text-white mb-3">Detail Camp</h4>
                <div className="space-y-3 text-sm font-body">
                    <div className="flex justify-between">
                        <span className="text-neutral dark:text-gray-400">Durasi:</span>
                        <span className="font-medium text-primary dark:text-white text-right">{event.duration}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-neutral dark:text-gray-400">Biaya:</span>
                        <span className="font-medium text-primary dark:text-white">Rp {event.price?.toLocaleString('id-ID')}</span>
                    </div>
                     <div className="flex justify-between">
                        <span className="text-neutral dark:text-gray-400">Lokasi:</span>
                        <span className="font-medium text-primary dark:text-white">{event.location}</span>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
