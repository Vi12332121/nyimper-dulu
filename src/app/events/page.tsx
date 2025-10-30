'use client';

import React from 'react';
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from '@/components/ui/badge';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { CalendarIcon, MapPinIcon } from 'lucide-react';

const events = [
    {
        title: "AI & Machine Learning Bootcamp",
        date: "2024-07-15",
        location: "Jakarta",
        description: "An intensive 5-day bootcamp covering the fundamentals of AI and Machine Learning.",
        tags: ["AI/ML", "Beginner"]
    },
    {
        title: "Creative Coding Workshop",
        date: "2024-07-22",
        location: "Bandung",
        description: "Explore the intersection of art and code in this hands-on workshop.",
        tags: ["Coding", "Art"]
    },
    {
        title: "Digital Leadership Summit",
        date: "2024-07-29",
        location: "Surabaya",
        description: "Develop the essential soft skills for leading teams in the digital age.",
        tags: ["Leadership", "Soft Skills"]
    },
    {
        title: "Online Web Dev Crash Course",
        date: "2024-08-05",
        location: "Online",
        description: "Learn to build a full-stack web application from scratch in this intensive course.",
        tags: ["Web Dev", "Online"]
    },
];

export default function EventsPage() {
    const [date, setDate] = React.useState<Date | undefined>(new Date("2024-07-22"));

    const eventsForDate = date
        ? events.filter(event => {
            const eventDate = new Date(event.date);
            return eventDate.toDateString() === date.toDateString();
        })
        : [];

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 py-12 md:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h1 className="font-display text-primary dark:text-white text-4xl md:text-5xl font-bold tracking-tight">Jadwal Event Camp</h1>
                        <p className="font-body text-neutral dark:text-gray-300 mt-4 text-lg max-w-2xl mx-auto">Temukan camp yang akan datang dan daftar sekarang untuk mengamankan tempat Anda.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="md:col-span-2">
                            <Card>
                                <CardContent className="p-0">
                                    <Calendar
                                        mode="single"
                                        selected={date}
                                        onSelect={setDate}
                                        className="p-0"
                                        classNames={{
                                            root: "w-full",
                                            months: "w-full",
                                            month: "w-full",
                                            table: "w-full",
                                            head_row: "w-full flex justify-between",
                                            row: "w-full flex justify-between mt-2",
                                        }}
                                        modifiers={{
                                            events: events.map(e => new Date(e.date))
                                        }}
                                        modifiersStyles={{
                                            events: {
                                                fontWeight: 'bold',
                                                color: 'hsl(var(--accent-1))'
                                            }
                                        }}
                                    />
                                </CardContent>
                            </Card>
                        </div>
                        <div className="space-y-6">
                             <h3 className="font-display text-2xl font-bold text-primary dark:text-white">
                                {date ? `Event pada ${date.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}` : "Pilih tanggal"}
                            </h3>
                            {eventsForDate.length > 0 ? (
                                eventsForDate.map((event, index) => (
                                    <Card key={index} className="overflow-hidden">
                                        <CardHeader>
                                            <CardTitle>{event.title}</CardTitle>
                                            <CardDescription>
                                                <div className='flex items-center gap-4 mt-2'>
                                                  <div className="flex items-center gap-2">
                                                      <CalendarIcon className="h-4 w-4" />
                                                      <span>{new Date(event.date).toLocaleDateString('id-ID', { month: 'long', day: 'numeric' })}</span>
                                                  </div>
                                                  <div className="flex items-center gap-2">
                                                      <MapPinIcon className="h-4 w-4" />
                                                      <span>{event.location}</span>
                                                  </div>
                                                </div>
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <p className='mb-4'>{event.description}</p>
                                            <div className="flex gap-2">
                                                {event.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                                            </div>
                                        </CardContent>
                                        <CardFooter>
                                            <Button>Daftar Sekarang</Button>
                                        </CardFooter>
                                    </Card>
                                ))
                            ) : (
                                <p>Tidak ada event untuk tanggal yang dipilih.</p>
                            )}
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
