
'use client';

import { useState } from 'react';

const categories = ["Umum", "Pendaftaran", "Program", "Pembayaran", "Dukungan Teknis"];

export default function FaqSearch() {
    const [activeCategory, setActiveCategory] = useState("Umum");
    const [searchTerm, setSearchTerm] = useState("");

    return (
        <>
            <div className="mb-10">
                <label className="relative flex w-full">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-neutral-subtle">
                        <span className="material-symbols-outlined">search</span>
                    </div>
                    <input 
                        className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-background-dark py-3 pl-12 pr-4 font-body text-neutral dark:text-neutral-subtle placeholder:text-neutral-subtle focus:border-primary focus:ring-primary" 
                        placeholder="Cari pertanyaan..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </label>
            </div>
            <div className="mb-12 flex flex-wrap justify-center gap-3">
                {categories.map(category => (
                    <button 
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full px-4 ${
                            activeCategory === category 
                                ? 'bg-primary/20 dark:bg-accent-1/20' 
                                : 'bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700'
                        }`}
                    >
                        <p className={`font-display text-sm font-medium ${
                            activeCategory === category 
                                ? 'text-primary dark:text-accent-1' 
                                : 'text-neutral dark:text-neutral-subtle'
                        }`}>
                            {category}
                        </p>
                    </button>
                ))}
            </div>
        </>
    );
}
