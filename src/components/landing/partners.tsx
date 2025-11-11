
'use client';

import * as React from 'react';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, orderBy, query } from 'firebase/firestore';
import { Skeleton } from '../ui/skeleton';

export default function Partners({ partnersTitle }: { partnersTitle?: string }) {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: false })
  );

  const firestore = useFirestore();
  const partnersQuery = useMemoFirebase(() => {
      if (!firestore) return null;
      return query(collection(firestore, 'settings/website/partners'), orderBy('name'));
  }, [firestore]);

  const { data: partners, isLoading } = useCollection(partnersQuery);

  return (
    <section className="py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-primary dark:text-white text-2xl font-bold tracking-tight text-center mb-12">
          {partnersTitle || 'MITRA YANG BEKERJA SAMA DENGAN KAMI'}
        </h2>
        
        {isLoading && (
          <div className="flex justify-center gap-8">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} className="h-10 w-24" />
            ))}
          </div>
        )}

        {!isLoading && partners && partners.length > 0 && (
          <Carousel
            plugins={[plugin.current]}
            className="w-full"
            opts={{
              align: 'start',
              loop: true,
            }}
          >
            <CarouselContent className="-ml-8">
              {partners.map((partner) => (
                <CarouselItem
                  key={partner.id}
                  className="pl-8 basis-1/2 md:basis-1/3 lg:basis-1/6"
                >
                  <div className="flex items-center justify-center p-4 h-20">
                    <Image 
                      src={partner.logoUrl} 
                      alt={partner.name}
                      width={120}
                      height={40}
                      className="object-contain h-10 w-auto grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        )}

        {!isLoading && (!partners || partners.length === 0) && (
            <div className="text-center text-sm text-gray-500">Tidak ada mitra untuk ditampilkan.</div>
        )}

      </div>
    </section>
  );
}
