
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
import React from 'react';

// Since this is a client component, we handle metadata in the parent or via useEffect
// export const metadata: Metadata = {
//   title: 'Cerita Camp - Kisah Sukses Alumni FutureSkillsCamp',
//   description: 'Baca kisah inspiratif dan pengalaman tak terlupakan dari para alumni FutureSkillsCamp. Lihat bagaimana mereka mengubah masa depan.',
// };

const GalleryItem = ({ item }: { item: any }) => {
    if (item.mediaType === 'image') {
        return (
            <div className="rounded-xl overflow-hidden group border bg-white dark:bg-primary/5 dark:border-gray-800 flex flex-col shadow-sm hover:shadow-lg transition-shadow">
                <Dialog>
                    <DialogTrigger asChild>
                        <div className="aspect-video w-full overflow-hidden cursor-pointer">
                            <Image src={item.embedUrl} alt={item.title} width={400} height={225} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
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
                 <div className="p-4 flex-grow flex flex-col">
                    <h3 className="font-bold text-primary dark:text-white">{item.title}</h3>
                    {item.description && <p className="text-sm text-neutral-subtle mt-1 flex-grow">{item.description}</p>}
                </div>
            </div>
        );
    }

    if (item.mediaType === 'video' || item.mediaType === 'instagram') {
        let embedSrc = item.embedUrl;
        if (item.mediaType === 'instagram' && !embedSrc.includes('/embed')) {
            embedSrc = `${embedSrc}embed/`;
        }
        
        return (
            <div className="rounded-xl overflow-hidden border bg-white dark:bg-primary/5 dark:border-gray-800 flex flex-col shadow-sm">
                <div className="aspect-video w-full">
                    <iframe 
                        src={embedSrc}
                        className="w-full h-full"
                        allowFullScreen 
                        scrolling="no" 
                        allowTransparency
                        frameBorder="0">
                    </iframe>
                </div>
                <div className="p-4">
                    <h3 className="font-bold text-primary dark:text-white">{item.title}</h3>
                    {item.description && <p className="text-sm text-neutral-subtle mt-1">{item.description}</p>}
                </div>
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

  const featuredStory = React.useMemo(() => stories?.find(s => s.mediaType === 'image'), [stories]);
  const otherStories = React.useMemo(() => stories?.filter(s => s.id !== featuredStory?.id), [stories, featuredStory]);


  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-20">
        
        {isLoading && (
            <div className="relative w-full h-[50vh] bg-gray-200 dark:bg-gray-800 animate-pulse">
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-4">
                    <Skeleton className="h-10 w-3/4 max-w-lg" />
                    <Skeleton className="h-6 w-1/2 max-w-md mt-4" />
                </div>
            </div>
        )}

        {!isLoading && featuredStory && (
            <section className="relative w-full h-[50vh] flex items-center justify-center text-center text-white">
                <Image
                    src={featuredStory.embedUrl}
                    alt={featuredStory.title}
                    layout="fill"
                    objectFit="cover"
                    className="brightness-50"
                    priority
                />
                <div className="relative z-10 p-4">
                     <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tighter">
                        {featuredStory.title}
                    </h1>
                     {featuredStory.description && (
                        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-gray-200">
                            {featuredStory.description}
                        </p>
                    )}
                </div>
            </section>
        )}

        <div className="layout-content-container flex flex-col max-w-5xl flex-1 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
          {!featuredStory && !isLoading && (
             <div className="w-full @container">
                <div className="flex flex-col gap-6 px-4 py-8 text-center items-center">
                    <div className="flex flex-col gap-2">
                    <h1 className="font-display text-primary dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl">Cerita Camp</h1>
                    <h2 className="text-base font-normal leading-relaxed max-w-2xl text-neutral-subtle">Kisah inspiratif dan pengalaman tak terlupakan dari para alumni kami. Lihat bagaimana mereka mengubah masa depan.</h2>
                    </div>
                </div>
              </div>
          )}
          
          <h2 className="font-display text-primary dark:text-white text-2xl font-bold leading-tight tracking-[-0.015em] px-4 pb-4 pt-8 text-center">Galeri Momen Camp</h2>
          <p className="text-center max-w-2xl mx-auto px-4 pb-12 text-neutral-subtle">Melihat lebih dekat keseruan, kolaborasi, dan inovasi yang terjadi di setiap camp.</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 w-full">
             {isLoading ? (
                Array.from({ length: 6 }).map((_, index) => (
                    <div key={index} className="rounded-xl border bg-white dark:bg-primary/5 flex flex-col">
                        <Skeleton className="w-full aspect-video" />
                        <div className="p-4 space-y-2">
                            <Skeleton className="h-5 w-3/4" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-1/2" />
                        </div>
                    </div>
                ))
             ) : (
                otherStories?.map((story) => <GalleryItem key={story.id} item={story} />)
             )}
             
             {!isLoading && (!stories || stories.length <= 1) && (
                <p className="col-span-full text-center text-neutral-subtle py-10">Belum ada item galeri yang ditambahkan.</p>
             )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
