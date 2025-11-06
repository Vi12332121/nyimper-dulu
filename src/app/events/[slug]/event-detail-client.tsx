
'use client';

import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

// This component receives the initial data as a prop from the server component.
// It can then use client-side hooks to subscribe to real-time updates if needed.
export default function EventDetailClient({ initialEvent, slug }: { initialEvent: any, slug: string }) {
  const firestore = useFirestore();

  // We use the initial server-fetched data, and can optionally subscribe to live updates.
  const eventRef = useMemoFirebase(() => {
    if (!firestore || !initialEvent?.id) return null;
    return doc(firestore, 'events', initialEvent.id);
  }, [firestore, initialEvent?.id]);

  // `useDoc` will provide real-time updates after the initial render.
  const { data: event, isLoading } = useDoc(eventRef);
  
  // The effective data to display is the real-time data if available, otherwise the initial server data.
  const displayEvent = event || initialEvent;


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
  
  // A loading state can still be useful for when the client hydrates and `useDoc` starts its first fetch.
  if (isLoading && !displayEvent) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 pt-20">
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
      <main className="flex-1 pt-20">
        {displayEvent ? (
            <>
            <section className="py-12 md:py-20 bg-white dark:bg-primary/5">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <p className="font-body text-accent-1 font-bold">{displayEvent.tags?.join(', ')}</p>
                    <h1 className="font-display text-primary dark:text-white text-4xl md:text-5xl font-extrabold leading-tight tracking-tighter mt-2">{displayEvent.name}</h1>
                    <p className="font-body text-neutral dark:text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mt-4">
                    {formatDateRange(displayEvent.startDate, displayEvent.endDate)}
                    </p>
                </div>
                </div>
            </section>

            <section className="py-16 md:py-24">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="md:col-span-2">
                    <Image 
                    src={displayEvent.imageUrl} 
                    alt={displayEvent.name}
                    width={800}
                    height={450}
                    className="rounded-xl shadow-lg mb-8 object-cover w-full h-auto"
                    data-ai-hint="event illustration"
                    />
                    <article 
                    className="prose prose-lg dark:prose-invert max-w-none"
                    dangerouslySetInnerHTML={{ __html: displayEvent.description }}
                    />
                </div>
                <div className="md:col-span-1">
                    <div className="sticky top-28 bg-primary/5 dark:bg-background-dark p-6 rounded-xl shadow-sm border dark:border-gray-700">
                    <h4 className="font-display text-lg font-bold text-primary dark:text-white mb-4">Detail Camp</h4>
                    <ul className="space-y-4 text-sm font-body">
                        <li className="flex items-start gap-3">
                            <span className="material-symbols-outlined text-xl text-accent-1">schedule</span>
                            <div>
                                <p className="text-neutral dark:text-gray-400">Durasi:</p>
                                <p className="font-medium text-primary dark:text-white">{displayEvent.duration}</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="material-symbols-outlined text-xl text-accent-1">monetization_on</span>
                            <div>
                                <p className="text-neutral dark:text-gray-400">Biaya:</p>
                                <p className="font-medium text-primary dark:text-white">Rp {displayEvent.price?.toLocaleString('id-ID')}</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="material-symbols-outlined text-xl text-accent-1">location_on</span>
                            <div>
                                <p className="text-neutral dark:text-gray-400">Lokasi:</p>
                                <p className="font-medium text-primary dark:text-white">{displayEvent.location}</p>
                            </div>
                        </li>
                    </ul>
                    <div className="border-t my-6 border-gray-200 dark:border-gray-600"></div>
                    <h3 className="font-display text-xl font-bold text-primary dark:text-white mb-4">Siap Bergabung?</h3>
                    <p className="font-body text-sm text-neutral dark:text-gray-400 mb-6">Amankan tempatmu sekarang untuk petualangan skill tak terlupakan!</p>
                    <Button asChild className="w-full h-12 px-6 bg-accent-1 text-primary text-base font-bold hover:opacity-90">
                        <Link href={`/register?eventId=${displayEvent.id}`}>Daftar Sekarang</Link>
                    </Button>
                    </div>
                </div>
                </div>
            </section>
            </>
        ) : (
             <div className="text-center py-20">Acara tidak ditemukan.</div>
        )}
      </main>
      <Footer />
    </div>
  );
}
