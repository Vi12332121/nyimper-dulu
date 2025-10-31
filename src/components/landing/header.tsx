
import Link from "next/link";
import Logo from "../logo";
import { Button } from "../ui/button";

const Header = () => {
    return (
        <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20 border-b border-gray-200 dark:border-gray-700">
                    <Link href="/">
                        <Logo />
                    </Link>
                    <nav className="hidden md:flex items-center gap-8">
                        <Link className="font-body text-sm font-medium text-neutral dark:text-gray-300 hover:text-primary dark:hover:text-white transition-colors" href="/events">Program Camp</Link>
                        <Link className="font-body text-sm font-medium text-neutral dark:text-gray-300 hover:text-primary dark:hover:text-white transition-colors" href="/#about">Tentang Kami</Link>
                        <Link className="font-body text-sm font-medium text-neutral dark:text-gray-300 hover:text-primary dark:hover:text-white transition-colors" href="#">Cerita Camp</Link>
                        <Link className="font-body text-sm font-medium text-neutral dark:text-gray-300 hover:text-primary dark:hover:text-white transition-colors" href="/faq">FAQ</Link>
                        <Link className="font-body text-sm font-medium text-neutral dark:text-gray-300 hover:text-primary dark:hover:text-white transition-colors" href="/#contact">Kontak</Link>
                    </nav>
                    <div className="hidden md:flex items-center gap-4">
                        <Button asChild variant="ghost" className="text-sm font-bold">
                             <Link href="/login">Login</Link>
                        </Button>
                        <Button asChild className="min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-5 bg-primary text-white text-sm font-bold leading-normal tracking-wide hover:bg-opacity-90 transition-colors">
                            <Link href="/register">
                                <span className="truncate">Daftar Camp</span>
                            </Link>
                        </Button>
                    </div>
                    <div className="md:hidden">
                        <button className="text-neutral dark:text-white">
                            <span className="material-symbols-outlined">menu</span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
