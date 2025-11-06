
'use client';

import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import RegistrantDetailDialog from "./registrant-detail-dialog";


const registrations = [
    {
        id: "1",
        name: "Liam Johnson",
        event: "Summer Coding Camp",
        date: "2023-06-15",
        status: "Tertunda",
        statusColor: "yellow",
        payment: "Lunas",
        paymentColor: "green",
    },
    {
        id: "2",
        name: "Olivia Smith",
        event: "Advanced Robotics Workshop",
        date: "2023-06-18",
        status: "Disetujui",
        statusColor: "green",
        payment: "Lunas",
        paymentColor: "green",
    },
    {
        id: "3",
        name: "Noah Brown",
        event: "Summer Coding Camp",
        date: "2023-06-20",
        status: "Ditolak",
        statusColor: "red",
        payment: "Dikembalikan",
        paymentColor: "blue",
    },
    {
        id: "4",
        name: "Emma Davis",
        event: "Leadership Bootcamp",
        date: "2023-06-21",
        status: "Tertunda",
        statusColor: "yellow",
        payment: "Belum Lunas",
        paymentColor: "red",
    },
];

const statusClasses: { [key: string]: string } = {
    yellow: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
    green: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    red: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
    blue: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
};


export default function RegistrationsTable() {
    return (
        <div>
            {/* Mobile Card View */}
            <div className="md:hidden">
                <div className="grid grid-cols-1 gap-4">
                    {registrations.map((reg, index) => (
                         <Dialog key={index}>
                            <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-lg p-4 space-y-3">
                                <div className="flex justify-between items-start">
                                    <div className="flex items-center gap-3">
                                        <Checkbox id={`check-mobile-${index}`} />
                                        <h3 className="font-bold text-neutral dark:text-white">{reg.name}</h3>
                                    </div>
                                    <div className="flex items-center justify-end gap-2">
                                        {reg.status === 'Tertunda' && (
                                            <>
                                                <button className="p-1.5 rounded-md text-primary bg-accent-1/20 hover:bg-accent-1/40 transition-colors">
                                                    <span className="material-symbols-outlined text-sm fill">done</span>
                                                </button>
                                                <button className="p-1.5 rounded-md text-accent-2 bg-accent-2/20 hover:bg-accent-2/40 transition-colors">
                                                    <span className="material-symbols-outlined text-sm fill">close</span>
                                                </button>
                                            </>
                                        )}
                                        <DialogTrigger asChild>
                                             <button className="p-1.5 rounded-md text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                                <span className="material-symbols-outlined text-sm">visibility</span>
                                            </button>
                                        </DialogTrigger>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{reg.event}</p>
                                <div className="flex justify-between items-center text-sm border-t pt-3 dark:border-gray-700">
                                    <div className="flex flex-col gap-1">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusClasses[reg.statusColor]}`}>
                                            {reg.status}
                                        </span>
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusClasses[reg.paymentColor]}`}>
                                            {reg.payment}
                                        </span>
                                    </div>
                                    <p className="text-gray-500 dark:text-gray-400">{reg.date}</p>
                                </div>
                            </div>
                             <RegistrantDetailDialog registrant={reg} />
                        </Dialog>
                    ))}
                </div>
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-sm text-left text-neutral dark:text-gray-300 min-w-[1000px]">
                    <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-gray-700">
                        <tr>
                            <th scope="col" className="p-4">
                                <Checkbox id="check-all" />
                            </th>
                            <th scope="col" className="px-6 py-3">Nama Pendaftar</th>
                            <th scope="col" className="px-6 py-3">Acara / Camp</th>
                            <th scope="col" className="px-6 py-3">Tanggal Pendaftaran</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3">Pembayaran</th>
                            <th scope="col" className="px-6 py-3 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {registrations.map((reg, index) => (
                             <Dialog key={index}>
                                <tr className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                    <td className="w-4 p-4">
                                        <Checkbox id={`check-desktop-${index}`} />
                                    </td>
                                    <td className="px-6 py-4 font-medium text-neutral dark:text-white whitespace-nowrap">{reg.name}</td>
                                    <td className="px-6 py-4">{reg.event}</td>
                                    <td className="px-6 py-4">{reg.date}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusClasses[reg.statusColor]}`}>
                                            {reg.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusClasses[reg.paymentColor]}`}>
                                            {reg.payment}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            {reg.status === 'Tertunda' && (
                                                <>
                                                    <button className="p-1.5 rounded-md text-primary bg-accent-1/20 hover:bg-accent-1/40 transition-colors">
                                                        <span className="material-symbols-outlined text-sm fill">done</span>
                                                    </button>
                                                    <button className="p-1.5 rounded-md text-accent-2 bg-accent-2/20 hover:bg-accent-2/40 transition-colors">
                                                        <span className="material-symbols-outlined text-sm fill">close</span>
                                                    </button>
                                                </>
                                            )}
                                             <DialogTrigger asChild>
                                                <button className="p-1.5 rounded-md text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                                    <span className="material-symbols-outlined text-sm">visibility</span>
                                                </button>
                                            </DialogTrigger>
                                            {reg.status === 'Disetujui' && (
                                                <button className="p-1.5 rounded-md text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                                    <span className="material-symbols-outlined text-sm">mail</span>
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                                <RegistrantDetailDialog registrant={reg} />
                            </Dialog>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

