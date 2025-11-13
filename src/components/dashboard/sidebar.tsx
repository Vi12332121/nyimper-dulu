
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useUser, useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from '../ui/button';
import { SheetClose } from '../ui/sheet';
import Logo from '../logo';

const navItems = [
    { name: 'Dasbor Saya', icon: 'dashboard', href: '/dashboard' },
    { name: 'Program Terdaftar', icon: 'event_available', href: '/dashboard/my-programs' },
];

const UserProfile = () => {
    const { user, isUserLoading } = useUser();
    const auth = useAuth();
    const { toast } = useToast();
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await signOut(auth);
            router.push('/');
            toast({
                title: "Berhasil keluar!",
                description: "Anda telah berhasil keluar.",
            });
        } catch (error) {
            console.error("Gagal keluar: ", error);
            toast({
                variant: "destructive",
                title: "Uh oh! Terjadi kesalahan.",
                description: "Tidak dapat keluar. Silakan coba lagi.",
            });
        }
    };
    
    if (isUserLoading) {
      return <div className="h-10 w-full bg-white/10 rounded-md animate-pulse" />;
    }

    if (!user) {
        return (
            <div className="flex items-center gap-3 px-3 py-2">
                <Avatar className="h-10 w-10">
                    <AvatarFallback>?</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                    <h2 className="text-white text-base font-medium leading-normal">Tamu</h2>
                </div>
            </div>
        );
    }

    const userInitial = user.displayName ? user.displayName.charAt(0).toUpperCase() : (user.email ? user.email.charAt(0).toUpperCase() : '?');

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                 <Button variant="ghost" className="w-full justify-start items-center gap-3 px-3 py-2 h-auto text-left">
                    <Avatar className="h-10 w-10">
                        <AvatarImage src={user.photoURL || ''} alt={user.displayName || 'Avatar pengguna'} />
                        <AvatarFallback>{userInitial}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col overflow-hidden">
                        <h2 className="text-white text-base font-medium leading-normal truncate">{user.displayName || 'Pengguna'}</h2>
                    </div>
                 </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 mb-2" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user.displayName}</p>
                        <p className="text-xs leading-none text-muted-foreground">
                            {user.email}
                        </p>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                    <Link href="/dashboard/settings">Pengaturan Akun</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                    Keluar
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export const NavLink = ({ item, isMobile = false }: { item: { name: string; icon: string; href: string; }, isMobile?: boolean }) => {
    const pathname = usePathname();
    const isActive = pathname === item.href;

    const linkContent = (
        <Link href={item.href} className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive ? 'bg-accent-1 text-primary' : 'text-white/70 hover:bg-white/10'}`}>
            <span className={`material-symbols-outlined ${isActive ? 'fill' : ''}`}>{item.icon}</span>
            <p className="text-sm font-medium leading-normal">{item.name}</p>
        </Link>
    );

    return isMobile ? <SheetClose asChild>{linkContent}</SheetClose> : linkContent;
};


export default function UserDashboardSidebar({ isMobile = false }: { isMobile?: boolean }) {
    const sidebarContent = (
        <div className="w-full flex-col bg-primary text-white font-display h-full flex p-4">
            <div className="flex flex-col gap-8 min-h-0 flex-1 overflow-y-auto no-scrollbar">
                 <Link href="/" className="flex items-center gap-3 p-2 rounded-md bg-white">
                    <Logo />
                </Link>
                
                <div className="flex flex-col gap-2">
                    {navItems.map((item) => (
                        <NavLink key={item.name} item={item} isMobile={isMobile} />
                    ))}
                </div>
            </div>
            <div className="flex flex-col gap-2 pt-4">
                <div className="border-t border-white/20 my-2"></div>
                <UserProfile />
            </div>
        </div>
    );
    
    if (isMobile) {
        return sidebarContent;
    }

    return (
        <aside className="fixed inset-y-0 left-0 w-64 z-50 hidden md:flex">
           {sidebarContent}
        </aside>
    );
}
