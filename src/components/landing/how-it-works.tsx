const HowItWorks = () => {
    return (
        <section className="py-20 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
                    <div className="flex flex-col gap-6 lg:w-1/2">
                        <h2 className="font-display text-primary dark:text-white text-3xl md:text-4xl font-bold tracking-tight">Peta Perjalananmu di Camp Inovasi</h2>
                        <p className="font-body text-neutral dark:text-gray-300 text-lg">
                            Setiap langkah di camp kami dirancang agar seru, kolaboratif, dan berdampak, mengubah rasa ingin tahu menjadi skill nyata.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-6 lg:w-1/2">
                        <div className="flex items-start gap-4 p-4">
                            <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-accent-1/20 text-primary dark:text-white">
                                <span className="font-display font-bold text-xl">1</span>
                            </div>
                            <div>
                                <h3 className="font-display text-lg font-bold text-primary dark:text-white">Pilih Jalur Petualanganmu</h3>
                                <p className="font-body text-neutral dark:text-gray-400 text-sm">Pilih program camp yang paling memicu rasa penasaranmu, dari AI hingga coding kreatif.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4 p-4">
                            <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-accent-1/20 text-primary dark:text-white">
                                <span className="font-display font-bold text-xl">2</span>
                            </div>
                            <div>
                                <h3 className="font-display text-lg font-bold text-primary dark:text-white">Berkelana &amp; Berkolaborasi</h3>
                                <p className="font-body text-neutral dark:text-gray-400 text-sm">Bergabung dengan regu, belajar dari pemandu ahli dalam sesi yang interaktif dan menyenangkan.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4 p-4">
                            <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-accent-1/20 text-primary dark:text-white">
                                <span className="font-display font-bold text-xl">3</span>
                            </div>
                            <div>
                                <h3 className="font-display text-lg font-bold text-primary dark:text-white">Capai Puncak &amp; Pamerkan</h3>
                                <p className="font-body text-neutral dark:text-gray-400 text-sm">Gunakan skill barumu untuk membangun proyek puncak sebagai 'trofi' portofoliomu.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
