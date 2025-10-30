import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import { seasons } from '@/lib/events-data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

function getEventBySlug(slug: string) {
  for (const season of seasons) {
    const event = season.events.find(e => e.slug === slug);
    if (event) return event;
  }
  return null;
}

export default function CampDetailPage({ params }: { params: { slug: string } }) {
  const event = getEventBySlug(params.slug);

  if (!event) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="py-12 md:py-20 bg-white dark:bg-primary/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="font-body text-accent-1 font-bold">{event.tags.join(', ')}</p>
              <h1 className="font-display text-primary dark:text-white text-4xl md:text-5xl font-extrabold leading-tight tracking-tighter mt-2">{event.title}</h1>
              <p className="font-body text-neutral dark:text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mt-4">
                {event.date}
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="md:col-span-2">
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <Image 
                  src={event.image} 
                  alt={event.title}
                  width={800}
                  height={450}
                  className="rounded-xl shadow-lg mb-8 aspect-video object-cover"
                  data-ai-hint={event.imageHint}
                />

                <h2 className="font-display text-2xl font-bold text-primary dark:text-white">Tentang Camp Ini</h2>
                <p className="font-body text-neutral dark:text-gray-400">
                  {event.description}
                </p>

                <h3 className="font-display text-xl font-bold text-primary dark:text-white mt-8">Apa yang akan kamu pelajari?</h3>
                <ul className="font-body text-neutral dark:text-gray-400">
                  {event.learnings.map((learning, index) => (
                    <li key={index}>{learning}</li>
                  ))}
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
                        <span className="text-neutral dark:text-gray-400">Tanggal:</span>
                        <span className="font-medium text-primary dark:text-white text-right">{event.date}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-neutral dark:text-gray-400">Biaya:</span>
                        <span className="font-medium text-primary dark:text-white">Rp 2.500.000</span>
                    </div>
                     <div className="flex justify-between">
                        <span className="text-neutral dark:text-gray-400">Lokasi:</span>
                        <span className="font-medium text-primary dark:text-white">Online / Bandung</span>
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
