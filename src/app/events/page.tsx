'use client';

import React from 'react';
import { Button } from "@/components/ui/button";
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Badge } from '@/components/ui/badge';

const seasons = [
    {
        name: "Musim Semi",
        period: "Maret - Mei",
        events: [
            {
                title: "AI Explorers Bootcamp",
                date: "15 Maret - 10 April 2024",
                tags: ["Soft Skills", "Tech"]
            },
            {
                title: "Creative Coding for Artists",
                date: "20 April - 15 Mei 2024",
                tags: ["Tech"]
            }
        ]
    },
    {
        name: "Musim Panas",
        period: "Juni - Agustus",
        events: [
            {
                title: "Web Development Intensive",
                date: "10 Juni - 20 Juli 2024",
                tags: ["Tech"]
            },
            {
                title: "Digital Leadership Summit",
                date: "1 Agustus - 15 Agustus 2024",
                tags: ["Soft Skills"]
            }
        ]
    },
    {
        name: "Musim Gugur",
        period: "September - November",
        events: [
            {
                title: "Data Science for Beginners",
                date: "15 September - 12 Oktober 2024",
                tags: ["Tech"]
            }
        ]
    },
    {
        name: "Musim Dingin",
        period: "Desember - Februari",
        events: [
            {
                title: "Holiday Hackathon",
                date: "20 Desember - 27 Desember 2024",
                tags: ["Soft Skills", "Tech"]
            }
        ]
    }
];

const Tag = ({ name }: { name: string }) => {
    const isTech = name === 'Tech';
    const variant = isTech ? 'default' : 'destructive';
    const bgColor = isTech ? 'bg-accent-1/20' : 'bg-accent-2/10';
    const textColor = isTech ? 'text-green-700 dark:text-accent-1' : 'text-accent-2';
    return (
        <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${bgColor} ${textColor}`}>
            {name}
        </span>
    );
};


export default function EventsPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">
                <section className="py-20 md:py-32 bg-white dark:bg-primary/5">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="font-display text-primary dark:text-white text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tighter">Jadwal Camp Musiman</h1>
                        <p className="font-body text-neutral dark:text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mt-6">
                            Temukan camp yang sempurna untuk setiap musim. Jelajahi program inovatif kami yang dirancang untuk membekali para pemimpin masa depan.
                        </p>
                    </div>
                </section>
                <section className="py-20 md:py-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="space-y-16">
                            {seasons.map((season) => (
                                <div key={season.name} className="flex flex-col md:flex-row items-start gap-8 md:gap-12">
                                    <div className="w-full md:w-1/4">
                                        <h2 className="font-display text-3xl md:text-4xl font-bold text-primary dark:text-white">{season.name}</h2>
                                        <p className="mt-2 text-neutral dark:text-gray-400">{season.period}</p>
                                    </div>
                                    <div className="w-full md:w-3/4 space-y-6">
                                        {season.events.map((event) => (
                                            <div key={event.title} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 bg-white dark:bg-background-dark rounded-xl shadow-sm border border-transparent hover:border-accent-1 transition-all">
                                                <div>
                                                    <h3 className="font-display text-xl font-bold text-primary dark:text-white">{event.title}</h3>
                                                    <p className="font-body text-neutral dark:text-gray-400 mt-1">{event.date}</p>
                                                    <div className="mt-2 flex items-center gap-2">
                                                        {event.tags.map(tag => <Tag key={tag} name={tag} />)}
                                                    </div>
                                                </div>
                                                <Button
                                                    className="flex-shrink-0 w-full sm:w-auto mt-4 sm:mt-0 flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-accent-1 text-primary text-sm font-bold leading-normal tracking-wide hover:opacity-90 transition-opacity">
                                                    <span className="truncate">Detail &amp; Daftar</span>
                                                </Button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}