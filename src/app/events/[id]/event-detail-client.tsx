
'use client';

import React, { useEffect } from 'react';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type ServerConfigStatus = {
  projectId: boolean;
  clientEmail: boolean;
  privateKey: boolean;
};

// This component now fetches its own data based on the eventId prop.
export default function EventDetailClient({ eventId, serverConfigStatus }: { eventId: string, serverConfigStatus: ServerConfigStatus }) {
  const firestore = useFirestore();

  // Query to find the event by its ID.
  const eventRef = useMemoFirebase(() => {
    if (!firestore || !eventId) return null;
    return doc(firestore, 'events', eventId);
  }, [firestore, eventId]);

  const { data: displayEvent, isLoading, error } = useDoc(eventRef);

  useEffect(() => {
    if (displayEvent) {
      document.title = `${displayEvent.name} - FutureSkillsCamp`;
    }
  }, [displayEvent]);

  if (error) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 pt-32">
          <div className="max-w-4xl mx-auto px-4">
            <Alert variant="destructive">
              <AlertTitle>Gagal Memuat Acara</AlertTitle>
              <AlertDescription>
                <p>Terjadi kesalahan saat mengambil data acara. Ini mungkin karena masalah izin atau koneksi.</p>
                <p className="font-mono text-sm mt-2">{error.message}</p>
              </AlertDescription>
            </Alert>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Show a skeleton loader while the data is being fetched on the client.
  if (isLoading) {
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
  
  if (!isLoading && !displayEvent) {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 flex items-center justify-center py-20 pt-36">
                <div className="max-w-xl mx-auto px-4 text-center">
                    <Alert variant="destructive">
                        <AlertTitle className="font-bold">Acara Tidak Ditemukan</AlertTitle>
                        <AlertDescription>
                            <p>Kami tidak dapat menemukan acara dengan ID yang Anda berikan. Dokumen mungkin tidak ada di database produksi atau telah dihapus.</p>
                            <p className="font-mono text-xs mt-2">ID Acara: {eventId}</p>
                        </AlertDescription>
                    </Alert>
                    <Button asChild variant="link" className="mt-4">
                        <Link href="/events">Kembali ke Daftar Acara</Link>
                    </Button>
                </div>
            </main>
            <Footer />
        </div>
    );
  }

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

  const whatYouWillLearn = [
    "Prinsip dasar Machine Learning.",
    "Membangun model prediksi sederhana.",
    "Etika dan dampak sosial dari AI.",
    "Pengenalan Computer Vision dan Natural Language Processing (NLP)."
  ];

  const dailySchedule = [
    { time: "09:00 - 10:30", activity: "Sesi Pagi: Konsep Fundamental" },
    { time: "10:30 - 11:00", activity: "Istirahat & Snack" },
    { time: "11:00 - 12:30", activity: "Proyek Langsung I" },
    { time: "12:30 - 13:30", activity: "Makan Siang & Permainan Tim" },
    { time: "13:30 - 15:00", activity: "Proyek Langsung II" },
    { time: "15:00 - 15:30", activity: "Presentasi & Demo" },
  ];
  

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
              <Alert variant={!Object.values(serverConfigStatus).every(Boolean) ? "destructive" : "default"} className="bg-blue-50 border-blue-200 text-blue-900 dark:bg-blue-900/50 dark:border-blue-700 dark:text-blue-200">
                <AlertTitle className="font-bold">Status Variabel Lingkungan Server</AlertTitle>
                <AlertDescription>
                  <ul className="list-disc pl-5 mt-2 text-sm">
                    <li>`FIREBASE_PROJECT_ID` ter-load: <strong>{serverConfigStatus.projectId ? 'Ya' : 'Tidak'}</strong></li>
                    <li>`FIREBASE_CLIENT_EMAIL` ter-load: <strong>{serverConfigStatus.clientEmail ? 'Ya' : 'Tidak'}</strong></li>
                    <li>`FIREBASE_PRIVATE_KEY` ter-load: <strong>{serverConfigStatus.privateKey ? 'Ya' : 'Tidak'}</strong></li>
                  </ul>
                   {!Object.values(serverConfigStatus).every(Boolean) && <p className="mt-2 text-xs">Satu atau lebih variabel tidak ditemukan. Ini adalah penyebab umum dari *Internal Server Error* di lingkungan produksi.</p>}
                </AlertDescription>
              </Alert>
            </div>
            {displayEvent ? (
              <>
              <section className="py-12 md:py-20">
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
  
              <section className="pb-16 md:pb-24">
                  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                       <Dialog>
                          <DialogTrigger asChild>
                             <Image 
                                  src={displayEvent.imageUrl} 
                                  alt={displayEvent.name}
                                  width={800}
                                  height={450}
                                  className="rounded-xl shadow-lg mb-12 object-cover w-full h-auto cursor-pointer"
                                  data-ai-hint="event illustration"
                              />
                          </DialogTrigger>
                          <DialogContent className="max-w-3xl p-0">
                               <Image 
                                  src={displayEvent.imageUrl} 
                                  alt={displayEvent.name}
                                  width={1200}
                                  height={675}
                                  className="rounded-t-lg w-full h-auto"
                              />
                          </DialogContent>
                      </Dialog>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                          <div className="md:col-span-2 space-y-12">
                              <div>
                                  <h2 className="font-display text-2xl font-bold text-primary dark:text-white mb-4">Tentang Camp Ini</h2>
                                  <div className="prose dark:prose-invert max-w-none text-neutral-subtle" dangerouslySetInnerHTML={{ __html: displayEvent.description }}></div>
                              </div>
  
                              <div>
                                  <h2 className="font-display text-2xl font-bold text-primary dark:text-white mb-4">Apa yang akan kamu pelajari?</h2>
                                  <ul className="space-y-3">
                                      {whatYouWillLearn.map((item, index) => (
                                      <li key={index} className="flex items-start gap-3">
                                          <span className="material-symbols-outlined text-accent-1 mt-1">check_circle</span>
                                          <span className="text-neutral-subtle">{item}</span>
                                      </li>
                                      ))}
                                  </ul>
                              </div>
  
                              <div>
                                  <h2 className="font-display text-2xl font-bold text-primary dark:text-white mb-4">Jadwal Harian (Contoh)</h2>
                                  <p className="text-neutral-subtle leading-relaxed mb-6">
                                      Setiap hari di camp akan penuh dengan kegiatan yang menarik dan interaktif, menggabungkan pembelajaran intensif dengan istirahat yang menyenangkan.
                                  </p>
                                  <div className="border rounded-lg overflow-hidden">
                                      {dailySchedule.map((item, index) => (
                                      <div key={index} className={`flex items-center gap-4 p-3 ${index % 2 === 0 ? 'bg-primary/5' : 'bg-white'} dark:bg-background-dark`}>
                                          <p className="font-mono text-sm text-accent-2 font-semibold w-28">{item.time}</p>
                                          <p className="text-neutral-subtle">{item.activity}</p>
                                      </div>
                                      ))}
                                  </div>
                              </div>
                          </div>
                          <div className="md:col-span-1">
                              <div className="sticky top-28 bg-primary/5 dark:bg-background-dark p-6 rounded-xl shadow-sm border dark:border-gray-700">
                              <h4 className="font-display text-lg font-bold text-primary dark:text-white mb-4">Detail Camp</h4>
                              <ul className="space-y-4 text-sm font-body">
                                  <li className="flex items-start gap-3">
                                      <span className="material-symbols-outlined text-xl text-primary dark:text-white">schedule</span>
                                      <div>
                                          <p className="text-neutral dark:text-gray-400">Durasi:</p>
                                          <p className="font-medium text-primary dark:text-white">{displayEvent.duration}</p>
                                      </div>
                                  </li>
                                  <li className="flex items-start gap-3">
                                      <span className="material-symbols-outlined text-xl text-primary dark:text-white">monetization_on</span>
                                      <div>
                                          <p className="text-neutral dark:text-gray-400">Biaya:</p>
                                          <p className="font-medium text-primary dark:text-white">Rp {displayEvent.price?.toLocaleString('id-ID')}</p>
                                      </div>
                                  </li>
                                  <li className="flex items-start gap-3">
                                      <span className="material-symbols-outlined text-xl text-primary dark:text-white">location_on</span>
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
                  </div>
              </section>
              </>
            ) : null }
      </main>
      <Footer />
    </div>
  );
}

    