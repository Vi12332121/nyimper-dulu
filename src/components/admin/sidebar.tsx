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

const mainNavItems = [
    { name: 'Dasbor', icon: 'dashboard', href: '/admin' },
    { name: 'Acara & Camp', icon: 'event', href: '/admin/events', matchPaths: ['/admin/add-event', '/admin/edit-event/[id]'] },
    { name: 'Pendaftaran', icon: 'confirmation_number', href: '/admin/registrations',  matchPaths: ['/admin/registrations/[id]'] },
    { name: 'Blog', icon: 'article', href: '/admin/blog', matchPaths: ['/admin/blog/add', '/admin/blog/edit/[id]'] },
];

const managementNavItems = [
    { name: 'Pengguna', icon: 'group', href: '/admin/users' },
    { name: 'Jenis Acara', icon: 'category', href: '/admin/event-types' },
    { name: 'Tag', icon: 'label', href: '#' },
    { name: 'Halaman', icon: 'description', href: '#' },
    { name: 'Pustaka Media', icon: 'perm_media', href: '#' },
]

const bottomNavItems = [
    { name: 'Pengaturan', icon: 'settings', href: '/admin/settings' },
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
                    <p className="text-white/70 text-sm font-normal leading-normal">Tidak masuk</p>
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
                        <AvatarImage src={user.photoURL || "https://lh3.googleusercontent.com/aida-public/AB6AXuDhNgVjmvWr9BCdyk4Sr_xNWdAnqFvYvSDOeccvEho_4UoftBH4rNeUHkKop7Ag8J5H2UEHGpXSpJkZ1MztV0JNHsJDHFer1DC1t-tcR-3s3fpeP1G631eKNBDn2_rlLmG5df3YgiiGvoy-Z77U7iSoYoOwZlBygFxfiyyS4j2tQdIXsh1KHzippUY7vJvQjlDVCFEoiUvP0xO5O_qfsmAE5Nk0_Oyq5tBd3TqJydZjzEnO2wJPRxbDQFXpvveTizyIxZRY-j4Z1eba"} alt={user.displayName || 'Avatar admin'} />
                        <AvatarFallback>{userInitial}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col overflow-hidden">
                        <h2 className="text-white text-base font-medium leading-normal truncate">{user.displayName || 'Nama Admin'}</h2>
                        <p className="text-white/70 text-sm font-normal leading-normal truncate">{user.email || 'Administrator'}</p>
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
                <DropdownMenuItem>
                    Profil
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                    Keluar
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}


export default function AdminSidebar() {
    const pathname = usePathname();
    
    const isLinkActive = (item: {href: string, matchPaths?: string[]}) => {
        if (pathname === item.href) return true;
        if (item.matchPaths) {
            for (const path of item.matchPaths) {
                if (path.includes('[id]')) {
                    const basePath = path.split('[id]')[0];
                    if (pathname.startsWith(basePath) && pathname !== basePath) return true;
                } else if (pathname === path) {
                    return true;
                }
            }
        }
        return false;
    }

    return (
        <aside className="hidden md:flex w-64 flex-col bg-primary text-white font-display sticky top-0 h-screen">
            <div className="flex h-full flex-col justify-between p-4 overflow-y-auto">
                <div className="flex flex-col gap-8">
                    <div className="flex items-center gap-3 px-3 py-2">
                        <Image
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMMcfSyVvZdL_jIzAw7sUZ646To7YtYmuQgmSoB66x9vTKzlK3aB6xZH6zbejsbs530zb3HpoeZLR1LDy31tc9SZlpdu_-M2l5gdrq7xMF7psBpu1iwkxEgZWCcMaRfGDW-Jfxc1T9iWEFKEGaGi2__EwCDqIo9MOG7rOe7rVxrmVvBqEgZbGKWkwIEpj6lCE5lcfCZhDL7SqKaM5rdT3ds7xcdVTOYzj1G4Kn59PY_C0-RE8ILRTV3zdgKekw6MJSy7smyAdJCj-q"
                            alt="Logo Future Skills Camp"
                            width={40}
                            height={40}
                            className="rounded-full"
                        />
                        <h1 className="text-white text-lg font-bold leading-normal">FSC Admin</h1>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                        {mainNavItems.map((item) => {
                            const isActive = isLinkActive(item);
                            return (
                                <Link key={item.name} href={item.href} className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive ? 'bg-accent-1 text-primary' : 'text-white/70 hover:bg-white/10'
                                    }`}>
                                    <span className={`material-symbols-outlined ${isActive ? 'fill' : ''}`}>{item.icon}</span>
                                    <p className="text-sm font-medium leading-normal">{item.name}</p>
                                </Link>
                            )
                        })}
                    </div>
                    
                    <div className="border-t border-white/20 my-0"></div>

                    <div className="flex flex-col gap-2">
                         <p className="px-3 text-xs font-semibold uppercase text-white/50">Manajemen</p>
                        {managementNavItems.map((item) => {
                            const isActive = isLinkActive(item);
                            return (
                                <Link key={item.name} href={item.href} className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive ? 'bg-accent-1 text-primary' : 'text-white/70 hover:bg-white/10'
                                    }`}>
                                    <span className={`material-symbols-outlined ${isActive ? 'fill' : ''}`}>{item.icon}</span>
                                    <p className="text-sm font-medium leading-normal">{item.name}</p>
                                </Link>
                            )
                        })}
                    </div>
                </div>
                <div className="flex flex-col gap-2">
                    {bottomNavItems.map((item) => {
                         const isActive = isLinkActive(item);
                         return (
                            <Link key={item.name} href={item.href} className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive ? 'bg-accent-1 text-primary' : 'text-white/70 hover:bg-white/10'}`}>
                                <span className="material-symbols-outlined">{item.icon}</span>
                                <p className="text-sm font-medium leading-normal">{item.name}</p>
                            </Link>
                         )
                    })}
                    <div className="border-t border-white/20 my-2"></div>
                    <UserProfile />
                </div>
            </div>
        </aside>
    );
}
