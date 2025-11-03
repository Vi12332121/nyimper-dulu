
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const mainNavItems = [
    { name: 'Dasbor', icon: 'dashboard', href: '/admin' },
    { name: 'Acara & Camp', icon: 'event', href: '/admin/events', matchPaths: ['/admin/add-event'] },
    { name: 'Pendaftaran', icon: 'confirmation_number', href: '/admin/registrations',  matchPaths: ['/admin/registrations/[id]'] },
];

const managementNavItems = [
    { name: 'Pengguna', icon: 'group', href: '#' },
    { name: 'Jenis Acara', icon: 'category', href: '#' },
    { name: 'Tag', icon: 'label', href: '#' },
    { name: 'Halaman', icon: 'description', href: '#' },
    { name: 'Pustaka Media', icon: 'perm_media', href: '#' },
]

const bottomNavItems = [
    { name: 'Pengaturan', icon: 'settings', href: '#' },
];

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
                    <div className="flex items-center gap-3 px-3 py-2">
                        <Image
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhNgVjmvWr9BCdyk4Sr_xNWdAnqFvYvSDOeccvEho_4UoftBH4rNeUHkKop7Ag8J5H2UEHGpXSpJkZ1MztV0JNHsJDHFer1DC1t-tcR-3s3fpeP1G631eKNBDn2_rlLmG5df3YgiiGvoy-Z77U7iSoYoOwZlBygFxfiyyS4j2tQdIXsh1KHzippUY7vJvQjlDVCFEoiUvP0xO5O_qfsmAE5Nk0_Oyq5tBd3TqJydZjzEnO2wJPRxbDQFXpvveTizyIxZRY-j4Z1eba"
                            alt="Avatar admin"
                            width={40}
                            height={40}
                            className="rounded-full"
                        />
                        <div className="flex flex-col">
                            <h2 className="text-white text-base font-medium leading-normal">Nama Admin</h2>
                            <p className="text-white/70 text-sm font-normal leading-normal">Administrator</p>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
}
