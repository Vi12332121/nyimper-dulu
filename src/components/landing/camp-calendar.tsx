
'use client';

import React, { useState, useMemo } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { addMonths, format, startOfMonth, getMonth, getYear, isSameMonth } from 'date-fns';
import { id } from 'date-fns/locale';
import { Button } from '../ui/button';
import Link from 'next/link';

const CampCalendar = () => {
    const firestore = useFirestore();
    const [currentMonth, setCurrentMonth] = useState(startOfMonth(new Date()));
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

    const eventsQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'events'), orderBy('startDate'));
    }, [firestore]);

    const { data: events, isLoading } = useCollection(eventsQuery);

    const eventDates = useMemo(() => {
        return events?.map(event => new Date(event.startDate)) || [];
    }, [events]);

    const eventsInCurrentMonth = useMemo(() => {
        return events?.filter(event => {
            const eventDate = new Date(event.startDate);
            return isSameMonth(eventDate, currentMonth);
        }) || [];
    }, [events, currentMonth]);
    
    const handleMonthChange = (month: Date) => {
        setCurrentMonth(startOfMonth(month));
    }
    
    const getEventStatus = (event: any) => {
        const now = new Date();
        const startDate = new Date(event.startDate);
        const endDate = new Date(event.endDate);
        const registrationOpenDate = event.registrationOpenDate?.toDate ? event.registrationOpenDate.toDate() : new Date(event.registrationOpenDate);

        if (event.status === 'Selesai' || now > endDate) {
            return { text: "Selesai", color: "bg-gray-200 text-gray-700", disabled: true, href: '#' };
        }
        if (now >= registrationOpenDate) {
             return { text: "Daftar", color: "bg-accent-1 text-primary hover:bg-accent-1/80", disabled: false, href: `/register?eventId=${event.id}` };
        }
        return { text: "Segera Hadir", color: "bg-blue-200 text-blue-800", disabled: true, href: '#' };
    }

    return (
        <section className="py-20 md:py-24 bg-background-light dark:bg-background-dark">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="text-center mb-12">
                    <h2 className="font-display text-primary dark:text-white text-3xl md:text-4xl font-bold tracking-tight">Kalender Camp</h2>
                    <p className="font-body text-neutral-subtle mt-4 text-lg max-w-2xl mx-auto">
                        Temukan jadwal camp yang akan datang dan amankan tempat Anda untuk petualangan belajar berikutnya.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    <div className="p-4 sm:p-6 bg-white dark:bg-primary/5 rounded-xl shadow-lg border border-gray-200 dark:border-gray-800 flex justify-center">
                         <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={setSelectedDate}
                            month={currentMonth}
                            onMonthChange={handleMonthChange}
                            locale={id}
                            className="p-0"
                            classNames={{
                                head_cell: "w-full text-muted-foreground rounded-md text-sm font-normal",
                                cell: "h-9 w-full text-center text-sm p-0 relative [&:has([aria-selected])]:bg-accent-1/20 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
                                day_selected: "bg-accent-1/80 text-primary hover:bg-accent-1",
                            }}
                            modifiers={{ event: eventDates }}
                            modifiersClassNames={{ event: 'day-event' }}
                         />
                    </div>
                    <div>
                        <h3 className="font-display text-2xl font-bold text-primary dark:text-white mb-4">
                            Acara untuk {format(currentMonth, 'MMMM yyyy', { locale: id })}
                        </h3>
                         <div className="space-y-4">
                            {isLoading ? (
                                <>
                                    <div className="flex items-center gap-4 p-4 bg-white dark:bg-primary/5 rounded-lg border border-gray-200 dark:border-gray-800 animate-pulse">
                                        <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
                                        <div className="flex-1 space-y-2">
                                            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                                            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                                        </div>
                                        <div className="w-20 h-8 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
                                    </div>
                                    <div className="flex items-center gap-4 p-4 bg-white dark:bg-primary/5 rounded-lg border border-gray-200 dark:border-gray-800 animate-pulse">
                                        <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
                                        <div className="flex-1 space-y-2">
                                            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                                            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                                        </div>
                                        <div className="w-20 h-8 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
                                    </div>
                                </>
                            ) : eventsInCurrentMonth.length > 0 ? (
                                eventsInCurrentMonth.map(event => {
                                    const eventDate = new Date(event.startDate);
                                    const status = getEventStatus(event);

                                    return (
                                        <div key={event.id} className="flex items-center gap-4 p-4 bg-white dark:bg-primary/5 rounded-lg border border-gray-200 dark:border-gray-800">
                                            <div className={`flex flex-col items-center justify-center w-14 h-14 rounded-lg text-white ${status.disabled ? 'bg-red-300 dark:bg-red-800' : 'bg-green-400 dark:bg-green-700'}`}>
                                                <span className="font-bold text-xl">{format(eventDate, 'dd')}</span>
                                                <span className="text-xs uppercase">{format(eventDate, 'MMM', { locale: id })}</span>
                                            </div>
                                            <div className="flex-1">
                                                <Link href={`/events/${event.slug || event.id}`} className="font-bold text-primary dark:text-white hover:underline">{event.name}</Link>
                                                <p className="text-sm text-neutral-subtle">{event.duration} - {status.text}</p>
                                            </div>
                                            <Button asChild size="sm" className={`${status.color} font-bold`} disabled={status.disabled}>
                                                <Link href={status.href}>{status.text}</Link>
                                            </Button>
                                        </div>
                                    )
                                })
                            ) : (
                                <div className="text-center py-10 bg-white dark:bg-primary/5 rounded-lg border-2 border-dashed">
                                    <p className="text-neutral-subtle">Tidak ada acara untuk bulan ini.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default CampCalendar;
