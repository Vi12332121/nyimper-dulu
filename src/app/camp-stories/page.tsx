
'use client';

import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

// Since this is a client component, we handle metadata in the parent or via useEffect
// export const metadata: Metadata = {
//   title: 'Cerita Camp - Kisah Sukses Alumni FutureSkillsCamp',
//   description: 'Baca kisah inspiratif dan pengalaman tak terlupakan dari para alumni FutureSkillsCamp. Lihat bagaimana mereka mengubah masa depan.',
// };

const testimonials = [
  {
    author: 'Anya Sharma',
    role: 'Alumni AI for Innovators',
    quote: '"Future Skills Camp benar-benar membuka mata saya. Saya tidak hanya belajar coding, tapi juga bagaimana berpikir kreatif dan berkolaborasi dalam tim. Proyek akhir kami bahkan mendapat perhatian dari perusahaan teknologi lokal!"',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeD6P7cDnWJ3cAfQZW9H6wzKx_8KxnAlCH6MQZUO3lSazBF75qIUltMR64euhAqbXH7otKDHsKUBuRzxtMwrSJbbksh9PcYfd6TFTYsApIGB0Beskdjes7Wv4saDP7NG_BGXc5feQdNQwDqrERqrYmgQrC5fjXVwyVAWvBEGGSMyPpchQYYHApr3ICr83-J6gdkU7SHkoopW_Mk6YGyHQaiJmydMitkCiikISbUZtG0DkhtngCNgben7NSemEIbrGT5aGijJmDE69P',
    imageHint: 'alumni portrait',
  },
  {
    author: 'Budi Santoso',
    role: 'Alumni Sustainable Tech',
    quote: '"Sebagai seseorang yang peduli lingkungan, camp ini sempurna. Saya belajar bagaimana teknologi bisa menjadi solusi untuk isu keberlanjutan. Kini saya lebih percaya diri untuk mengejar karir di bidang green tech."',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9ImhZQK2_fVlYfLCmNB4GA15M2xaKLKMTQDmFior6II6xytKPVqmWJxW3E_g_e2hRWD2sI2FH0H1qy4IjnTyc1V6wBg5QnNvTA3TfHF9Awn7n53_aUSlQfRjZxDeUF6Uwa7qyGbdu06eJeyKeE0pqNvp5u8nEkP9XFBmOIs2UL4hk3Om60Va5g6Ieao8ovPDz3v6vl5u45rn7xF5g_7WGnEf78P6mzeARHnjsH8G6bt-nB8iC13vbM99T9e3amTGfczZwsQQIuWLc',
    imageHint: 'alumni portrait',
  },
  {
    author: 'Citra Lestari',
    role: 'Alumni Data Science',
    quote: '"Awalnya saya takut dengan data, tapi para mentor sangat sabar dan membuat proses belajar jadi menyenangkan. Pengalaman terbaik adalah saat saya berhasil memvisualisasikan data dan menemukan insight yang tidak terduga."',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrE1szEhpmXI4V6LW9Y0omw3cRHgOUtSrkN7T2IECuVjQU5LUrbcWUHmu5cGDHUfQ95N0Z-9z_pFvZagVeCV7LsUMVAe2yAERX6wDMF7hSlXJij23A6Q4H2W-2Fy5uwtxMcg36CplnNQ_UXpMVaqi0T7coEISo_QJWtAoBXjDEq2U0OEGpmJZI9l2w3x-Kmfw2T8Mo8KmdsuoPqAAM3LmARxRzP7h-0p7eC4OHqy3AWx_sEPqZYfDZOtpqmYVYeDgaZ0mG9bpiYXef',
    imageHint: 'alumni portrait',
  },
];

const GalleryItem = ({ item }: { item: any }) => {
    if (item.mediaType === 'image') {
        return (
            <Dialog>
                <DialogTrigger asChild>
                    <div className="aspect-w-1 aspect-h-1 rounded-xl overflow-hidden group cursor-pointer">
                        <Image src={item.embedUrl} alt={item.title} layout="fill" className="object-cover transition-transform duration-300 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                            <h3 className="text-white font-bold text-lg">{item.title}</h3>
                        </div>
                    </div>
                </DialogTrigger>
                <DialogContent className="max-w-3xl p-0">
                    <Image src={item.embedUrl} alt={item.title} width={1000} height={800} className="rounded-t-lg object-contain w-full h-auto max-h-[80vh]" />
                    <div className="p-6 pt-2">
                        <DialogTitle>{item.title}</DialogTitle>
                        {item.description && <DialogDescription className="mt-2">{item.description}</DialogDescription>}
                    </div>
                </DialogContent>
            </Dialog>
        );
    }

    if (item.mediaType === 'video' || item.mediaType === 'instagram') {
        let embedSrc = item.embedUrl;
        if (item.mediaType === 'instagram' && !embedSrc.includes('/embed')) {
            embedSrc = `${embedSrc}embed`;
        }
        
        return (
            <div className="aspect-w-1 aspect-h-1 rounded-xl overflow-hidden">
                <iframe 
                    src={embedSrc}
                    className="w-full h-full"
                    allowFullScreen 
                    scrolling="no" 
                    allowTransparency 
                    frameBorder="0">
                </iframe>
            </div>
        );
    }
    
    return null;
}

