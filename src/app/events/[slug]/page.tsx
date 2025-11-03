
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

export default function CampDetailPage() {
  const params = useParams();
  const { slug } = params;
  const firestore = useFirestore();

  // 1. Primary query: Try to find the event by its 'slug' field.
  const eventQueryBySlug = useMemoFirebase(() => {
    if (!firestore || !slug) return null;
    return query(collection(firestore, 'events'), where('slug', '==', slug as string), limit(1));
  }, [firestore, slug]);

  const { data: eventsDataBySlug, isLoading: isLoadingBySlug } = useCollection(eventQueryBySlug);
  
  // 2. Fallback "query": Get a reference to the document using the slug as an ID.
  const eventRefById = useMemoFirebase(() => {
    // Only attempt this if the slug query is done and has found nothing.
    if (!firestore || !slug || isLoadingBySlug || (eventsDataBySlug && eventsDataBySlug.length > 0)) {
        return null;
    }
    return doc(firestore, 'events', slug as string);
  }, [firestore, slug, isLoadingBySlug, eventsDataBySlug]);

  const { data: eventDataById, isLoading: isLoadingById } = useDoc(eventRefById);

  // Determine the final event data and loading state
  const isLoading = isLoadingBySlug || isLoadingById;
  const event = (eventsDataBySlug && eventsDataBySlug.length > 0) ? eventsDataBySlug[0] : eventDataById;
  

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

  if (!isLoading && !event) {
    notFound();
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
      {event && (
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
                <div className="prose prose-lg dark:prose-invert max-w-none">
                  <Image 
                    src={event.imageUrl} 
                    alt={event.name}
                    width={800}
                    height={450}
                    className="rounded-xl shadow-lg mb-8 aspect-video object-cover"
                    data-ai-hint="event illustration"
                  />

                  <h2 className="font-display text-2xl font-bold text-primary dark:text-white">Tentang Camp Ini</h2>
                  <p className="font-body text-neutral dark:text-gray-400">
                    {event.description}
                  </p>

                  {/* The following sections are examples and may need to be populated from event data if available */}
                  <h3 className="font-display text-xl font-bold text-primary dark:text-white mt-8">Apa yang akan kamu pelajari?</h3>
                  <ul className="font-body text-neutral dark:text-gray-400">
                    <li>Prinsip dasar dari topik yang dibahas.</li>
                    <li>Membangun proyek dunia nyata.</li>
                    <li>Etika dan dampak sosial.</li>
                    <li>Keterampilan kolaborasi dan presentasi.</li>
                  </ul>

                  <h3 className="font-display text-xl font-bold text-primary dark:text-white mt-8">Jadwal Harian (Contoh)</h3>
                  <p className="font-body text-neutral dark:text-gray-400">
                    Setiap hari di camp akan penuh dengan kegiatan yang menarik dan interaktif, menggabungkan pembelajaran intensif dengan istirahat yang menyenangkan.
                  </p>
                  <div className="font-body text-neutral dark:text-gray-400 border-l-4 border-accent-1 pl-4 mt-4">
                      <p><strong>09:00 - 10:30:</strong> Sesi Pagi: Konsep Fundamental</p>
                      <p><strong>10:30 - 11:00:</strong> Istirahat & Snack</p>
                      <p><strong>11:00 - 12:30:</strong> Proyek Tangan: Implementasi</p>
                      <p><strong>12:30 - 13:30:</strong> Makan Siang & Aktivitas Bebas</p>
                      <p><strong>13:30 - 15:00:</strong> Sesi Siang: Studi Kasus & Kolaborasi Tim</p>
                  </div>
                </div>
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
      )}
      <Footer />
    </div>
  );
}
