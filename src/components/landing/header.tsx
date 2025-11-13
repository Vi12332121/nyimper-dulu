
'use client';

import Link from "next/link";
import Logo from "../logo";
import { Button } from "../ui/button";
import { useUser, useAuth } from "@/firebase";
import { signOut } from "firebase/auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { useRouter, usePathname } from "next/navigation";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

const UserProfile = () => {
    const { user } = useUser();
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
    
    if (!user) return null;

    const userInitial = user.displayName ? user.displayName.charAt(0).toUpperCase() : (user.email ? user.email.charAt(0).toUpperCase() : '?');

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10">
                        <AvatarImage src={user.photoURL || ''} alt={user.displayName || user.email || 'Pengguna'} />
                        <AvatarFallback>{userInitial}</AvatarFallback>
                    </Avatar>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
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
                    <Link href="/dashboard">Dasbor</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link href="/dashboard">Profil</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                    Keluar
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

const Header = () => {
    const { user, isUserLoading } = useUser();
    const pathname = usePathname();

    const mainProgramLinks = [
        { href: "/events", label: "Program Camp" },
        { href: "/camp-stories", label: "Cerita Camp" },
    ];
    
    const otherLinks = [
        { href: "/blog", label: "Blog" },
        { href: "/faq", label: "FAQ" },
    ];

    const navLinks = [
        { href: "/contact", label: "Kontak" },
    ];
    
    const mobileLinks = [
        { href: "/", label: "Beranda" },
        { href: "/about", label: "Tentang Kami" },
        ...mainProgramLinks,
        ...otherLinks,
        ...navLinks,
    ];

    return (
        <header className="fixed top-0 w-full z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20 border-b border-gray-200 dark:border-gray-700">
                    <Link href="/">
                        <Logo />
                    </Link>
                    <nav className="hidden md:flex items-center gap-8">
                        <Link 
                            href="/"
                            className={cn(
                                "relative font-body text-sm font-medium text-neutral dark:text-gray-300 transition-colors hover:text-primary dark:hover:text-white",
                                "nav-link-underline",
                                pathname === "/" && "active-nav-link text-primary dark:text-accent-1 font-bold"
                            )}>
                            Beranda
                        </Link>
                        <Link 
                            href="/about"
                            className={cn(
                                "relative font-body text-sm font-medium text-neutral dark:text-gray-300 transition-colors hover:text-primary dark:hover:text-white",
                                "nav-link-underline",
                                pathname === "/about" && "active-nav-link text-primary dark:text-accent-1 font-bold"
                            )}>
                            Tentang Kami
                        </Link>
                        <DropdownMenu>
                            <DropdownMenuTrigger className={cn("flex items-center gap-1 relative font-body text-sm font-medium text-neutral dark:text-gray-300 transition-colors hover:text-primary dark:hover:text-white",
                             "nav-link-underline",
                             mainProgramLinks.some(link => pathname.startsWith(link.href)) && "active-nav-link text-primary dark:text-accent-1 font-bold"
                             )}>
                                Program Kami
                                <ChevronDown className="h-4 w-4" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                {mainProgramLinks.map((link) => (
                                    <DropdownMenuItem key={link.href} asChild>
                                        <Link href={link.href}>{link.label}</Link>
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                         <DropdownMenu>
                            <DropdownMenuTrigger className={cn("flex items-center gap-1 relative font-body text-sm font-medium text-neutral dark:text-gray-300 transition-colors hover:text-primary dark:hover:text-white",
                             "nav-link-underline",
                             otherLinks.some(link => pathname.startsWith(link.href)) && "active-nav-link text-primary dark:text-accent-1 font-bold"
                             )}>
                                Lainnya
                                <ChevronDown className="h-4 w-4" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                {otherLinks.map((link) => (
                                    <DropdownMenuItem key={link.href} asChild>
                                        <Link href={link.href}>{link.label}</Link>
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                        {navLinks.map(link => {
                            const isActive = pathname === link.href;
                            return (
                                <Link 
                                    key={link.href} 
                                    className={cn(
                                        "relative font-body text-sm font-medium text-neutral dark:text-gray-300 transition-colors hover:text-primary dark:hover:text-white",
                                        "nav-link-underline",
                                        isActive && "active-nav-link text-primary dark:text-accent-1 font-bold"
                                    )}
                                    href={link.href}>
                                    {link.label}
                                </Link>
                            )
                        })}
                    </nav>
                    <div className="hidden md:flex items-center gap-4">
                        {isUserLoading ? (
                            <div className="h-10 w-24 bg-gray-200 rounded-md animate-pulse" />
                        ) : user ? (
                            <UserProfile />
                        ) : (
                            <>
                                <Button asChild variant="ghost" className="text-sm font-bold">
                                    <Link href="/login">Masuk</Link>
                                </Button>
                                <Button asChild className={cn(
                                    "btn-fill-animation",
                                    "min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-5 bg-primary text-white text-sm font-bold leading-normal tracking-wide"
                                )}>
                                    <Link href="/register">
                                        <span>Daftar Camp</span>
                                    </Link>
                                </Button>
                            </>
                        )}
                    </div>
                    <div className="md:hidden">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon">
                                    <span className="material-symbols-outlined">menu</span>
                                    <span className="sr-only">Buka menu</span>
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="bg-background-light dark:bg-background-dark">
                                <SheetHeader>
                                    <SheetTitle className="sr-only">Menu Utama</SheetTitle>
                                </SheetHeader>
                                <div className="flex flex-col h-full">
                                    <div className="p-4 border-b">
                                       <Link href="/">
                                            <Logo />
                                        </Link>
                                    </div>
                                    <nav className="flex flex-col gap-4 p-4">
                                        {mobileLinks.map(link => (
                                            <SheetClose asChild key={link.href}>
                                                <Link
                                                    href={link.href}
                                                    className="font-medium text-lg text-neutral dark:text-gray-300 hover:text-primary dark:hover:text-white"
                                                >
                                                    {link.label}
                                                </Link>
                                            </SheetClose>
                                        ))}
                                    </nav>
                                    <div className="mt-auto p-4 border-t space-y-4">
                                         {isUserLoading ? (
                                            <div className="h-10 w-full bg-gray-200 rounded-md animate-pulse" />
                                        ) : user ? (
                                            <UserProfile />
                                        ) : (
                                            <>
                                                <SheetClose asChild>
                                                    <Button asChild variant="outline" className="w-full text-sm font-bold">
                                                        <Link href="/login">Masuk</Link>
                                                    </Button>
                                                </SheetClose>
                                                <SheetClose asChild>
                                                    <Button asChild className="w-full min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-5 bg-primary text-white text-sm font-bold leading-normal tracking-wide hover:bg-opacity-90 transition-colors">
                                                        <Link href="/register">
                                                            <span className="truncate">Daftar Camp</span>
                                                        </Link>
                                                    </Button>
                                                </SheetClose>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
