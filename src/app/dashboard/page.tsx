'use client';

import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const statusClasses: { [key: string]: string } = {
    'pending-payment': "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
    'pending-confirmation': "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
    'confirmed': "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    'waitlisted': "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    'cancelled': "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
};

const getStatusColor = (status: string) => statusClasses[status] || "bg-gray-200 text-gray-700";

const MyCamps = () => {
    const { user } = useUser();
    const firestore = useFirestore();

    const registrationsQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        return query(collection(firestore, 'registrations'), where('userId', '==', user.uid));
    }, [firestore, user]);

    const { data: registrations, isLoading } = useCollection(registrationsQuery);

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Skeleton className="h-40 w-full" />
                <Skeleton className="h-40 w-full" />
            </div>
        );
    }
    
    if (!registrations || registrations.length === 0) {
        return (
            <div className="text-center py-10 border-2 border-dashed rounded-lg">
                <h3 className="text-xl font-bold text-primary dark:text-white">Anda Belum Terdaftar di Camp Manapun</h3>
                <p className="text-gray-500 mt-2 mb-4">Jelajahi program kami dan mulailah petualangan Anda!</p>
                 <Button asChild className="bg-accent-1 text-primary hover:opacity-90 transition-opacity">
                    <Link href="/events">
                        Lihat Semua Camp
                    </Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {registrations.map(reg => (
                <Card key={reg.id}>
                    <CardHeader>
                        <CardTitle className="truncate">{reg.eventName}</CardTitle>
                        <CardDescription>
                             <span className={`capitalize inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(reg.status)}`}>
                                {reg.status.replace('-', ' ')}
                            </span>
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-neutral-subtle mb-4">ID Pendaftaran: #{reg.id.substring(0, 8).toUpperCase()}</p>
                        {reg.status === 'pending-payment' && (
                            <Button asChild className="w-full bg-accent-1 text-primary hover:opacity-90">
                                <Link href={`/payment/${reg.id}`}>Lanjutkan Pembayaran</Link>
                            </Button>
                        )}
                         {reg.status === 'confirmed' && (
                            <Button asChild variant="outline" className="w-full">
                                <Link href="#">Lihat Detail Camp</Link>
                            </Button>
                        )}
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};

const UserTasks = () => {
    const tasks = [
        { title: "Lengkapi Profil Anda", description: "Pastikan semua informasi Anda mutakhir.", href: "#", icon: "person" },
        { title: "Lihat Jadwal Camp", description: "Ketahui apa yang akan datang di camp Anda.", href: "#", icon: "calendar_month" },
        { title: "Unduh Materi Camp", description: "Akses semua sumber daya yang Anda butuhkan.", href: "#", icon: "download" },
    ];

    return (
        <div className="space-y-4">
            {tasks.map((task, index) => (
                <div key={index} className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800/50 rounded-lg border dark:border-gray-700">
                    <div className="bg-primary/10 text-primary dark:bg-accent-1/10 dark:text-accent-1 p-3 rounded-full">
                        <span className="material-symbols-outlined">{task.icon}</span>
                    </div>
                    <div className="flex-1">
                        <h4 className="font-bold text-neutral dark:text-white">{task.title}</h4>
                        <p className="text-sm text-neutral-subtle">{task.description}</p>
                    </div>
                     <Button asChild variant="ghost" size="icon">
                        <Link href={task.href}><span className="material-symbols-outlined">chevron_right</span></Link>
                    </Button>
                </div>
            ))}
        </div>
    )
}

export default function UserDashboardPage() {
    const { user } = useUser();

    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                     <h1 className="text-primary dark:text-white text-3xl font-extrabold font-display">Selamat Datang, {user?.displayName || 'Pengguna'}!</h1>
                     <p className="text-neutral-subtle mt-1">Berikut adalah ringkasan aktivitas Anda di FutureSkills Camp.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <h2 className="text-xl font-bold font-display text-primary dark:text-white mb-4">Camp yang Saya Ikuti</h2>
                        <MyCamps />
                    </div>
                     <div className="lg:col-span-1">
                         <h2 className="text-xl font-bold font-display text-primary dark:text-white mb-4">Tugas Anda</h2>
                        <UserTasks />
                    </div>
                </div>
            </div>
        </div>
    );
}