export default function CampStoriesPage() {
  const firestore = useFirestore();
  const storiesQuery = useMemoFirebase(() => {
      if (!firestore) return null;
      return query(collection(firestore, 'camp-stories'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const { data: stories, isLoading } = useCollection(storiesQuery);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex flex-col items-center w-full pt-20">
        <div className="layout-content-container flex flex-col max-w-5xl flex-1 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
          <div className="w-full @container">
            <div className="flex flex-col gap-6 px-4 py-10 @[864px]:items-center">
              <div className="flex flex-col gap-6 @[864px]:justify-center @[864px]:pr-8 text-center @[864px]:text-left w-full items-center @[864px]:items-start">
                <div className="flex flex-col gap-2">
                  <h1 className="font-display text-primary dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl">Cerita Camp</h1>
                  <h2 className="text-base font-normal leading-relaxed max-w-2xl">Kisah inspiratif dan pengalaman tak terlupakan dari para alumni kami. Lihat bagaimana mereka mengubah masa depan.</h2>
                </div>
                <Button asChild className={cn("btn-fill-bottom-animation", "flex self-center @[864px]:self-start min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-accent-1 text-primary text-base font-bold leading-normal tracking-[0.015em]")}>
                  <Link href="/register">
                    <span className="btn-text">Ikut Program</span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4 w-full">
            {testimonials.map((testimonial) => (
              <div key={testimonial.author} className="flex flex-col gap-4 rounded-xl border border-gray-200 dark:border-primary/20 bg-white dark:bg-primary/5 p-6">
                <div className="flex items-center gap-4">
                  <Image 
                    className="w-12 h-12 object-cover rounded-full" 
                    alt={`Foto ${testimonial.author}`} 
                    src={testimonial.image}
                    width={48}
                    height={48}
                    data-ai-hint={testimonial.imageHint}
                  />
                  <div className="flex flex-col">
                    <h3 className="font-display text-primary dark:text-white font-bold">{testimonial.author}</h3>
                    <p className="text-sm text-neutral-subtle">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-base font-normal leading-relaxed">{testimonial.quote}</p>
              </div>
            ))}
          </div>
          <div className="w-full text-center px-4 py-20">
            <p className="font-display text-2xl md:text-3xl font-bold text-primary dark:text-white leading-tight">"Lebih dari 95% alumni kami merasa lebih siap menghadapi tantangan masa depan setelah mengikuti camp."</p>
            <p className="mt-4 text-sm text-neutral-subtle">- Survei Dampak Alumni 2023</p>
          </div>
          <h2 className="font-display text-primary dark:text-white text-3xl font-bold leading-tight tracking-[-0.015em] px-4 pb-4 pt-16 text-center">Galeri Momen Camp</h2>
          <p className="text-center max-w-2xl mx-auto px-4 pb-12 text-neutral-subtle">Melihat lebih dekat keseruan, kolaborasi, dan inovasi yang terjadi di setiap camp.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 px-4 w-full">
             {isLoading ? (
                Array.from({ length: 6 }).map((_, index) => (
                    <div key={index} className="aspect-w-1 aspect-h-1">
                        <Skeleton className="w-full h-full rounded-xl" />
                    </div>
                ))
             ) : (
                stories?.map((story) => <GalleryItem key={story.id} item={story} />)
             )}
             {!isLoading && (!stories || stories.length === 0) && (
                <p className="col-span-full text-center text-neutral-subtle py-10">Belum ada item galeri yang ditambahkan.</p>
             )}
          </div>
          <div className="w-full bg-primary text-white rounded-xl mt-20 p-8 md:p-12 text-center flex flex-col items-center">
            <h2 className="font-display text-3xl font-bold">Punya Cerita Sendiri?</h2>
            <p className="mt-2 max-w-xl">Kami ingin mendengar kisah sukses dan pengalaman Anda selama di Future Skills Camp. Bagikan cerita Anda dan inspirasi generasi berikutnya!</p>
            <Button className="btn-fill-animation flex mt-6 min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-accent-1 text-primary text-base font-bold leading-normal tracking-[0.015em]">
              <span>Bagikan Cerita Anda</span>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
