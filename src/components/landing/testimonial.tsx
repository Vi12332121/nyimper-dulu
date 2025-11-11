
"use client";

import * as React from "react";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Skeleton } from "../ui/skeleton";

const TestimonialSkeleton = () => (
    <div className="p-1 h-full">
        <div className="flex flex-col items-center p-6 h-full bg-background-light dark:bg-background-dark rounded-lg">
            <Skeleton className="h-24 w-24 rounded-full mx-auto mb-4" />
            <div className="space-y-2 flex-grow flex flex-col justify-center">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
            </div>
            <div className="mt-6 w-full space-y-2">
                 <Skeleton className="h-5 w-1/2 mx-auto" />
            </div>
        </div>
    </div>
)

const Testimonial = () => {
    const plugin = React.useRef(
        Autoplay({ delay: 4000, stopOnInteraction: true })
    );

    const firestore = useFirestore();
    const testimonialsQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'testimonials'), orderBy('createdAt', 'desc'));
    }, [firestore]);

    const { data: testimonials, isLoading } = useCollection(testimonialsQuery);

    return (
        <section className="py-20 md:py-24 bg-white dark:bg-primary/5">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="font-display text-primary dark:text-white text-3xl md:text-4xl font-bold tracking-tight mb-12">Cerita dari Api Unggun</h2>
                <Carousel
                    plugins={[plugin.current]}
                    className="w-full"
                    onMouseEnter={plugin.current.stop}
                    onMouseLeave={plugin.current.reset}
                     opts={{
                        align: "start",
                        loop: true,
                    }}
                >
                    <CarouselContent className="-ml-4">
                        {isLoading && Array.from({ length: 3 }).map((_, index) => (
                            <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                                <TestimonialSkeleton />
                            </CarouselItem>
                        ))}
                        {!isLoading && testimonials?.map((testimonial) => (
                            <CarouselItem key={testimonial.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                                <div className="p-1 h-full">
                                    <div className="flex flex-col items-center text-center p-6 h-full bg-background-light dark:bg-background-dark rounded-lg">
                                        <Image
                                            className="h-24 w-24 rounded-full mx-auto mb-4 object-cover"
                                            src={testimonial.imageUrl}
                                            alt={`Portrait of ${testimonial.author}`}
                                            width={96}
                                            height={96}
                                            data-ai-hint={testimonial.imageHint || 'person portrait'}
                                        />
                                        <blockquote className="max-w-md mx-auto flex-grow flex flex-col justify-center">
                                            <p className="font-body text-base italic text-neutral dark:text-gray-300">"{testimonial.quote}"</p>
                                            <footer className="mt-6">
                                                <p className="font-body font-bold text-primary dark:text-white">{testimonial.author}, {testimonial.role}</p>
                                            </footer>
                                        </blockquote>
                                    </div>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                </Carousel>
                 {!isLoading && (!testimonials || testimonials.length === 0) && (
                    <div className="text-center text-sm text-gray-500 py-10">Belum ada testimoni.</div>
                )}
            </div>
        </section>
    );
};

export default Testimonial;
