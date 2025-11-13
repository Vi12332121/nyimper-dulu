'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import UserDashboardSidebar from './sidebar';
import { useUser } from '@/firebase';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';


export default function UserDashboardHeader() {
    const pathname = usePathname();
    const { user } = useUser();
    
    const getBreadcrumb = () => {
        if (pathname === '/dashboard') {
            return 'Dasbor';
        }
        // Add more paths here as the dashboard grows
        return 'Dasbor';
    }
    
    return (
        <header className="sticky top-0 z-30 flex justify-between items-center gap-4 px-4 sm:px-8 py-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-4">
                <div className="md:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <span className="material-symbols-outlined">menu</span>
                                <span className="sr-only">Buka menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="p-0 w-64 bg-primary text-white">
                             <UserDashboardSidebar isMobile={true} />
                        </SheetContent>
                    </Sheet>
                </div>
                <h1 className="text-primary dark:text-white text-xl font-bold font-display">{getBreadcrumb()}</h1>
            </div>
            <div className="flex items-center gap-4">
                <button className="p-2 text-gray-500 dark:text-gray-400 hover:text-neutral dark:hover:text-white">
                    <span className="material-symbols-outlined">notifications</span>
                </button>
                 {user && (
                    <Avatar className="h-9 w-9">
                        <AvatarImage src={user.photoURL || ''} alt={user.displayName || 'Avatar Pengguna'} />
                        <AvatarFallback>{user.displayName?.charAt(0) || user.email?.charAt(0)}</AvatarFallback>
                    </Avatar>
                )}
            </div>
        </header>
    );
}
