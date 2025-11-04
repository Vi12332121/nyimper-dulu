'use client';

import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import { useParams, notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useCollection, useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, doc, query, where, getDocs, getDoc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import { initializeFirebase } from '@/firebase';
import type { Metadata } from 'next';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = params;
  const { firestore } = initializeFirebase();

  let eventData: any = null;

  try {
    const eventsQuery = query(collection(firestore, 'events'), where('slug', '==', slug));
    const querySnapshot = await getDocs(eventsQuery);

    if (!querySnapshot.empty) {
      eventData = { ...querySnapshot.docs[0].data(), id: querySnapshot.docs[0].id };
    } else {
      const docRef = doc(firestore, 'events', slug);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        eventData = { ...docSnap.data(), id: docSnap.id };
      }
    }
  } catch (error) {
    console.error("Error fetching metadata:", error);
  }

  if (!eventData) {
    return {
      title: 'Acara Tidak Ditemukan',
      description: 'Acara yang Anda cari tidak dapat ditemukan.',
    };
  }

  return {
    title: `${eventData.name} - FutureSkillsCamp`,
    description: eventData.description.substring(0, 160), // Truncate description
  };
}


export default function CampDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const firestore = useFirestore();

  const [event, setEvent] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Query by slug
  const eventsBySlugQuery = useMemoFirebase(() => {
    if (!firestore || !slug) return null;
    return query(collection(firestore, 'events'), where('slug', '==', slug));
  }, [firestore, slug]);

  const { data: eventsFromSlug, isLoading: isLoadingSlug } = useCollection(eventsBySlugQuery);

  // Query by ID (as a fallback)
  const eventByIdRef = useMemoFirebase(() => {
    if (!firestore || !slug) return null;
    // Only attempt this if the slug query is done and found nothing
    if (!isLoadingSlug && (!eventsFromSlug || eventsFromSlug.length === 0)) {
      return doc(firestore, 'events', slug);
    }
    return null;
  }, [firestore, slug, isLoadingSlug, eventsFromSlug]);

  const { data: eventFromId, isLoading: isLoadingId } = useDoc(eventByIdRef);

  useEffect(() => {
    // Start loading
    setIsLoading(true);

    if (!isLoadingSlug) {
        if (eventsFromSlug && eventsFromSlug.length > 0) {
            setEvent(eventsFromSlug[0]);
            setIsLoading(false);
            return;
        }
        // If slug query is done and empty, wait for ID query
        if (!isLoadingId) {
            setEvent(eventFromId);
            setIsLoading(false);
        }
    }
  }, [isLoadingSlug, eventsFromSlug, isLoadingId, eventFromId]);

  const formatDateRange = (start: string, end: string) => {
    if (!start || !end) return '';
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
                       <Skeleton className="w-full h-96 rounded-xl" />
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
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {(() => {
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
                               <Skeleton className="w-full h-96 rounded-xl" />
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
          if (event) {
            return (
              <>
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
                      <Image 
                        src={event.imageUrl} 
                        alt={event.name}
                        width={800}
                        height={450}
                        className="rounded-xl shadow-lg mb-8 object-cover w-full h-auto"
                        data-ai-hint="event illustration"
                      />
                      <article 
                        className="prose prose-lg dark:prose-invert max-w-none"
                        dangerouslySetInnerHTML={{ __html: event.description }}
                      />
                    </div>
                    <div className="md:col-span-1">
                      <div className="sticky top-28 bg-primary/5 dark:bg-background-dark p-6 rounded-xl shadow-sm border dark:border-gray-700">
                        <h3 className="font-display text-xl font-bold text-primary dark:text-white mb-4">Siap Bergabung?</h3>
                        <p className="font-body text-sm text-neutral dark:text-gray-400 mb-6">Amankan tempatmu sekarang untuk petualangan skill tak terlupakan!</p>
                        <Button asChild className="w-full h-12 px-6 bg-accent-1 text-primary text-base font-bold hover:opacity-90">
                          <Link href={`/register?eventId=${event.id}`}>Daftar Sekarang</Link>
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
              </>
            )
          }

          return null;
        })()}
      </main>
      <Footer />
    </div>
  );
}

    